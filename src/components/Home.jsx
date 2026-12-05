import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FileText, FolderKanban, FlaskConical, Sparkles } from "lucide-react";
import useWindowStore from "../store/window.js";
import useUiStore from "../store/ui.js";

const LetterHover = ({ children, className = "" }) => (
  <span className={`inline-block cursor-default ${className}`} aria-label={children}>
    {Array.from(children).map((character, index) => (
      <span
        key={index}
        data-letter
        className="inline-block transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-[var(--accent)]"
        aria-hidden="true"
      >
        {character === " " ? "\u00a0" : character}
      </span>
    ))}
  </span>
);

// Buttons drift a few pixels toward the pointer.
const Magnetic = ({ children, className, ...props }) => {
  const ref = useRef(null);
  const onMove = (event) => {
    if (useUiStore.getState().reduceMotion) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.28;
    gsap.to(ref.current, { x, y, duration: 0.25, ease: "power2.out" });
  };
  const reset = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
  return (
    <button ref={ref} type="button" className={`hero-btn ${className}`} onPointerMove={onMove} onPointerLeave={reset} {...props}>
      {children}
    </button>
  );
};

const desktopProjects = [
  { name: "CardioSense", location: "cardiosense" },
  { name: "Chromatica", location: "chromatica" },
  { name: "HireLens", location: "hirelens" },
  { name: "AcornFolio", location: "acornfolio" },
  { name: "CodeFusion", location: "codefusion" },
  { name: "Trackify", location: "trackify" },
];

const Home = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const rootRef = useRef(null);

  // One orchestrated entrance: the name settles in letter by letter.
  useGSAP(
    () => {
      if (useUiStore.getState().reduceMotion) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-name] [data-letter]", { y: 36, opacity: 0, duration: 0.7, stagger: 0.035, clearProps: "transform,opacity" })
        .from("[data-reveal]", { y: 12, opacity: 0, duration: 0.55, stagger: 0.09, clearProps: "transform,opacity" }, "-=0.35");
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="home"
      aria-label="Sonam Narula"
      className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden px-5 pb-24 pt-10"
      style={{ color: "var(--hero-fg)" }}
    >
      <div className="absolute left-3 top-[52px] z-20 hidden flex-col gap-3 sm:left-5 sm:top-[60px] sm:flex">
        {desktopProjects.map((project) => (
          <button
            key={project.location}
            type="button"
            onDoubleClick={() => openWindow("finder", { location: project.location })}
            onKeyDown={(event) => event.key === "Enter" && openWindow("finder", { location: project.location })}
            className="group flex w-[100px] flex-col items-center gap-1 rounded-lg p-2 text-center transition-colors hover:bg-[var(--glass-hover)]"
            title={`Double-click to open ${project.name}`}
            aria-label={`Open ${project.name} project folder`}
          >
            <img src="/images/folder.png" alt="" draggable="false" className="h-14 w-[68px] object-contain transition-transform duration-150 group-hover:scale-105" />
            <span className="max-w-full text-xs font-medium leading-4" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.35)" }}>
              {project.name}
            </span>
          </button>
        ))}
      </div>

      <div className="max-w-[760px] text-center">
        <p data-reveal className="mb-3 text-base font-medium sm:text-xl" style={{ color: "var(--hero-muted)" }}>
          Hello, I&rsquo;m
        </p>

        <h1 data-name className="whitespace-nowrap text-[44px] font-bold leading-[1.02] tracking-tight sm:text-7xl md:text-[88px]">
          <LetterHover>Sonam Narula</LetterHover>
        </h1>

        <p data-reveal className="mt-5 text-lg font-medium sm:text-2xl">
          CS Undergraduate &middot; Aspiring Software Engineer
        </p>

        <p data-reveal className="mx-auto mt-3 max-w-[34ch] text-sm italic sm:max-w-none sm:text-base" style={{ color: "var(--hero-muted)" }}>
          Curious by nature. Driven by questions. Defined by what I build.
        </p>

        <div data-reveal className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <Magnetic className="primary" onClick={() => openWindow("safari")}>
            <FolderKanban size={16} /> View projects
          </Magnetic>
          <Magnetic onClick={() => openWindow("ml")}>
            <FlaskConical size={16} /> ML Lab
          </Magnetic>
          <Magnetic onClick={() => openWindow("resume")}>
            <FileText size={16} /> Resume
          </Magnetic>
          <Magnetic onClick={() => openWindow("sonamai")}>
            <Sparkles size={16} /> Ask SonamAI
          </Magnetic>
        </div>

        <div data-reveal className="mt-7 inline-flex rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-2 text-xs font-semibold backdrop-blur-md sm:text-sm">
          ICPC Algo Queen 2026 &middot; Global Rank 386
        </div>
      </div>
    </section>
  );
};

export default Home;
