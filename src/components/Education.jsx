import { GraduationCap, BookOpen } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const Education = () => {
  return (
    <section id="education" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <h2 className="section-title">Education</h2>
              <p className="section-subtitle">
                My Computer Science undergraduate journey.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="max-w-2xl">
            <div className="rounded-xl border border-border bg-panel p-8">
              <div className="flex items-start gap-4">
                <div className="shrink-0 flex h-11 w-11 items-center justify-center rounded-lg border border-accent/20 bg-accent/5 mt-0.5 text-accent dark:text-accent/80">
                  <GraduationCap size={20} strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-ink mb-1">
                    Bachelor of Technology — Computer Science
                  </h3>
                  <p className="text-sm font-medium text-accent dark:text-accent/70 mb-1">
                    JECRC University
                  </p>
                  <p className="text-xs text-text-muted mb-4">Expected Graduation: 2027 · Jaipur, India</p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Focused on Data Structures &amp; Algorithms, competitive programming, full-stack development and AI/ML.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-text-muted border-t border-border pt-4">
              <BookOpen size={14} strokeWidth={1.6} />
              <span>Relevant coursework: DSA, OOP, DBMS, OS, Computer Networks</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Education;
