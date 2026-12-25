// node tools/voices.mjs [--dry] : fits the film to the voices.
// Reads the recordings and their word times (assets/voice/, times from tools/align.py) and the table in src/script.js.
// Cuts every line out of its recording, tightens the pauses, sets speed and loudness (assets/voice/lines/*.flac), and
// lays them out one after the other (src/timing.js). Pictures, captions and sounds follow. Then run tools/build.mjs.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)), SR = 48000, PAUSE = 0.15, LOUD = -16, dry = process.argv.includes("--dry");
if (!existsSync(root + "src/timing.js")) writeFileSync(root + "src/timing.js", "export const SPOKEN = [];\n");
const { LINES, RATE } = await import("../src/script.js");
const J = JSON.parse(readFileSync(root + "assets/voice/words.json")), all = J.all, at = {};
const r3 = (x) => Math.round(x * 1000) / 1000;

// 1. every line out of its recording: which stretches to keep, and when each word starts, beats and ends after the edit
const lines = LINES.map(([name, who, text, o = {}], n) => {
  const src = all || J[who], key = all ? "all" : who, count = text.replace(/\|/g, " ").trim().split(/\s+/).length, i0 = at[key] || 0, W = src.words.slice(i0, i0 + count); at[key] = i0 + count;
  const plain = (s) => s.toLowerCase().replace(/[^a-z0-9.]/g, ""), want = text.replace(/\|/g, " ").trim().split(/\s+/); want.forEach((w, i) => { if (!W[i] || plain(W[i][0]) !== plain(w)) throw new Error(`line ${n + 1}: the recording says "${W[i]?.[0]}", the script "${w}". Run tools/align.py again`); });
  const rate = RATE[who] || 1, prev = src.words[i0 - 1], next = src.words[i0 + count], hold = o.hold || {};
  const head = Math.min(0.04, prev ? Math.max(0, (W[0][1] - prev[2]) / 2) : W[0][1]), tail = Math.min(0.16, next ? Math.max(0, (next[1] - W[count - 1][2]) / 2) : 0.16);
  const keep = [[W[0][1] - head, 0]], pads = []; // stretches of the recording, and the silence put after each
  W.forEach((w, i) => {
    if (i === count - 1) return;
    const gap = W[i + 1][1] - w[2], to = hold[i] !== undefined ? hold[i] * rate : Math.min(gap, PAUSE * rate);
    if (hold[i] === undefined && gap - to < 0.02) return;
    // keep a little of the word's own decay and of the breath before the next one, then set the length of what is between
    const a = Math.min(gap * 0.5, 0.05, Math.max(0, to) * 0.6), b = Math.min(gap * 0.3, 0.03, Math.max(0, to) * 0.4);
    keep[keep.length - 1][1] = w[2] + a; pads.push(Math.max(0, to - a - b)); keep.push([W[i + 1][1] - b, 0]);
  });
  keep[keep.length - 1][1] = W[count - 1][2] + tail;
  const place = (t) => { let x = 0; for (let k = 0; k < keep.length; k += 1) { const [a, b] = keep[k]; if (t <= b || k === keep.length - 1) return x + Math.max(0, Math.min(t, b) - a); x += b - a + pads[k]; } return x; };
  const words = W.map(([, s, e, b]) => [s, b, e].map((t) => (place(t) - head) / rate)); // seconds after the first word starts
  return { key: name, who, text, o, n, file: src.file, keep, pads, rate, head: head / rate, length: (keep.reduce((x, [a, b]) => x + b - a, 0) + pads.reduce((x, y) => x + y, 0)) / rate, words };
});

// 2. where they fall: one after the other, each after its own pause
let end = 0;
lines.forEach((l) => { l.pause = l.o.gap ?? PAUSE; l.start = end + l.pause; end = l.start + l.words[l.words.length - 1][2]; l.end = end; });

