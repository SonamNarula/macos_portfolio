import { Trophy, Code2, Laptop } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const achievements = [
  {
    title: "ICPC Algo Queen 2026",
    subtitle: "Global Rank 386",
    body: "Competitive programming milestone reflecting sustained problem-solving practice across Data Structures and Algorithms.",
    icon: Trophy,
  },
  {
    title: "LeetCode",
    subtitle: "sonamnarula2005",
    body: "Active problem-solving profile tracking DSA progress and contest participation.",
    icon: Code2,
    href: "https://leetcode.com/u/sonamnarula2005/",
  },
  {
    title: "GitHub",
    subtitle: "SonamNarula",
    body: "Open-source repositories and project work across full-stack, AI and collaborative tooling.",
    icon: Laptop,
    href: "https://github.com/SonamNarula",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <h2 className="section-title">Achievements</h2>
              <p className="section-subtitle">
                Competitive programming, coding profiles and engineering milestones.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div
                  className={`rounded-xl border border-border bg-panel p-6 hover:border-accent/30 transition-colors ${
                    i === 0 ? "ring-1 ring-accent/40 shadow-lg" : ""
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-accent/20 bg-accent/5 mb-4 text-accent dark:text-accent/80">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="text-base font-semibold text-ink mb-1">{item.title}</h3>
                  <p className="text-sm font-medium text-accent dark:text-accent/70 mb-2">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {item.body}
                  </p>
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                    >
                      Open profile
                    </a>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
