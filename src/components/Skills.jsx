import { techStack } from "../constants/index.js";
import ScrollReveal from "./ScrollReveal";

const CATEGORY_LABELS = {
  Languages: "Programming languages",
  Frontend: "Frontend development",
  Backend: "Backend development",
  "AI / ML": "AI / ML",
  Tools: "Developer tools",
  "Core CS": "Foundations",
};

const Skills = () => {
  return (
    <section id="skills" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <h2 className="section-title">Technical skills</h2>
              <p className="section-subtitle">
                Technologies I work with, organized by category. Every item here is drawn from projects in this portfolio.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {techStack.map((category, i) => (
            <ScrollReveal key={category.category} delay={i * 0.05}>
              <div className="rounded-xl border border-border bg-panel p-6 hover:border-accent/30 transition-colors">
                <h3 className="text-sm font-semibold text-ink mb-4 tracking-tight">
                  {CATEGORY_LABELS[category.category] || category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech, j) => (
                    <span key={j} className="skill-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
