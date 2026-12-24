// node tools/finish.mjs <picture.mp4, or a folder of numbered parts> <out.mp4> [loudness, default -19]
// Lays the film's sound under its picture: mixes every <audio> tag of index.html from the lossless files,
// brings the mix up behind a limiter, and joins the two. The picture is copied, never re-encoded.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DURATION } from "../src/script.js";

const [picture, out, target = "-19"] = process.argv.slice(2), root = fileURLToPath(new URL("..", import.meta.url)), SR = 48000, PEAK = -1.5;
if (!picture || !out) throw new Error("usage: node tools/finish.mjs <picture.mp4 | parts folder> <out.mp4> [LUFS]");
const ff = (args, opts = {}) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { maxBuffer: 1 << 30, ...opts });
const measure = (file) => { const t = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"], { encoding: "utf8" }).stderr, s = t.slice(t.lastIndexOf("Summary:")); return { loud: +s.match(/I:\s+(-?[\d.]+) LUFS/)[1], peak: +s.match(/Peak:\s+(-?[\d.]+) dBFS/)[1] }; };

const tmp = mkdtempSync(tmpdir() + "/finish-");
try {
  // every tag, summed
  const mix = new Float32Array(2 * Math.round(SR * DURATION)), files = new Map();
  for (const tag of readFileSync(root + "index.html", "utf8").match(/<audio [^>]*>/g)) {
    const a = Object.fromEntries([...tag.matchAll(/([a-z-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), rate = +(a["data-playback-rate"] || 1), id = a.src + "@" + rate;
    if (!files.has(id)) { const b = ff(["-i", root + a.src, ...(rate !== 1 ? ["-af", `atempo=${rate}`] : []), "-ac", "2", "-ar", String(SR), "-f", "f32le", "-"]); files.set(id, new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~7)))); }
    const x = files.get(id), from = 2 * Math.round((+(a["data-media-start"] || 0) / rate) * SR), at = 2 * Math.round(+a["data-start"] * SR), n = Math.min(2 * Math.round(+a["data-duration"] * SR), x.length - from, mix.length - at), fade = 2 * Math.round(+(a["data-fade-out"] || 0) * SR), v = +a["data-volume"];
    for (let i = 0; i < n; i += 1) mix[at + i] += x[from + i] * v * (fade && n - i < fade ? (n - i) / fade : 1);
  }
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
  if (picture !== "-") ff([...video, "-i", tmp + "/master.wav", "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", resolve(out)]);
  const end = measure(resolve(out)); console.log(`${out}: ${end.loud} LUFS, true peak ${end.peak} dBTP (gain ${gain.toFixed(1)} dB)`);
} finally { rmSync(tmp, { recursive: true, force: true }); }