const spoken = lines.filter((l) => l.who);
spoken.forEach((l, i) => { l.id = String(i + 1).padStart(2, "0") + "-" + l.who; });
const mm = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, "0")}`;
if (dry || process.argv.includes("--list")) spoken.forEach((l) => console.log(`${mm(l.start)} to ${mm(l.end)}  pause ${l.pause.toFixed(2)}  ${l.who.padEnd(6)} ${l.text.replace(/ \| /g, " ")}`));
console.log(`${spoken.length} lines, last word at ${mm(end)}`);
if (dry) process.exit();

// 3. the sound of every line: cut, joined without clicks, sped up without changing pitch, evened out, all equally loud
const dir = root + "assets/voice/lines/"; mkdirSync(dir, { recursive: true }); readdirSync(dir).filter((f) => f.endsWith(".flac")).forEach((f) => rmSync(dir + f));
const ff = (args, input) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { input, maxBuffer: 1 << 28 }), pcm = new Map(), raw = ["-f", "f32le", "-ar", String(SR), "-ac", "1"];
const load = (file) => { if (!pcm.has(file)) { const b = ff(["-i", root + "assets/voice/" + file, ...raw, "-"]); pcm.set(file, new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3)))); } return pcm.get(file); };
const level = (b) => { const t = spawnSync("ffmpeg", ["-hide_banner", "-nostats", ...raw, "-i", "-", "-af", "ebur128", "-f", "null", "-"], { input: b, maxBuffer: 1 << 28 }).stderr.toString(); return +t.slice(t.lastIndexOf("Summary:")).match(/I:\s+(-?[\d.]+) LUFS/)[1]; };
for (const l of spoken) {
  const x = load(l.file), parts = l.keep.map(([a, b]) => x.slice(Math.max(0, Math.round(a * SR)), Math.round(b * SR))), gaps = l.pads.map((p) => Math.round(p * SR));
  const y = new Float32Array(parts.reduce((n, p) => n + p.length, 0) + gaps.reduce((n, g) => n + g, 0)); let o = 0;
  parts.forEach((p, k) => {
    const fi = Math.round(SR * (k ? 0.012 : 0.008)), fo = Math.round(SR * (k < parts.length - 1 ? 0.03 : Math.min(0.09, l.head + 0.05)));
    for (let i = 0; i < p.length; i += 1) y[o + i] = p[i] * Math.min(1, (i + 1) / fi, (p.length - i) / fo);
    o += p.length + (gaps[k] || 0);
  });
  const shaped = ff([...raw, "-i", "-", "-af", `${l.rate !== 1 ? `atempo=${l.rate},` : ""}highpass=f=75,acompressor=threshold=0.1:ratio=2.2:attack=6:release=110:knee=4:detection=rms`, ...raw, "-"], Buffer.from(y.buffer));
  // how loud, frame by frame: what the characters move to
  const v = new Float32Array(shaped.buffer.slice(shaped.byteOffset, shaped.byteOffset + (shaped.length & ~3))), F = SR / 30, e = Array.from({ length: Math.ceil(v.length / F) }, (_, i) => Math.sqrt(v.subarray(i * F, (i + 1) * F).reduce((q, z) => q + z * z, 0) / F)), top = [...e].sort((p, q) => p - q)[Math.floor(e.length * 0.92)] || 1;
  l.loud = e.map((q) => Math.round(9 * Math.min(1, q / top) ** 0.8)).join("");
  const loops = Buffer.concat(Array(Math.max(1, Math.ceil((4 * SR * 4) / shaped.length))).fill(shaped)), gain = LOUD + (l.o.loud || 0) - level(loops); // short lines are measured in a loop
  ff([...raw, "-i", "-", "-af", `volume=${gain.toFixed(2)}dB,alimiter=limit=0.85:attack=2:release=60:level=false`, "-c:a", "flac", "-sample_fmt", "s32", dir + l.id + ".flac"], shaped);
}
writeFileSync(root + "src/timing.js", `// built by tools/voices.mjs from the recordings and src/script.js: edit that, not this
/** every line in film seconds: its sound (from, length) when each word starts and ends, and how loud it is (0 to 9, 30 times a second) */
export const SPOKEN = [
${spoken.map((l) => "  " + JSON.stringify({ key: l.key, id: l.id, who: l.who, text: l.text, card: l.o.card !== false, from: r3(l.start - l.head), length: r3(l.length), words: l.words.map(([s, , e]) => [r3(l.start + s), r3(l.start + e)]), loud: l.loud })).join(",\n")},
];
`);
console.log(`cut ${spoken.length} lines into assets/voice/lines/`);
