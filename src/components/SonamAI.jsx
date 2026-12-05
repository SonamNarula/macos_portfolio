import { useState, useEffect, useRef } from "react";
import { MessageCircle, Send, X, RotateCcw, Trash2 } from "lucide-react";

const suggestedPrompts = [
  "Who is Sonam?",
  "Tell me about her ML projects",
  "Explain Chromatica",
  "How does CardioSense work?",
  "What technologies does she use?",
  "Where can I find her resume?",
];

const SonamAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm SonamAI. Ask me about Sonam's projects, skills, education, or anything from her portfolio.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const messagesEndRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const portfolioData = {
    intro:
      "Sonam Narula is a Computer Science undergraduate at JECRC University (expected graduation 2027). Aspiring software engineer interested in DSA, competitive programming, AI/ML, and full-stack development.",
    education:
      "B.Tech Computer Science & Engineering at JECRC University, Class of 2027, Jaipur, India. Focused on Data Structures & Algorithms, competitive programming, full-stack development and AI/ML.",
    skills:
      "Languages: C++, Python, SQL, JavaScript. Frontend: React.js, TypeScript, Vite, Tailwind CSS. Backend: Python, FastAPI, REST APIs, Node.js, Express. AI/ML: Generative AI, LLMs, RAG, LangChain, Hugging Face. Tools: Git, GitHub, VS Code, Postman. Core CS: DSA, OOP, DBMS, OS, Computer Networks.",
    projects:
      "HireLens Nexus — AI-powered interview prep platform. CodeFusion — real-time collaborative code editor. AcornFolio — mutual fund co-pilot. Trackify — student productivity dashboard. NeuroNews — AI news experience. Chromatica — deep learning image colorization. CardioSense — heart disease prediction.",
    chromatica:
      "Chromatica is a computer vision app that colorizes grayscale images using a pretrained Caffe deep neural network via OpenCV DNN in CIE L*a*b* color space. It uses 313 quantized ab colour bins (ECCV 2016 reference model). The model is pretrained — not trained from scratch.",
    cardiosense:
      "CardioSense predicts heart disease from patient attributes using ML. It compares KNN, Decision Tree, and Random Forest with stratified 5-fold CV. Random Forest selected (CV ROC-AUC 0.8995; test accuracy 0.7869; test ROC-AUC 0.8983). Educational project — not a medical diagnostic tool.",
    contact: "Email: sonamnarula2108@gmail.com. GitHub: github.com/SonamNarula. LinkedIn: linkedin.com/in/sonamnarula/. LeetCode: leetcode.com/u/sonamnarula2005/.",
  };

  const getAnswer = (question) => {
    const q = question.toLowerCase();
    if (q.includes("who is") || q.includes("about sonam") || q.includes("introduction"))
      return portfolioData.intro;
    if (q.includes("education") || q.includes("jeCRC") || q.includes("university"))
      return portfolioData.education;
    if (q.includes("skill") || q.includes("technology") || q.includes("stack"))
      return portfolioData.skills;
    if (q.includes("project") || q.includes("work") || q.includes("built"))
      return portfolioData.projects;
    if (q.includes("chroma") || q.includes("coloriz") || q.includes("vision"))
      return portfolioData.chromatica;
    if (q.includes("cardio") || q.includes("heart") || q.includes("ml"))
      return portfolioData.cardiosense;
    if (q.includes("contact") || q.includes("email") || q.includes("github") || q.includes("linkedin") || q.includes("leetcode"))
      return portfolioData.contact;
    return null;
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const streamText = (targetId, fullText, onComplete) => {
    let i = 0;
    intervalRef.current = setInterval(() => {
      i++;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === targetId ? { ...m, content: fullText.slice(0, i) } : m
        )
      );
      if (i >= fullText.length) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        onComplete();
      }
    }, 12);
  };

  const answerQuestion = (question, targetId) => {
    fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Backend unavailable");
        return res.json();
      })
      .then((data) => {
        const answer = data.answer || getAnswer(question);
        setError(false);
        streamText(targetId, answer, () => setLoading(false));
      })
      .catch(() => {
        const answer = getAnswer(question) || "I'm not sure about that.";
        setError(true);
        streamText(targetId, answer, () => setLoading(false));
      });
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    const userId = Date.now().toString();
    setInput("");
    setMessages((prev) => [...prev, { id: userId, role: "user", content: userMessage }]);
    setLoading(true);
    setError(false);

    const assistantId = (Date.now() + 1).toString();
    setMessages((prev) => [...prev, { id: assistantId, role: "assistant", content: "" }]);

    answerQuestion(userMessage, assistantId);
  };

  const handleRetry = () => {
    const last = messages[messages.length - 1];
    if (!last || last.role !== "assistant") return;
    const idx = messages.findIndex((m) => m.id === last.id);
    const userMsg = idx > 0 ? messages[idx - 1] : null;
    if (!userMsg || userMsg.role !== "user") return;

    setError(false);
    setLoading(true);
    setMessages((prev) => prev.filter((m) => m.id !== last.id));
    const assistantId = Date.now().toString();
    setMessages((prev) => [...prev, { id: assistantId, role: "assistant", content: "" }]);
    answerQuestion(userMsg.content, assistantId);
  };

  const clearConversation = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: "Hi! I'm SonamAI. Ask me about Sonam's projects, skills, education, or anything from her portfolio.",
      },
    ]);
    setError(false);
    setLoading(false);
  };

  const toggle = () => setIsOpen((prev) => !prev);

  if (!isOpen) {
    return (
      <button
        onClick={toggle}
        className="sonamai-launcher"
        aria-label="Open SonamAI assistant"
      >
        <MessageCircle size={20} strokeWidth={1.6} />
      </button>
    );
  }

  return (
    <div className="sonamai-window">
      <div className="sonamai-header">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-lg border border-accent/20 bg-accent/5 flex items-center justify-center text-accent dark:text-accent/80">
            <MessageCircle size={14} strokeWidth={1.6} />
          </div>
          <div>
            <div className="text-xs font-semibold text-ink">SonamAI</div>
            <div className="text-[10px] text-text-muted">Portfolio assistant</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {error && (
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-lg p-1.5 text-accent hover:bg-accent/10 dark:hover:bg-accent/20 transition-colors"
              aria-label="Retry last message"
              title="Retry"
            >
              <RotateCcw size={14} strokeWidth={1.7} />
            </button>
          )}
          <button
            type="button"
            onClick={clearConversation}
            className="rounded-lg p-1.5 text-text-muted hover:bg-accent/10 dark:hover:bg-accent/20 hover:text-ink transition-colors"
            aria-label="Clear conversation"
            title="Clear"
          >
            <Trash2 size={14} strokeWidth={1.7} />
          </button>
          <button onClick={toggle} className="text-text-muted hover:text-ink transition-colors">
            <X size={16} strokeWidth={1.7} />
          </button>
        </div>
      </div>

      <div className="sonamai-messages" ref={messagesEndRef}>
        {!loading && messages.length === 1 && messages[0].role === "assistant" && (
          <div className="p-4 space-y-3">
            <div className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">Suggested</div>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => { setInput(p); }}
                  className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 text-xs font-medium text-accent dark:text-accent/90 hover:bg-accent/10 dark:hover:bg-accent/20 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[85%] ${
              m.role === "user"
                ? "ml-auto text-right"
                : "mr-auto text-left"
            }`}
          >
            {m.role === "assistant" && error && m.id === messages[messages.length - 1]?.id && (
              <div className="mb-1 flex items-center gap-1 text-[10px] text-red-500 dark:text-red-400">
                <span>⚠</span> Having trouble reaching the assistant. You can retry or ask something else.
              </div>
            )}
            <div
              className={`inline-block rounded-lg px-3 py-2 text-sm ${
                m.role === "user"
                  ? "bg-accent text-white dark:bg-accent/80"
                  : "bg-surface text-text-secondary dark:bg-white/10 dark:text-text"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="mr-auto">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-text-muted animate-pulse"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="sonamai-input">
        <form onSubmit={sendMessage} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me about Sonam…"
            className="flex-1 bg-transparent border-none outline-none text-sm text-ink placeholder:text-text-muted dark:text-ink dark:placeholder:text-text-muted"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-lg px-3 bg-accent text-white hover:bg-accent-hover dark:hover:bg-accent/90 disabled:opacity-50 transition-colors"
            aria-label="Send message"
          >
            <Send size={16} strokeWidth={1.6} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default SonamAI;
