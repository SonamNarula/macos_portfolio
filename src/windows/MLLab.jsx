import { useEffect, useRef, useState } from "react";
import { ArrowRight, ExternalLink, FolderKanban, TriangleAlert } from "lucide-react";
import WindowWrapper from "../components/WindowWrapper";
import WindowControls from "../components/WindowControls";
import { locations } from "../constants/index.js";
import useWindowStore from "../store/window";
import useUiStore from "../store/ui";

const chromatica = locations.chromatica;
const cardiosense = locations.cardiosense;

// Figures reported in the CardioSense README (one split of a small dataset).
const METRICS = [
  { label: "CV ROC-AUC", note: "mean, stratified 5-fold", value: "0.8995" },
  { label: "Test accuracy", note: "held-out 20%", value: "0.7869" },
  { label: "Test F1", note: "held-out 20%", value: "0.8169" },
  { label: "Test ROC-AUC", note: "held-out 20%", value: "0.8983" },
];

// Fades sections in as they scroll into view. Content is only hidden once the
// observer is ready, and a timer reveals everything if it never fires.
const useReveal = (scrollRef) => {
  const reduceMotion = useUiStore((state) => state.reduceMotion);
  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const items = [...root.querySelectorAll(".reveal")];
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }),
      { root, threshold: 0.08 }
    );
    root.classList.add("reveal-ready");
    items.forEach((el) => observer.observe(el));
    const failsafe = setTimeout(() => items.forEach((el) => el.classList.add("in")), 2500);
    return () => {
      clearTimeout(failsafe);
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, [scrollRef, reduceMotion]);
};

const BeforeAfter = () => {
  const [position, setPosition] = useState(50);
  return (
    <figure className="m-0">
      <div className="relative mx-auto aspect-[306/232] w-full max-w-[460px] overflow-hidden rounded-xl border border-[var(--panel-line)] bg-black/20 shadow-lg select-none">
        <img src="/images/chromatica-after.png" alt="Chromatica output: the colorized photograph" className="absolute inset-0 h-full w-full object-cover" draggable="false" />
        <img
          src="/images/chromatica-before.jpg"
          alt="Chromatica input: the original grayscale photograph"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          draggable="false"
        />
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)]" style={{ left: `${position}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xs text-black shadow-lg">&#8596;</span>
        </div>
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white">Before</span>
        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white">After</span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare grayscale input with colorized output"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          data-no-drag
        />
      </div>
      <figcaption className="mt-2 text-center text-xs text-[var(--panel-muted)]">
        Drag to compare the grayscale input with the colorized output (sample from the repository).
      </figcaption>
    </figure>
  );
};

const Pipeline = ({ steps }) => (
  <ol className="m-0 flex list-none flex-wrap items-stretch gap-x-1 gap-y-2 p-0">
    {steps.map((step, i) => (
      <li key={step} className="flex items-center gap-1">
        <span className="rounded-lg border border-[var(--panel-line)] bg-[var(--panel-soft)] px-2.5 py-1.5 text-[12.5px] leading-snug">{step}</span>
        {i < steps.length - 1 && <ArrowRight size={14} className="shrink-0 text-[var(--panel-muted)]" aria-hidden="true" />}
      </li>
    ))}
  </ol>
);

const Chips = ({ items }) => (
  <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
    {items.map((item) => (
      <li key={item} className="chip">{item}</li>
    ))}
  </ul>
);

const RepoLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-strong)] px-4 py-2 text-sm font-semibold text-white no-underline transition hover:brightness-110"
  >
    {children} <ExternalLink size={14} />
  </a>
);

const Kicker = ({ children }) => <p className="mb-2 text-[13px] font-semibold text-[var(--accent)]">{children}</p>;
const H3 = ({ children }) => <h3 className="mb-2 mt-5 text-sm font-semibold">{children}</h3>;

