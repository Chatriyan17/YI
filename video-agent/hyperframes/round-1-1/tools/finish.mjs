// node tools/finish.mjs <picture.mp4, or a folder of numbered parts> <out.mp4> [loudness, default -14] [folder for the separate tracks]
// Lays the film's sound under its picture: mixes every <audio> tag of index.html from the lossless files, brings the
// effects down while someone speaks, brings the mix up behind a limiter, and joins the two. The picture is copied, never re-encoded.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DURATION } from "../src/script.js";

const [picture, out, target = "-14", stems] = process.argv.slice(2), root = fileURLToPath(new URL("..", import.meta.url)), SR = 48000, PEAK = -1.5;
if (!picture || !out) throw new Error("usage: node tools/finish.mjs <picture.mp4 | parts folder> <out.mp4> [LUFS] [tracks folder]");
const ff = (args, opts = {}) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { maxBuffer: 1 << 30, ...opts });
const measure = (file) => { const t = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"], { encoding: "utf8" }).stderr, s = t.slice(t.lastIndexOf("Summary:")); return { loud: +s.match(/I:\s+(-?[\d.]+) LUFS/)[1], peak: +s.match(/Peak:\s+(-?[\d.]+) dBFS/)[1] }; };

const tmp = mkdtempSync(tmpdir() + "/finish-");
try {
  // every tag, summed: first the voices, then the effects, which step back while someone speaks
  const len = 2 * Math.round(SR * DURATION), talk = new Float32Array(len), fx = new Float32Array(len), files = new Map(), STEP = SR / 100;
  const tags = readFileSync(root + "index.html", "utf8").match(/<audio [^>]*>/g).map((tag) => Object.fromEntries([...tag.matchAll(/([a-z-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])));
  const lay = (a, bus, down) => {
    const rate = +(a["data-playback-rate"] || 1), id = a.src + "@" + rate, duck = +(a["data-duck"] ?? 8);
    if (!files.has(id)) { const b = ff(["-i", root + a.src, ...(rate !== 1 ? ["-af", `atempo=${rate}`] : []), "-ac", "2", "-ar", String(SR), "-f", "f32le", "-"]); files.set(id, new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~7)))); }
    const x = files.get(id), from = 2 * Math.round((+(a["data-media-start"] || 0) / rate) * SR), at = 2 * Math.round(+a["data-start"] * SR), n = Math.min(2 * Math.round(+a["data-duration"] * SR), x.length - from, len - at), fade = 2 * Math.round(+(a["data-fade-out"] || 0) * SR), v = +a["data-volume"];
    for (let i = 0; i < n; i += 1) bus[at + i] += x[from + i] * v * (fade && n - i < fade ? (n - i) / fade : 1) * (down ? 10 ** ((-duck * down((at + i) >> 1)) / 20) : 1);
  };
  tags.filter((a) => a["data-voice"]).forEach((a) => lay(a, talk));
  // 0 to 1, a hundred times a second: someone speaks. It opens 60 ms early, waits 120 ms, and lets go over 250 ms
  const N = Math.ceil(len / 2 / STEP) + 1, rms = (bus, i, w = 1) => { let e = 0, n = 0; for (let k = 2 * STEP * i; k < Math.min(len, 2 * STEP * (i + w)); k += 1) { e += bus[k] * bus[k]; n += 1; } return 10 * Math.log10(e / Math.max(1, n) + 1e-12); };
  const says = Array.from({ length: N }, (_, i) => rms(talk, i) > -44), near = says.map((_, i) => says.slice(Math.max(0, i - 12), i + 7).some(Boolean)), on = new Float32Array(N + 1);
  near.forEach((v, i) => { on[i] = v ? Math.min(1, (on[i - 1] || 0) + 0.2) : Math.max(0, (on[i - 1] || 0) - 0.04); }); on[N] = on[N - 1];
  tags.filter((a) => !a["data-voice"]).forEach((a) => lay(a, fx, (k) => { const u = k / STEP, i = Math.floor(u); return on[i] + (on[i + 1] - on[i]) * (u - i); }));
  // is a word anywhere near drowned? both tracks as a phone plays them, in steps of a fifth of a second
  if (says.some(Boolean)) {
    const phone = (bus) => { writeFileSync(tmp + "/x.f32", Buffer.from(bus.buffer)); const b = ff(["-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", tmp + "/x.f32", "-af", "highpass=f=300,lowpass=f=6000", "-f", "f32le", "-"]); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~7))); };
    const v = phone(talk), e = phone(fx), gap = []; for (let i = 0; i + 20 < N; i += 10) if (says.slice(i, i + 20).filter(Boolean).length > 14) gap.push([rms(v, i, 20) - rms(e, i, 20), i / 100]);
    gap.sort((p, q) => p[0] - q[0]); console.log(`voice over effects: ${gap[gap.length >> 1][0].toFixed(0)} dB in the middle; closest ${gap.slice(0, 6).map(([d, t]) => `${d.toFixed(0)} dB at ${t.toFixed(1)} s`).join(", ")}`);
  }
  const mix = talk.map((x, i) => x + fx[i]);
  if (stems) for (const [n, bus] of [["voices", talk], ["effects", fx]]) { mkdirSync(stems, { recursive: true }); writeFileSync(tmp + "/x.f32", Buffer.from(bus.buffer)); ff(["-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", tmp + "/x.f32", "-c:a", "pcm_s24le", `${stems}/${n}.wav`]); }
  writeFileSync(tmp + "/mix.f32", Buffer.from(mix.buffer));
  // below 38 Hz nothing plays it back, it only eats headroom; then up to the target, with a limiter that looks between the samples
  const raw = ["-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", tmp + "/mix.f32"], hp = "highpass=f=38";
  ff([...raw, "-af", hp, "-c:a", "pcm_f32le", tmp + "/hp.wav"]);
  let gain = +target - measure(tmp + "/hp.wav").loud, got;
  for (let k = 0; k < 3; k += 1) { // limiting takes a little loudness away: put it back
    ff(["-i", tmp + "/hp.wav", "-af", `volume=${gain.toFixed(2)}dB,aresample=192000,alimiter=limit=${(10 ** (PEAK / 20)).toFixed(4)}:attack=4:release=90:level=false,aresample=${SR}`, "-c:a", "pcm_f32le", tmp + "/master.wav"]);
    got = measure(tmp + "/master.wav"); if (Math.abs(+target - got.loud) < 0.2) break; gain += +target - got.loud;
  }
  let video = ["-i", resolve(picture)];
  if (statSync(picture).isDirectory()) { writeFileSync(tmp + "/list.txt", readdirSync(picture).filter((f) => f.endsWith(".mp4")).sort().map((f) => `file '${resolve(picture, f)}'`).join("\n")); video = ["-f", "concat", "-safe", "0", "-i", tmp + "/list.txt"]; }
  ff([...video, "-i", tmp + "/master.wav", "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", resolve(out)]);
  const end = measure(resolve(out)); console.log(`${out}: ${end.loud} LUFS, true peak ${end.peak} dBTP (gain ${gain.toFixed(1)} dB)`);
} finally { rmSync(tmp, { recursive: true, force: true }); }
