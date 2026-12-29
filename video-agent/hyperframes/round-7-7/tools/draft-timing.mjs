// node tools/draft-timing.mjs : a stand-in for the voices. Writes src/timing.js from the lines in src/script.js alone, with word lengths
// estimated from the voices of Round 1.1 (a straight-line fit over its 141 words). No sound: the film plays with captions and effects.
// As soon as there are recordings, tools/align.py and tools/voices.mjs write the real src/timing.js over it.
import { existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url)); if (!existsSync(root + "src/timing.js")) writeFileSync(root + "src/timing.js", "export const SPOKEN = [];\n");
const { LINES } = await import("../src/script.js"), r3 = (x) => Math.round(x * 1000) / 1000; let end = 0;
// a number is said as words: 1829 takes as long as "eighteen twenty-nine"
const letters = (x) => x.replace(/[^A-Za-z0-9]/g, "").replace(/\d+/g, (n) => "x".repeat(n.length > 3 ? 18 : [4, 9, 16][n.length - 1]));
const spoken = LINES.map(([key, who, text, o = {}], n) => {
  const w = text.replace(/\|/g, " ").trim().split(/\s+/); let t = end + (o.gap ?? 0.15); const from = t;
  const words = w.map((x, i) => { const last = i === w.length - 1, stop = /[.,:?!]$/.test(x), d = 0.085 + 0.0475 * letters(x).length + (stop ? 0.17 : 0), s = t; t += d + (last ? 0 : stop ? 0.13 : 0) + (last ? 0 : o.hold?.[i] || 0); return [r3(s), r3(s + d)]; }); end = words.at(-1)[1];
  // a pulse for every two or three letters: what the characters move to
  const length = end - from + 0.16, loud = Array.from({ length: Math.ceil(length * 30) }, (_, i) => { const x = from + i / 30, k = words.findIndex(([a, b]) => x >= a && x < b); if (k < 0) return 0; const [a, b] = words[k], syl = Math.max(1, Math.round(w[k].length / 3)), u = ((x - a) / (b - a)) * syl; return Math.round(9 * (0.35 + 0.6 * Math.abs(Math.sin(Math.PI * u)))); }).join("");
  return { key, id: String(n + 1).padStart(2, "0") + "-" + who, who, text, card: o.card !== false, from: r3(from), length: r3(length), words, loud };
});
writeFileSync(root + "src/timing.js", `// built by tools/draft-timing.mjs: ESTIMATED, there are no recordings yet. tools/voices.mjs replaces it
export const SPOKEN = [\n${spoken.map((l) => "  " + JSON.stringify(l)).join(",\n")},\n];\n`);
console.log(`${spoken.length} lines, last word at ${end.toFixed(1)} s (estimated)`);