const MLLabWindow = () => {
  const scrollRef = useRef(null);
  const openWindow = useWindowStore((state) => state.openWindow);
  useReveal(scrollRef);

  return (
    <div className="win">
      <div id="window-header" className="win-header">
        <WindowControls target="ml" />
        <h2 className="win-title">ML Lab</h2>
        <div className="w-14" />
      </div>

      <div ref={scrollRef} className="win-body @container">
        <div className="mx-auto max-w-[980px] px-5 pb-12 pt-8 @2xl:px-9">
          <header className="reveal max-w-[62ch]">
            <Kicker>Machine Learning &amp; Computer Vision</Kicker>
            <h1 className="m-0 text-[28px] font-bold leading-tight tracking-tight @2xl:text-[38px]">
              Two machine learning projects, with their details and their limits.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--panel-muted)]">
              An end-to-end computer vision inference pipeline and a cross-validated tabular classifier. Both are learning projects, and the notes below say plainly what each one is and is not.
            </p>
          </header>

          {/* ---------- Chromatica ---------- */}
          <section id="chromatica" className="reveal mt-12 grid gap-8 @3xl:grid-cols-[1.05fr_0.95fr] @3xl:items-start" aria-labelledby="chromatica-title">
            <div>
              <Kicker>{chromatica.category}</Kicker>
              <h2 id="chromatica-title" className="m-0 text-[30px] font-bold tracking-tight">Chromatica</h2>
              <p className="mt-3 text-[15px] leading-relaxed">{chromatica.description[0]}</p>

              <div className="mt-4 flex gap-3 rounded-xl border border-[var(--panel-line)] bg-[var(--panel-soft)] p-3.5 text-[13px] leading-relaxed">
                <TriangleAlert size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <p className="m-0">
                  <strong>The network is pretrained.</strong> Chromatica runs the published Caffe model from Zhang, Isola &amp; Efros (ECCV 2016). The work here is the inference pipeline, color-space handling and integration, not training the model from scratch.
                </p>
              </div>

              <H3>How it works</H3>
              <Pipeline steps={chromatica.architecture} />
              <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--panel-muted)]">{chromatica.description[1]}</p>

              <H3>Technical highlights</H3>
              <ul className="m-0 space-y-1.5 pl-5 text-[14px] leading-relaxed">
                {chromatica.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <H3>Stack</H3>
              <Chips items={chromatica.techStack} />
              <div className="mt-6"><RepoLink href={chromatica.github}>View Chromatica on GitHub</RepoLink></div>
            </div>
            <div className="@3xl:sticky @3xl:top-4"><BeforeAfter /></div>
          </section>

          <hr className="my-12 border-0 border-t border-[var(--panel-line)]" />

          {/* ---------- CardioSense ---------- */}
          <section id="cardiosense" className="reveal" aria-labelledby="cardio-title">
            <Kicker>{cardiosense.category}</Kicker>
            <h2 id="cardio-title" className="m-0 text-[30px] font-bold tracking-tight">CardioSense</h2>
            <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed">{cardiosense.description[0]}</p>

            <dl className="mt-6 grid grid-cols-2 gap-3 @3xl:grid-cols-4">
              {METRICS.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-[var(--panel-line)] bg-[var(--panel-soft)] p-4">
                  <dt className="text-xs text-[var(--panel-muted)]">{metric.label}</dt>
                  <dd className="m-0 mt-1 text-[28px] font-bold tabular-nums tracking-tight mono">{metric.value}</dd>
                  <dd className="m-0 text-[11.5px] text-[var(--panel-muted)]">{metric.note}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex gap-3 rounded-xl p-3.5 text-[13px] leading-relaxed" style={{ background: "var(--warn-bg)", color: "var(--warn-fg)" }}>
              <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="m-0">
                <strong>Read these numbers carefully.</strong> They come from one split of a small dataset and do not establish clinical performance. CardioSense is an educational project and must not be used for diagnosis.
              </p>
            </div>

            <div className="mt-8 grid gap-8 @3xl:grid-cols-2">
              <div>
                <H3>Pipeline</H3>
                <Pipeline steps={cardiosense.architecture} />
                <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--panel-muted)]">{cardiosense.description[1]}</p>
              </div>
              <div>
                <H3>Technical highlights</H3>
                <ul className="m-0 space-y-1.5 pl-5 text-[14px] leading-relaxed">
                  {cardiosense.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            </div>
            <H3>Stack</H3>
            <Chips items={cardiosense.techStack} />
            <div className="mt-6"><RepoLink href={cardiosense.github}>View CardioSense on GitHub</RepoLink></div>
          </section>

          <div className="reveal mt-14 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--panel-line)] bg-[var(--panel-soft)] p-5">
            <p className="m-0 max-w-[48ch] text-sm leading-relaxed text-[var(--panel-muted)]">
              Looking for the full-stack work, including HireLens, which uses the Gemini API with structured output?
            </p>
            <button type="button" onClick={() => openWindow("safari")} className="hero-btn !px-4 !py-2">
              <FolderKanban size={15} /> Browse all projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Wrapped = WindowWrapper(MLLabWindow, "ml");
export default Wrapped;
