import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, Eraser, RotateCcw, Sparkles, Square } from "lucide-react";
import WindowWrapper from "../components/WindowWrapper";
import WindowControls from "../components/WindowControls";
import useChatStore from "../store/chat";
import useUiStore from "../store/ui";
import { askStream } from "../lib/askStream";
import { runTarget } from "../lib/actions";

const SUGGESTIONS = [
  "Who is Sonam?",
  "Tell me about her ML projects",
  "Explain Chromatica",
  "How does CardioSense work?",
  "Explore her full-stack projects",
  "What technologies does she use?",
  "Where can I find her resume?",
];

// Minimal, safe formatting: **bold**, `code`, bullet lists and links. No raw HTML.
const inline = (text) =>
  text.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g).map((part, i) => {
    if (/^\*\*/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^`/.test(part)) return <code key={i} className="mono rounded bg-[var(--panel-soft)] px-1 text-[0.92em]">{part.slice(1, -1)}</code>;
    if (/^https?:/.test(part)) {
      const href = part.replace(/[.,;:!?]+$/, "");
      return (
        <span key={i}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline underline-offset-2">{href.replace(/^https?:\/\/(www\.)?/, "")}</a>
          {part.slice(href.length)}
        </span>
      );
    }
    if (/^[\w.+-]+@/.test(part)) return <a key={i} href={`mailto:${part}`} className="text-[var(--accent)] underline underline-offset-2">{part}</a>;
    return part;
  });

const Rich = ({ text }) => {
  const blocks = [];
  let list = null;
  text.split("\n").forEach((line) => {
    const bullet = line.match(/^\s*[-*•]\s+(.*)/);
    if (bullet) {
      if (!list) blocks.push((list = { type: "ul", items: [] }));
      list.items.push(bullet[1]);
    } else {
      list = null;
      if (line.trim()) blocks.push({ type: "p", text: line });
    }
  });
  return blocks.map((block, i) =>
    block.type === "ul" ? (
      <ul key={i} className="my-1.5 list-disc space-y-1 pl-5">{block.items.map((item, j) => <li key={j}>{inline(item)}</li>)}</ul>
    ) : (
      <p key={i} className="my-1.5 first:mt-0 last:mb-0">{inline(block.text)}</p>
    )
  );
};

const Sources = ({ sources }) => {
  const seen = new Set();
  const unique = sources.filter((s) => {
    const key = s.title.replace(/ — .*/, "");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 4);
  if (!unique.length) return null;
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5" aria-label="Sources from the portfolio">
      <span className="text-[11px] text-[var(--panel-muted)]">From her portfolio:</span>
      {unique.map((s) => (
        <button key={s.id} type="button" onClick={() => runTarget(s.target || (s.link ? { href: s.link } : null))} className="chip cursor-pointer transition hover:bg-[var(--glass-hover)]">
          {s.title.replace(/ — .*/, "")}
        </button>
      ))}
    </div>
  );
};

const Typing = () => (
  <span className="inline-flex items-center gap-1 py-1" role="status" aria-label="SonamAI is typing">
    {[0, 1, 2].map((i) => (
      <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-[var(--panel-muted)]" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
  </span>
);

const SonamAIWindow = () => {
  const messages = useChatStore((s) => s.messages);
  const status = useChatStore((s) => s.status);
  const pendingPrompt = useUiStore((s) => s.pendingPrompt);
  const clearPendingPrompt = useUiStore((s) => s.clearPendingPrompt);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const busy = status === "sending" || status === "streaming";

  const send = useCallback(async (text, { retry = false } = {}) => {
    const question = text.trim();
    const chat = useChatStore.getState();
    if (!question || chat.status === "sending" || chat.status === "streaming") return;
    if (!retry) chat.addMessage({ role: "user", content: question });

    const history = useChatStore.getState().messages.filter((m) => !m.failed && m.content).map((m) => ({ role: m.role, content: m.content })).slice(-10);
    // Passages behind the previous answer help the server resolve follow-ups.
    const previous = [...useChatStore.getState().messages].reverse().find((m) => m.role === "assistant" && m.sources?.length && !m.failed);
    const sourceIds = previous ? previous.sources.map((s) => s.id).slice(0, 4) : [];
    const answerId = useChatStore.getState().addMessage({ role: "assistant", content: "", pending: true });
    useChatStore.getState().setStatus("sending");
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await askStream(history, {
        sourceIds,
        signal: controller.signal,
        onSources: (sources) => useChatStore.getState().patchMessage(answerId, { sources }),
        onDelta: (delta) => {
          useChatStore.getState().setStatus("streaming");
          useChatStore.getState().patchMessage(answerId, (m) => ({ content: m.content + delta }));
        },
      });
      useChatStore.getState().patchMessage(answerId, { pending: false });
      useChatStore.getState().setStatus("idle");
    } catch (err) {
      const store = useChatStore.getState();
      if (err.name === "AbortError") {
        store.patchMessage(answerId, (m) => ({ pending: false, stopped: true, failed: !m.content }));
        store.setStatus("idle");
      } else {
        store.patchMessage(answerId, (m) => ({ pending: false, failed: true, errorCode: err.code, errorText: err.message, keep: m.content }));
        store.setStatus("error", err.message);
      }
    } finally {
      abortRef.current = null;
    }
  }, []);

  // Questions handed over from Spotlight or other windows.
  useEffect(() => {
    if (!pendingPrompt) return;
    clearPendingPrompt();
    send(pendingPrompt);
  }, [pendingPrompt, clearPendingPrompt, send]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "auto" });
  }, [messages, status]);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const retry = () => {
    const store = useChatStore.getState();
    const last = [...store.messages].reverse();
    const failed = last.find((m) => m.role === "assistant" && m.failed);
    if (failed) store.removeMessage(failed.id);
    const lastUser = [...useChatStore.getState().messages].reverse().find((m) => m.role === "user");
    if (lastUser) send(lastUser.content, { retry: true });
  };

  const submit = () => {
    const text = draft;
    setDraft("");
    send(text);
  };

  const clear = () => {
    abortRef.current?.abort();
    useChatStore.getState().clear();
    inputRef.current?.focus();
  };

  return (
    <div className="win">
      <div id="window-header" className="win-header">
        <WindowControls target="sonamai" />
        <h2 className="win-title flex items-center justify-center gap-1.5"><Sparkles size={13} aria-hidden="true" /> SonamAI</h2>
        <button type="button" onClick={clear} disabled={!messages.length} aria-label="Clear conversation" title="Clear conversation" className="grid h-7 w-7 place-items-center rounded-md text-[var(--panel-muted)] transition hover:bg-[var(--glass-hover)] disabled:opacity-30">
          <Eraser size={15} />
        </button>
      </div>

      <div ref={scrollRef} className="win-body px-4 py-5" role="log" aria-live="polite" aria-label="Conversation with SonamAI">
        {!messages.length ? (
          <div className="mx-auto flex max-w-[460px] flex-col items-center pt-4 text-center">
            <img src="/icons/sonamai.svg" alt="" className="h-16 w-16 rounded-[18px] shadow-lg" />
            <h1 className="mb-1 mt-4 text-[22px] font-bold tracking-tight">SonamAI</h1>
            <p className="m-0 text-sm text-[var(--panel-muted)]">A little assistant from my digital world.</p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--panel-muted)]">
              Ask about Sonam&rsquo;s background, projects, machine learning work, skills, resume or how to reach her. Answers come from her portfolio only.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Suggested questions">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-[var(--panel-line)] bg-[var(--panel-soft)] px-3.5 py-2 text-[13px] transition hover:bg-[var(--glass-hover)]">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="m-0 flex list-none flex-col gap-4 p-0">
            {messages.map((m) => (
              <li key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "user" ? (
                  <p className="m-0 max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-[var(--accent-strong)] px-3.5 py-2 text-[14px] leading-relaxed text-white">{m.content}</p>
                ) : (
                  <div className="max-w-[92%] text-[14px] leading-relaxed">
                    {m.pending && !m.content ? <Typing /> : m.content ? <div className="rounded-2xl rounded-bl-md bg-[var(--panel-soft)] px-3.5 py-2.5"><Rich text={m.content} /></div> : null}
                    {m.stopped && <p className="m-0 mt-1 text-xs text-[var(--panel-muted)]">Stopped.</p>}
                    {m.failed && (
                      <div role="alert" className="rounded-xl border border-[var(--panel-line)] p-3 text-[13px]" style={{ background: "var(--warn-bg)" }}>
                        <p className="m-0 font-medium" style={{ color: "var(--warn-fg)" }}>{m.errorText || "That didn't work."}</p>
                        {m.errorCode !== "not_configured" && (
                          <button type="button" onClick={retry} className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[var(--panel-line)] px-2.5 py-1 text-xs font-medium hover:bg-[var(--glass-hover)]">
                            <RotateCcw size={12} /> Retry
                          </button>
                        )}
                        {m.errorCode === "not_configured" && m.sources.length > 0 && (
                          <p className="m-0 mt-2 text-xs text-[var(--panel-muted)]">The language model is offline, so here are the most relevant parts of her portfolio:</p>
                        )}
                      </div>
                    )}
                    {(m.content || m.failed) && <Sources sources={m.sources} />}
                  </div>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (busy) abortRef.current?.abort();
          else submit();
        }}
        className="shrink-0 border-t border-[var(--panel-line)] p-3"
      >
        <div className="flex items-end gap-2 rounded-2xl border border-[var(--panel-line)] bg-[var(--panel-soft)] py-1.5 pl-3.5 pr-1.5 focus-within:border-[var(--accent)]">
          <textarea
            ref={inputRef}
            value={draft}
            rows={1}
            maxLength={1000}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                if (!busy) submit();
              }
            }}
            aria-label="Message SonamAI"
            placeholder="Ask about Sonam…"
            className="max-h-28 min-h-[28px] flex-1 resize-none bg-transparent py-1 text-[14px] outline-none placeholder:text-[var(--panel-muted)]"
            style={{ fieldSizing: "content" }}
          />
          <button
            type={busy ? "button" : "submit"}
            onClick={busy ? () => abortRef.current?.abort() : undefined}
            disabled={!busy && !draft.trim()}
            aria-label={busy ? "Stop generating" : "Send message"}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--accent-strong)] text-white transition disabled:opacity-35"
          >
            {busy ? <Square size={12} fill="currentColor" /> : <ArrowUp size={16} strokeWidth={2.6} />}
          </button>
        </div>
        <p className="m-0 mt-1.5 px-1 text-[11px] leading-relaxed text-[var(--panel-muted)]">
          AI-generated responses may contain mistakes. Verify important details in her{" "}
          <button type="button" onClick={() => runTarget({ window: "resume" })} className="text-[var(--accent)] underline underline-offset-2">resume</button>{" "}
          or via the{" "}
          <span className="whitespace-nowrap"><button type="button" onClick={() => runTarget({ window: "contact" })} className="text-[var(--accent)] underline underline-offset-2">contact links</button>.</span>
        </p>
      </form>
    </div>
  );
};

const Wrapped = WindowWrapper(SonamAIWindow, "sonamai");
export default Wrapped;
