import { ExternalLink } from "lucide-react";

const ProjectCard = ({ project }) => {
  const { name, category, description, techStack, github, live } = project;

  return (
    <article className="project-card group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-accent/80">
          {category || "Project"}
        </span>
      </div>

      <h3 className="text-xl font-semibold text-ink mb-2 leading-tight group-hover:text-accent transition-colors">{name}</h3>

      <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
        {Array.isArray(description) ? description[0] : description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {(techStack || []).slice(0, 6).map((tech, i) => (
          <span key={i} className="skill-badge">
            {tech}
          </span>
        ))}
        {(techStack || []).length > 6 && (
          <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-text-muted">
            +{(techStack || []).length - 6}
          </span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-accent/20 bg-accent/5 px-3 py-1.5 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors"
          >
            <span className="text-[10px]">GitHub</span>
            <ExternalLink size={12} strokeWidth={1.5} />
          </a>
        )}
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-transparent px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface hover:text-ink transition-colors"
          >
            Live demo
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
