import { ExternalLink } from "lucide-react";

const CaseStudyCard = ({ project, featured = false }) => {
  const {
    name,
    category,
    description,
    techStack,
    highlights,
    architecture,
    github,
    live,
    role,
    organization,
  } = project;

  return (
    <article className={`case-study-card ${featured ? "ring-1 ring-accent/20" : ""}`}>
      <div className="flex items-center justify-between gap-3 px-6 pt-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-accent/90">
          {category || "Case study"}
        </span>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <div className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <div className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
      </div>

      <div className="px-6 pb-2">
        <h2 className="text-xl font-semibold text-ink tracking-tight leading-snug mb-2">
          {name}
        </h2>
        {(role || organization) && (
          <p className="text-xs font-medium text-text-secondary">
            {role}{organization ? ` · ${organization}` : ""}
          </p>
        )}
      </div>

      <div className="px-6 pt-1 pb-6">
        <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-4">
          {Array.isArray(description) ? description.join(" ") : description}
        </p>

        <div className="flex flex-wrap gap-2">
          {(techStack || []).slice(0, 8).map((tech, i) => (
            <span key={i} className="skill-badge">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1 px-6 pb-8">
        {highlights && highlights.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
              Key features
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {architecture && architecture.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
              Architecture
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {architecture.map((item, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-border bg-surface px-3.5 py-2.5 text-[12px] font-medium text-ink leading-snug"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-6 pb-8 border-t border-border/50 flex flex-wrap gap-3">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-4 py-3 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors"
          >
            View on GitHub
            <ExternalLink size={13} strokeWidth={1.5} />
          </a>
        )}
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-4 py-3 text-xs font-semibold text-text-secondary hover:bg-surface hover:text-ink transition-colors"
          >
            Live demo
          </a>
        )}
      </div>
    </article>
  );
};

export default CaseStudyCard;
