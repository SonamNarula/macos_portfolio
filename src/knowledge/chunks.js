// Single source of truth for what SonamAI knows and what Spotlight can find.
// Everything here is derived from the verified portfolio data in constants/,
// plus a small set of hand-written facts that mirror the resume and profile.
// This file is imported by both the browser app and the /api/ask function.
import { locations, techStack } from "../constants/index.js";

export const SITE = {
  url: "https://sonamnarula-portfolio.vercel.app",
  email: "sonamnarula2108@gmail.com",
  github: "https://github.com/SonamNarula",
  linkedin: "https://www.linkedin.com/in/sonamnarula/",
  leetcode: "https://leetcode.com/sonamnarula2005",
  resume: "/files/Sonam_Narula_Resume.pdf",
  codolio: "https://codolio.com/profile/0PG2lf5S",
};

const projects = locations.work.children;
const byName = (name) => projects.find((p) => p.name === name);
const list = (items) => items.join("; ");
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const isML = (p) => /machine learning|computer vision|deep learning/i.test(p.category);

const projectChunks = projects.flatMap((p) => {
  const target = isML(p) ? { window: "ml" } : { window: "finder", data: { location: p.name.toLowerCase() } };
  const base = { kind: "project", target, link: p.github };
  return [
    {
      ...base,
      id: `project-${slug(p.name)}`,
      title: `${p.name} — overview`,
      text: `Project: ${p.name} (${p.category}). ${p.description.join(" ")} Source code: ${p.github}${p.live ? ` Live demo: ${p.live}` : ""}`,
    },
    {
      ...base,
      id: `project-${slug(p.name)}-details`,
      title: `${p.name} — features and architecture`,
      text: `${p.name} highlights: ${list(p.highlights)}. ${p.name} architecture: ${list(p.architecture)}. ${p.name} technology stack: ${list(p.techStack)}.`,
    },
  ];
});

const experienceChunks = locations.experience.children.map((e) => ({
  id: `experience-${slug(e.organization)}`,
  kind: "experience",
  title: `${e.organization} — ${e.role}`,
  target: { window: "finder", data: { location: "experience" } },
  text: `Experience at ${e.organization} (${e.role}). ${e.description.join(" ")} Highlights: ${list(e.highlights)}.`,
}));

const skillChunks = techStack.map((group) => ({
  id: `skills-${slug(group.category)}`,
  kind: "skills",
  title: `Skills — ${group.category}`,
  target: { window: "terminal" },
  text: `Sonam's ${group.category} skills: ${group.items.join(", ")}.`,
}));

const chromatica = byName("Chromatica");
const cardiosense = byName("CardioSense");


// ---- Derived facts: computed from the verified data so they cannot drift ----
const skillEvidence = techStack
  .flatMap((group) => group.items)
  .map((skill) => ({
    skill,
    used: projects.filter((p) => p.techStack.some((t) => t.toLowerCase().includes(skill.toLowerCase().replace(/\.js$/, "")))).map((p) => p.name),
  }))
  .filter((entry) => entry.used.length >= 2)
  .sort((a, b) => b.used.length - a.used.length);

const languages = techStack.find((g) => g.category === "Programming languages").items;
const fullStack = projects.filter((p) => !isML(p));
const mlProjects = projects.filter(isML);

const derivedChunks = [
  {
    id: "projects-list",
    kind: "project",
    title: "All projects at a glance",
    target: { window: "safari" },
    text: `Sonam's portfolio has ${projects.length} projects. Machine learning and computer vision: ${mlProjects.map((p) => p.name).join(", ")}. Full-stack and software engineering: ${fullStack.map((p) => `${p.name} (${p.category})`).join("; ")}. Source links: ${projects.map((p) => `${p.name} ${p.github}`).join("; ")}.`,
  },
  {
    id: "interests",
    kind: "about",
    title: "Interests: software engineering and machine learning",
    target: { window: "finder", data: { location: "about" } },
    text: `Sonam is interested in both software engineering and machine learning, and her portfolio shows both. Software engineering and full-stack work: ${fullStack.map((p) => p.name).join(", ")}. Machine learning and computer vision: ${mlProjects.map((p) => p.name).join(", ")}. She describes her interests as problem solving, data structures and algorithms, competitive programming, machine learning, AI and building useful products. She is an aspiring software engineer.`,
  },
  {
    id: "programming-languages",
    kind: "skills",
    title: "Programming languages",
    target: { window: "terminal" },
    text: `Programming languages listed in Sonam's portfolio: ${languages.join(", ")}. Python is used in her ML projects (Chromatica, CardioSense). JavaScript and TypeScript appear in her web projects. The portfolio does not state proficiency levels.`,
  },
  {
    id: "strongest-skills",
    kind: "skills",
    title: "Strongest technical skills (evidence from projects)",
    target: { window: "terminal" },
    text: `The portfolio does not rank skills or give proficiency scores, so there is no official "strongest skill". What it does show is which technologies recur across her projects: ${skillEvidence.map((e) => `${e.skill} (${e.used.length} projects: ${e.used.join(", ")})`).join("; ")}. Her competitive programming result (ICPC Algo Queen 2026, Global Rank 386) and her DSA leadership at DevCrest JU are evidence of problem-solving and algorithms work (this is an inference, not a stated rating).`,
  },
  {
    id: "competitive-programming",
    kind: "achievement",
    title: "Competitive programming and DSA",
    target: { window: "finder", data: { location: "about" } },
    text: `Competitive programming: ICPC Algo Queen 2026, Global Rank 386. LeetCode profile: ${SITE.leetcode}. Coding portfolio on Codolio: ${SITE.codolio}. She was Captain of the DSA Wing at DevCrest JU, and at TakeUForward she conducted DSA sessions for college students through online meets.`,
  },
];

