import { useState } from "react";
import { blogPosts } from "../constants/index.js";
import CaseStudyCard from "./CaseStudyCard";
import ProjectCard from "./ProjectCard";
import ScrollReveal from "./ScrollReveal";

const PROJECT_ORDER = ["HireLens", "CodeFusion", "Chromatica", "CardioSense", "AcornFolio", "Trackify", "NeuroNews"];

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Machine Learning", value: "ai / ml" },
  { label: "Computer Vision", value: "computer vision" },
  { label: "AI / Full Stack", value: "ai / full-stack" },
  { label: "Productivity", value: "productivity / analytics" },
  { label: "FinTech", value: "ai / fintech" },
];

const Projects = () => {
  const byName = Object.fromEntries(blogPosts.map((p) => [p.name, p]));
  const ordered = PROJECT_ORDER.map((name) => byName[name]).filter(Boolean);

  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? ordered
      : ordered.filter((p) => p.category && p.category.toLowerCase().includes(filter));

  return (
    <section id="projects" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <h2 className="section-title">Projects</h2>
              <p className="section-subtitle">
                A curated showcase of everything I've built—full-stack applications, AI systems, and computer vision tools.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="flex flex-wrap gap-2 mb-8">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  filter === f.value
                    ? "border-accent bg-accent/5 text-accent dark:text-accent/90"
                    : "border-border bg-panel text-text-secondary hover:border-accent/30 hover:text-accent dark:hover:text-accent/90"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-sm font-semibold uppercase tracking-wider text-text-muted mb-6">
            Featured case studies
          </p>
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {filtered
              .slice(0, 2)
              .map((project) => (
                <CaseStudyCard key={project.id} project={project} featured />
              ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-text-muted">
              More work
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.slice(2).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Projects;
