import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, FileText } from "lucide-react";

const Hero = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-kicker",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-name",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-role",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.45, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-tagline",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.7, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-cta",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 1.0, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-badge",
        { y: 16, scale: 0.95, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 1, delay: 1.35, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-scroll",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 1.7, ease: "power3.out" },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-visible px-6 pt-20"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/70 via-white to-slate-100/60 dark:from-transparent dark:via-[#0e0e10] dark:to-[#0e0e10]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(800px_500px_at_80%_-20%,var(--accent)/10,transparent)] dark:bg-[radial-gradient(800px_500px_at_80%_-20%,var(--accent-violet)/8,transparent)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(500px_400px_at_20%_140%,var(--accent-violet)/6,transparent)] dark:bg-[radial-gradient(500px_400px_at_20%_140%,var(--accent)/6,transparent)]" />

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center">
        <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold text-accent dark:text-accent/90 shadow-sm mb-8">
          <span className="h-2 w-2 rounded-full bg-current animate-pulse opacity-90" />
          SonamOS · v2.0
        </div>

        <h1 className="hero-name mb-2 text-[4.5rem] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-ink via-ink/90 to-ink dark:from-white dark:via-white/95 dark:to-white sm:text-[6rem] md:text-[8rem]">
          Sonam Narula
        </h1>

        <p className="hero-role mb-6 text-xl font-medium text-text-secondary tracking-wide sm:text-2xl">
          CS Undergraduate &nbsp;·&nbsp; Aspiring Software Engineer
        </p>

        <p className="hero-tagline mb-12 max-w-2xl text-lg font-light text-text leading-relaxed sm:text-xl md:text-2xl">
          "Curious by nature. Driven by questions. Defined by what I build."
        </p>

        <div className="hero-cta flex flex-wrap justify-center gap-4 mb-14">
          <a
            href="#projects"
            className="btn btn-primary"
            aria-label="View projects"
          >
            Explore Projects <ArrowRight size={16} strokeWidth={1.6} />
          </a>
          <a href="#about" className="btn btn-outline">
            About Me
          </a>
          <a
            href="/files/Sonam_Narula_Resume_Updated%20(1).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <FileText size={16} strokeWidth={1.6} className="mr-2" />
            View Resume
          </a>
        </div>

        <div className="hero-scroll flex flex-col items-center gap-2 text-text-muted text-xs font-medium uppercase tracking-wider">
          <span>Scroll to explore</span>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
