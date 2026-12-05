// Retrieval for SonamAI: BM25 over the portfolio knowledge base.
// No external services and no embeddings API: the index is built in memory
// from src/knowledge/chunks.js when the function starts.
import { chunks } from "../src/knowledge/chunks.js";

const STOP = new Set(
  "a an and are as at be by can did do does for from has have how i in is it its me my of on or she her he his tell to was what when where which who whom why will with you your about give show explain please sonam sonams narula find use know any".split(" ")
);

// Light normalisation so "colorize / colorization", "project / projects" meet.
const stem = (word) =>
  word
    .replace(/(ization|isation)$/, "iz")
    .replace(/(izing|ize|ized|izes)$/, "iz")
    .replace(/(ing|ed|es|s)$/, (m, _g, offset) => (offset > 3 ? "" : m));

const tokenize = (text) =>
  (text.toLowerCase().match(/[a-z0-9+#.]+/g) || [])
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter((t) => t && (t.length > 1 || t === "c") && !STOP.has(t))
    .map(stem);

// Words people use that differ from the wording in the knowledge base.
const SYNONYMS = {
  ml: ["machin", "learn", "deep", "vision", "classif"],
  ai: ["machin", "learn", "gemini"],
  llm: ["gemini", "prompt"],
  cv: ["vision", "opencv"],
  fullstack: ["full-stack", "react", "node", "express", "mongodb"],
  "full-stack": ["react", "node", "express", "mongodb"],
  cv_: ["resume"],
  college: ["jecrc", "universit", "b.tech"],
  degree: ["b.tech", "universit"],
  study: ["b.tech", "jecrc", "universit"],
  graduat: ["2027", "jecrc"],
  mail: ["email"],
  reach: ["email", "contact"],
  hire: ["contact", "resume"],
  award: ["icpc", "achievement", "rank"],
  win: ["icpc", "rank"],
  stack: ["technologi", "skill"],
  tech: ["technologi", "skill"],
  technologi: ["skill", "python", "react", "node", "scikit"],
  language: ["python", "c++", "javascript", "typescript", "sql"],
  color: ["colour", "chromatica"],
  colour: ["color", "chromatica"],
  heart: ["cardiosense"],
  grayscale: ["chromatica"],
};

const docs = chunks.map((chunk) => {
  const titleTokens = new Set(tokenize(chunk.title));
  const tokens = tokenize(`${chunk.title} ${chunk.title} ${chunk.text}`);
  const tf = new Map();
  tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));
  return { chunk, tf, length: tokens.length, titleTokens };
});

const avgLength = docs.reduce((sum, d) => sum + d.length, 0) / docs.length;
const df = new Map();
docs.forEach(({ tf }) => tf.forEach((_, term) => df.set(term, (df.get(term) || 0) + 1)));
const idf = (term) => Math.log(1 + (docs.length - (df.get(term) || 0) + 0.5) / ((df.get(term) || 0) + 0.5));

const K1 = 1.4;
const B = 0.72;

const expand = (terms) => {
  const out = [...terms];
  terms.forEach((t) => (SYNONYMS[t] || []).forEach((s) => out.push(...tokenize(s).concat(s.includes("-") || s.includes(".") ? [s] : []))));
  return out;
};

const score = (doc, terms) => {
  let total = 0;
  for (const term of new Set(terms)) {
    // Naming something ("HireLens", "Chromatica") should surface its own passages first.
    if (doc.titleTokens.has(term)) total += 1.2 * idf(term);
  }
  for (const term of terms) {
    const freq = doc.tf.get(term);
    if (!freq) continue;
    total += idf(term) * ((freq * (K1 + 1)) / (freq + K1 * (1 - B + (B * doc.length) / avgLength)));
  }
  return total;
};

/**
 * @param {string} query latest user question
 * @param {string} [context] earlier user turns, used at lower weight for follow-ups
 * @param {number} [limit]
 * @param {string[]} [recentIds] chunk ids cited by the previous answer
 */
export function retrieve(query, context = "", limit = 6, recentIds = []) {
  const main = expand(tokenize(query));
  const earlier = tokenize(context);
  const results = docs
    // Passages used for the previous answer get a small boost so follow-ups
    // such as "what about its metrics?" stay on topic.
    .map((doc) => ({ chunk: doc.chunk, score: score(doc, main) + 0.35 * score(doc, earlier) + (recentIds.includes(doc.chunk.id) && score(doc, main) > 0 ? 0.8 : 0) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  // Follow-ups ("what about its metrics?") often share no words with the
  // knowledge base, so carry over what the previous answer was based on.
  const followUp = /\b(it|its|that|this|those|these|they|them|there|more|also|else|why|how|which)\b/i.test(query);
  if (recentIds.length && (!results.length || results[0].score < 2.5 || followUp)) {
    for (const id of recentIds.slice(0, 2)) {
      const doc = docs.find((d) => d.chunk.id === id);
      if (doc && !results.some((r) => r.chunk.id === id)) results.push({ chunk: doc.chunk, score: 0 });
    }
  }

  // Always ground the model with who Sonam is when the match is weak.
  const weak = !results.length || results[0].score < 1.5;
  if (weak) {
    const identity = docs.find((d) => d.chunk.id === "identity").chunk;
    if (!results.some((r) => r.chunk.id === identity.id)) results.push({ chunk: identity, score: 0 });
  }
  const found = results.map((r) => r.chunk);
  // Only passages close to the best match are worth showing as sources.
  const best = results[0]?.score || 0;
  found.relevantIds = results.filter((r) => r.score >= Math.max(1.5, best * 0.5)).map((r) => r.chunk.id);
  found.weak = weak && !recentIds.length; // nothing relevant: callers show no sources
  return found;
}
