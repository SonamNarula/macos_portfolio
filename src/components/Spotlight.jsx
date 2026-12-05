import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search, Sparkles } from "lucide-react";
import useUiStore from "../store/ui.js";
import { runTarget } from "../lib/actions.js";
import { search } from "../knowledge/spotlight.js";

const Spotlight = () => {
  const open = useUiStore((state) => state.spotlightOpen);
  const close = useUiStore((state) => state.closeSpotlight);
  if (!open) return null;
  return <SpotlightPanel key="spotlight" onClose={close} />;
};

const SpotlightPanel = ({ onClose }) => {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);
  const askSonamAI = useUiStore((state) => state.askSonamAI);

  const results = useMemo(() => {
    const found = search(query);
    const trimmed = query.trim();
    if (!trimmed) return found;
    const ask = { id: "ask-ai", title: `Ask SonamAI: “${trimmed}”`, subtitle: "Get an answer from her portfolio", kind: "SonamAI", ask: trimmed };
    // Questions go to the assistant first; short searches list matches first.
    return /\?$|^(who|what|how|why|where|tell|explain|does|can)\b/i.test(trimmed) ? [ask, ...found] : [...found, ask];
  }, [query]);

  useEffect(() => {
    listRef.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const choose = (entry) => {
    onClose();
    if (entry.ask) {
      askSonamAI(entry.ask);
      runTarget({ window: "sonamai" });
    } else runTarget(entry.target);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") setIndex((i) => (i + 1) % results.length);
    else if (event.key === "ArrowUp") setIndex((i) => (i - 1 + results.length) % results.length);
    else if (event.key === "Enter" && results[index]) choose(results[index]);
    else return;
    event.preventDefault();
  };

  return (
    <div className="fixed inset-0 z-[7000] flex items-start justify-center px-3 pt-[12vh]" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-label="Spotlight search" className="glass spotlight-in w-full max-w-[620px] overflow-hidden rounded-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--glass-border)] px-4 py-3.5">
          <Search size={20} className="shrink-0 opacity-60" />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search projects, skills, resume…"
            aria-label="Search SonamOS"
            role="combobox"
            aria-expanded="true"
            aria-controls="spotlight-results"
            aria-activedescendant={`spot-${index}`}
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[19px] outline-none placeholder:text-[var(--glass-muted)]"
          />
          <kbd className="hidden rounded-md border border-[var(--glass-border)] px-1.5 py-0.5 text-[11px] text-[var(--glass-muted)] sm:block">esc</kbd>
        </div>
        <ul id="spotlight-results" ref={listRef} role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {!query.trim() && <li className="px-3 pb-1 pt-1 text-xs font-semibold text-[var(--glass-muted)]">Suggestions</li>}
          {results.map((entry, i) => (
            <li
              key={entry.id}
              id={`spot-${i}`}
              role="option"
              aria-selected={i === index}
              onMouseMove={() => setIndex(i)}
              onClick={() => choose(entry)}
              className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 ${i === index ? "bg-[var(--accent-strong)] text-white" : ""}`}
            >
              {entry.ask ? <Sparkles size={18} className="shrink-0" /> : <span className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded ${i === index ? "bg-black/25" : "bg-[var(--glass-hover)]"} text-[10px] font-bold`}>{entry.kind[0]}</span>}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-medium">{entry.title}</span>
                <span className={`block truncate text-xs ${i === index ? "text-white/90" : "text-[var(--glass-muted)]"}`}>{entry.subtitle}</span>
              </span>
              <span className={`shrink-0 text-xs ${i === index ? "text-white/90" : "text-[var(--glass-muted)]"}`}>{entry.kind}</span>
              {i === index && <CornerDownLeft size={14} className="shrink-0" />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Spotlight;
