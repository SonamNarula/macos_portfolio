import { chunks, quickLinks } from "./chunks.js";

const apps = [
  { id: "app-finder", title: "Finder", subtitle: "Browse projects, about, experience and files", kind: "Application", target: { window: "finder" }, keywords: "home files browse folders" },
  { id: "app-projects", title: "Projects", subtitle: "All of Sonam's projects", kind: "Application", target: { window: "safari" }, keywords: "work portfolio software engineering full-stack" },
  { id: "app-ml", title: "ML Lab", subtitle: "Chromatica and CardioSense case studies", kind: "Application", target: { window: "ml" }, keywords: "machine learning deep learning computer vision ai" },
  { id: "app-sonamai", title: "SonamAI", subtitle: "Ask the assistant anything about Sonam", kind: "Application", target: { window: "sonamai" }, keywords: "assistant chat ai llm rag ask" },
  { id: "app-resume", title: "Resume", subtitle: "Sonam_Narula_Resume.pdf", kind: "Application", target: { window: "resume" }, keywords: "cv pdf download" },
  { id: "app-skills", title: "Skills", subtitle: "Languages, frontend, backend, databases, AI / ML, tools", kind: "Application", target: { window: "terminal" }, keywords: "technologies tech stack terminal" },
  { id: "app-contact", title: "Contact", subtitle: "Email, GitHub, LinkedIn and LeetCode", kind: "Application", target: { window: "contact" }, keywords: "email reach hire" },
  { id: "app-photos", title: "Photos", subtitle: "A few moments", kind: "Application", target: { window: "photos" }, keywords: "gallery pictures" },
];

const KIND = { project: "Project", skills: "Skill", education: "Education", achievement: "Achievement", experience: "Experience", about: "About", ml: "Machine Learning" };

const firstSentence = (text) => {
  const match = text.match(/^(.{20,110}?[.!?])(\s|$)/);
  return match ? match[1] : `${text.slice(0, 100)}…`;
};

const fromChunks = chunks
  .filter((c) => !["resume", "contact", "sonamai"].includes(c.kind) && !c.id.endsWith("-details"))
  .map((c) => ({
    id: `kb-${c.id}`,
    title: c.title.replace(/ — overview$/, ""),
    subtitle: firstSentence(c.text.replace(/^Project: [^.]*\)\. /, "")),
    kind: KIND[c.kind] || "Item",
    target: c.target,
    keywords: c.kind,
    text: c.text.toLowerCase(),
  }));

export const spotlightIndex = [
  ...apps,
  ...fromChunks,
  ...quickLinks.map((l) => ({ ...l, kind: "Link", target: { href: l.href } })),
];

export const suggestions = apps.slice(0, 6);

export function search(query) {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return suggestions;
  return spotlightIndex
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const meta = `${entry.subtitle} ${entry.keywords || ""}`.toLowerCase();
      const all = `${title} ${meta} ${entry.text || ""}`;
      if (!tokens.every((t) => all.includes(t))) return null;
      let score = 0;
      if (title.startsWith(tokens[0])) score += 60;
      for (const t of tokens) score += (title.includes(t) ? 30 : 0) + (meta.includes(t) ? 12 : 0) + 3;
      if (entry.kind === "Application") score += 8;
      return { entry, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 7)
    .map((r) => r.entry);
}
