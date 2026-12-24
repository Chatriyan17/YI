// node tools/voices.mjs [--dry] : fits the film to the voices.
// Reads the recordings and their word times (assets/voice/, times from tools/align.py) and the table in src/script.js.
// Cuts every line out of its recording, tightens the pauses, sets speed and loudness (assets/voice/lines/*.flac), and
// works out where every line and every moment of the picture falls in the film (src/timing.js). Then run tools/build.mjs.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)), SR = 48000, PAUSE = 0.15, LOUD = -16, dry = process.argv.includes("--dry");
if (!existsSync(root + "src/timing.js")) writeFileSync(root + "src/timing.js", "export const MAP = [[0, 0]];\nexport const SPOKEN = [];\n");
const { LINES, WAIT, RATE } = await import("../src/script.js");
const J = JSON.parse(readFileSync(root + "assets/voice/words.json")), all = J.all, at = {};
const r3 = (x) => Math.round(x * 1000) / 1000;

// 1. every line out of its recording: which stretches to keep, and when each word starts, beats and ends after the edit
const lines = LINES.map(([who, text, o = {}], n) => {
  if (!who) return { silence: true, moment: text, after: o };
  const src = all || J[who], key = all ? "all" : who, count = text.replace(/[/|]/g, " ").trim().split(/\s+/).length, i0 = at[key] || 0, W = src.words.slice(i0, i0 + count); at[key] = i0 + count;
  const plain = (s) => s.toLowerCase().replace(/[^a-z0-9.]/g, ""), want = text.replace(/[/|]/g, " ").trim().split(/\s+/); want.forEach((w, i) => { if (!W[i] || plain(W[i][0]) !== plain(w)) throw new Error(`line ${n + 1}: the recording says "${W[i]?.[0]}", the script "${w}". Run tools/align.py again`); });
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
  return { who, text, o, n, file: src.file, keep, pads, rate, head: head / rate, length: (keep.reduce((x, [a, b]) => x + b - a, 0) + pads.reduce((x, y) => x + y, 0)) / rate, words };
});

// 2. where they fall. The voices set the pace; between two beats the picture waits or hurries where it is still (WAIT)
const knots = [[0, 0]], last = () => knots[knots.length - 1], notes = [];
const knot = (s, f) => { const [a, b] = last(); if (s - a < 0.004) return; if (f <= b) throw new Error(`moment ${s} would come before moment ${a}`); knots.push([s, f]); };
let end = null;
lines.forEach((l) => {
  const natural = (s) => last()[1] + s - last()[0];
  if (l.silence) { if (natural(l.moment) < end + l.after) knot(l.moment, end + l.after); return; }
  const { o, words } = l, [lo, hi] = [o.gap ?? PAUSE].flat(); (o.on || []).forEach(([k]) => { if (!words[Math.floor(k)]) throw new Error(`line ${l.n + 1} has no word ${k}`); });
  const pos = (k) => (Number.isInteger(k) ? words[k][1] : words[Math.floor(k)][0] + (words[Math.floor(k)][2] - words[Math.floor(k)][0]) * (k % 1));
  const beats = o.from !== undefined ? [[null, o.from], ...(o.on || [])] : o.on || [], off = (k) => (k === null ? 0 : pos(k));
  let f = o.at ?? (beats.length ? natural(beats[0][1]) - off(beats[0][0]) : end + lo);
  if (end !== null) { if (f < end + lo) f = end + lo; if (hi !== undefined && f > end + hi) f = end + hi; }
  beats.forEach(([k, s]) => knot(s, f + off(k)));
  l.start = f; l.pause = end === null ? f : f - end; end = f + words[words.length - 1][2]; l.end = end;
});
knots.forEach((k) => { k[1] = k[0] + Math.round((k[1] - k[0]) * 30) / 30; }); // whole frames, so an untouched stretch stays the same picture, frame for frame
const MAP = [[0, 0]];
for (let i = 1; i < knots.length; i += 1) {
  const [sa, fa] = knots[i - 1], [sb, fb] = knots[i], extra = fb - fa - (sb - sa), spans = WAIT.map(([a, b]) => [Math.max(a, sa), Math.min(b, sb)]).filter(([a, b]) => b - a > 0.01), room = spans.reduce((x, [a, b]) => x + b - a, 0);
  const give = !room || Math.abs(extra) < 0.012 ? 0 : extra > 0 ? extra : Math.max(extra, -0.6 * room), rest = (fb - fa - give) / (sb - sa); // what the still spans can't give, everything shares
  let s = sa, f = fa; const go = (to, more) => { if (to - s < 1e-6) return; f += (to - s) * rest + more; s = to; MAP.push([s, f]); };
  if (give) spans.forEach(([a, b]) => { go(a, 0); go(b, (give * (b - a)) / room); });
  go(sb, 0); MAP[MAP.length - 1] = [sb, fb];
  if (rest < 0.7 || rest > 1.3) notes.push(`the picture runs at ${(1 / rest).toFixed(2)}x between ${sa.toFixed(2)} and ${sb.toFixed(2)}`);
}
const film = (t) => { for (let i = 1; i < MAP.length; i += 1) if (t <= MAP[i][0]) { const p = MAP[i - 1], q = MAP[i]; return p[1] + ((q[1] - p[1]) * (t - p[0])) / (q[0] - p[0]); } const l = MAP[MAP.length - 1]; return l[1] + t - l[0]; };

const spoken = lines.filter((l) => l.who);
spoken.forEach((l, i) => { l.id = String(i + 1).padStart(2, "0") + "-" + l.who; });
const mm = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, "0")}`;
if (dry || process.argv.includes("--list")) spoken.forEach((l) => console.log(`${mm(l.start)} to ${mm(l.end)}  pause ${l.pause.toFixed(2)}  ${l.who.padEnd(6)} ${l.text.replace(/ [/|] /g, " ")}`));
notes.forEach((x) => console.log("note: " + x));
console.log(`${spoken.length} lines, last word at ${mm(end)}, ${MAP.length - 1} stretches: ${MAP.slice(1).map(([s, f], i) => [s, (s - MAP[i][0]) / (f - MAP[i][1])]).filter(([, v]) => Math.abs(v - 1) > 0.03).map(([s, v]) => `to ${s.toFixed(2)} at ${v.toFixed(2)}x`).join(", ")}`);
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
/** [script second, film second] */
export const MAP = ${JSON.stringify(MAP.map((p) => p.map((x) => Math.round(x * 1e4) / 1e4))).replace(/\],\[/g, "], [")};
/** every line in film seconds: its sound (from, length) when each word starts and ends, and how loud it is (0 to 9, 30 times a second) */
export const SPOKEN = [
${spoken.map((l) => "  " + JSON.stringify({ id: l.id, who: l.who, text: l.text, card: l.o.card !== false, from: r3(l.start - l.head), length: r3(l.length), words: l.words.map(([s, , e]) => [r3(l.start + s), r3(l.start + e)]), loud: l.loud })).join(",\n")},
];
`);
console.log(`cut ${spoken.length} lines into assets/voice/lines/`);