export const chunks = [
  {
    id: "identity",
    kind: "about",
    title: "Who is Sonam Narula",
    target: { window: "finder", data: { location: "about" } },
    text:
      "Sonam Narula is a Computer Science undergraduate and aspiring software engineer. She is pursuing a B.Tech in Computer Science & Engineering at JECRC University, expected graduation 2027. Her tagline: Curious by nature. Driven by questions. Defined by what I build. Her interests are software engineering, problem solving, data structures and algorithms, competitive programming, machine learning, AI, and building useful products. " +
      locations.about.children[0].description.join(" "),
  },
  {
    id: "education",
    kind: "education",
    title: "Education",
    target: { window: "finder", data: { location: "about" } },
    text: "Education: B.Tech in Computer Science & Engineering at JECRC University. Expected graduation: 2027.",
  },
  {
    id: "achievements",
    kind: "achievement",
    title: "Achievements",
    target: { window: "finder", data: { location: "about" } },
    text:
      "Achievement: ICPC Algo Queen 2026, Global Rank 386. She was also Captain of the DSA Wing at DevCrest JU, an Incubation Ambassador at JECRC Incubation Centre, and a Campus Ambassador and team member at TakeUForward for three months.",
  },
  {
    id: "ml-overview",
    kind: "ml",
    title: "Machine Learning and Computer Vision work",
    target: { window: "ml" },
    text:
      "Sonam's machine learning work centres on two projects. Chromatica is a computer vision project that colorizes grayscale images using a pretrained Caffe network through OpenCV DNN and CIE LAB colour-space processing; the network is pretrained (Zhang et al., ECCV 2016) and was not trained from scratch by Sonam. CardioSense is a heart-disease prediction project that compares KNN, Decision Tree and Random Forest with stratified 5-fold cross-validation, saves a reusable pipeline, and serves predictions through Flask; its results come from a small dataset and are not clinical evidence. The ML Lab window in SonamOS presents both as case studies. She also built HireLens Nexus, which uses the Gemini API with structured JSON output for resume-aware interview preparation.",
  },
  {
    id: "chromatica-how",
    kind: "ml",
    title: "How Chromatica works",
    target: { window: "ml" },
    text: `How Chromatica works, step by step: ${chromatica.architecture.join(" → ")}. The input is converted to the CIE LAB colour space; the L (lightness) channel is fed to a pretrained Caffe network, which predicts the a and b chrominance channels as probabilities over 313 quantised colour bins; those are merged with the original full-resolution L channel and converted back to a normal colour image. The model is pretrained and not trained by Sonam.`,
  },
  {
    id: "cardiosense-how",
    kind: "ml",
    title: "How CardioSense works",
    target: { window: "ml" },
    text: `How CardioSense works: ${cardiosense.architecture.join(" → ")}. Reported results: mean cross-validation ROC-AUC 0.8995 for the selected Random Forest; held-out test accuracy 0.7869, F1 0.8169 and ROC-AUC 0.8983. These come from a small dataset and do not establish clinical performance. It is a learning project and must not be used for diagnosis.`,
  },
  ...derivedChunks,
  ...projectChunks,
  ...experienceChunks,
  ...skillChunks,
  {
    id: "resume",
    kind: "resume",
    title: "Resume",
    target: { window: "resume" },
    link: SITE.resume,
    text: `Sonam's resume is a PDF. Open the Resume window in SonamOS, use the Dock's Resume icon, or download it at ${SITE.url}${SITE.resume}.`,
  },
  {
    id: "contact",
    kind: "contact",
    title: "Contact and profiles",
    target: { window: "contact" },
    text: `Contact Sonam by email at ${SITE.email}. GitHub: ${SITE.github}. LinkedIn: ${SITE.linkedin}. LeetCode: ${SITE.leetcode}. Codolio: ${SITE.codolio}. The Contact window in SonamOS has these links and a copy-email button.`,
  },
  {
    id: "sonamai",
    kind: "sonamai",
    title: "About SonamAI",
    target: { window: "sonamai" },
    text:
      "SonamAI is a little assistant from Sonam's digital world. It is a retrieval-augmented assistant: it searches the portfolio's own knowledge base and a language model writes the answer from what it finds. It only knows what is in this portfolio.",
  },
];

// Entries for Spotlight: link targets that are not content chunks.
export const quickLinks = [
  { id: "ql-github", title: "GitHub", subtitle: SITE.github, kind: "link", href: SITE.github, keywords: "github code repositories" },
  { id: "ql-linkedin", title: "LinkedIn", subtitle: SITE.linkedin, kind: "link", href: SITE.linkedin, keywords: "linkedin profile network" },
  { id: "ql-leetcode", title: "LeetCode", subtitle: SITE.leetcode, kind: "link", href: SITE.leetcode, keywords: "leetcode problems competitive" },
  { id: "ql-email", title: "Email Sonam", subtitle: SITE.email, kind: "link", href: `mailto:${SITE.email}`, keywords: "email mail contact" },
];
