import { Code2, Brain, Layers3, Users, GraduationCap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const About = () => {
  const pillars = [
    {
      icon: Code2,
      title: "Building software",
      body: "I enjoy understanding how systems work, breaking down complex problems, and turning ideas into working software—from full-stack applications to AI-powered tools.",
    },
    {
      icon: Brain,
      title: "Problem-solving",
      body: "Data structures, algorithms and competitive programming taught me to think in patterns, edge cases and trade-offs before writing a single line of code.",
    },
    {
      icon: Layers3,
      title: "AI / ML",
      body: "Generative AI, LLMs, RAG and LangChain are areas I explore to build practical, intelligent experiences grounded in real constraints.",
    },
    {
      icon: Users,
      title: "Community",
      body: "I learn with and mentor peers through student technology communities, because growth is better when it's shared.",
    },
  ];

  return (
    <section id="about" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <h2 className="section-title">About me</h2>
              <p className="section-subtitle">
                I'm <strong>Sonam Narula</strong>, a Computer Science undergraduate at JECRC University (expected graduation 2027). My interests sit at the intersection of
                problem-solving, Data Structures and Algorithms, competitive programming, and Artificial Intelligence.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-panel p-6 hover:border-accent/30 transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 mb-4 text-accent dark:text-accent/80">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="text-sm font-semibold text-ink mb-2">{pillar.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{pillar.body}</p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-12">
          <div className="rounded-xl-xl border border-border bg-panel p-8 lg:p-12">
            <div className="flex items-start gap-4">
              <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/5 text-accent dark:text-accent/80">
                <GraduationCap size={18} strokeWidth={1.6} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-ink mb-1">Education</h3>
                <p className="text-sm font-medium text-accent dark:text-accent/70 mb-2">
                  B.Tech Computer Science &amp; Engineering · JECRC University
                </p>
                <p className="text-xs text-text-muted mb-4">Expected Graduation: 2027 · Jaipur, India</p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Focused on Data Structures &amp; Algorithms, competitive programming, full-stack development and AI/ML.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
