// The film's sounds come from SFX Kit by Wyzowl (320 effects, CC0), as packed on npm. Only the ones the
// script uses are kept, in assets/sfx/ (not committed: this fetches them again, pinned by hash). Piano notes are made here.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const PACK = "https://registry.npmjs.org/@fastmotion/sfx/-/sfx-0.7.0.tgz";
const HASH = "sha512-HsjnggdW4k6iZWdWO1Pu1N2jGZm+h7nEI8u7zry20z0G8ftqa7U2R5FEy02jtCbKR3Z+S3cRDS+rCxHPPu2PHQ==";

const NOTE = /^note-([a-g])(s?)([3-5])$/;
/** One note of a small soft piano, made right here: note-c4, note-cs4 (s = sharp), note-d4 … note-b4, octaves 3 to 5. Round 7.6 plays its twelve keys with them. */
function note(id, dir) {
  const [, n, sharp, oct] = id.match(NOTE), half = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }[n] + (sharp ? 1 : 0), f0 = 440 * 2 ** ((half - 9) / 12 + (oct - 4)), SR = 48000, LEN = 2.2, N = Math.round(SR * LEN), x = new Float32Array(2 * N);
  // eight partials, a little sharp like on a real string, the high ones gone first; two strings a hair apart, one to the left and one to the right; and the felt hammer's knock
  [1, 0.62, 0.36, 0.2, 0.11, 0.07, 0.04, 0.025].forEach((a, i) => { const h = i + 1, f = f0 * h * Math.sqrt(1 + 0.0004 * h * h), d = (1.5 + 0.8 * h) * Math.sqrt(f0 / 330); for (const side of [0, 1]) { const w = 2 * Math.PI * f * (1 + (side - 0.5) * 0.0006); for (let k = 0; k < N; k += 1) { const t = k / SR; x[2 * k + side] += a * Math.sin(w * t) * (0.72 * Math.exp(-2.4 * d * t) + 0.28 * Math.exp(-0.8 * d * t)); } } });
  let seed = 7, low = 0; for (let k = 0; k < 0.05 * SR; k += 1) { seed = (seed * 16807) % 2147483647; low += 0.22 * (seed / 1073741823.5 - 1 - low); const v = 0.5 * low * Math.exp((-110 * k) / SR); x[2 * k] += v; x[2 * k + 1] += v; }
  let top = 0; for (let k = 0; k < N; k += 1) { const t = k / SR, e = Math.min(1, t / 0.003) * Math.min(1, (LEN - t) / 0.3); x[2 * k] *= e; x[2 * k + 1] *= e; top = Math.max(top, Math.abs(x[2 * k]), Math.abs(x[2 * k + 1])); }
  for (let k = 0; k < 2 * N; k += 1) x[k] *= 0.45 / top;
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", "-", "-sample_fmt", "s32", "-c:a", "flac", `${dir}${id}.flac`], { input: Buffer.from(x.buffer) });
  // as loud as the sound pack states it: the loudest 0.4 s, and 2 more because a note is loudest at its very start (compared with the pack's own tones)
  const m = execFileSync("ffmpeg", ["-v", "error", "-i", `${dir}${id}.flac`, "-af", "ebur128=metadata=1,ametadata=print:key=lavfi.r128.M:file=-", "-f", "null", "-"], { encoding: "utf8" }), loud = Math.max(...[...m.matchAll(/M=(-?[\d.]+)/g)].map((v) => +v[1]));
  return { duration: LEN, sync: 0.002, lufs: Math.round((loud + 2) * 2) / 2 };
}

/** makes sure every id is in dir; returns {id: {duration, sync, lufs}} */
export function sounds(ids, dir) {
  const list = dir + "sounds.json", have = existsSync(list) ? JSON.parse(readFileSync(list)) : {};
  ids.filter((id) => NOTE.test(id) && (!have[id] || !existsSync(`${dir}${id}.flac`))).forEach((id) => { have[id] = note(id, dir); });
  if (ids.some((id) => !have[id] || !existsSync(`${dir}${id}.flac`))) {
    const tmp = mkdtempSync(tmpdir() + "/sfx-");
    try {
      execFileSync("curl", ["-sSfL", "-m", "180", "-o", tmp + "/p.tgz", PACK]);
      if ("sha512-" + createHash("sha512").update(readFileSync(tmp + "/p.tgz")).digest("base64") !== HASH) throw new Error("the sound pack is not the one this film was made with");
      execFileSync("tar", ["-xzf", tmp + "/p.tgz", "-C", tmp, "--no-same-owner"]);
      const all = new Map(JSON.parse(readFileSync(tmp + "/package/sounds.json")).sounds.map((s) => [s.id, s]));
      ids.filter((id) => !NOTE.test(id)).forEach((id) => {
        const s = all.get(id); if (!s || !/^sounds\/[a-z-]+\/[a-z0-9-]+\.flac$/.test(s.file)) throw new Error("no sound " + id);
        copyFileSync(`${tmp}/package/${s.file}`, `${dir}${id}.flac`); have[id] = { duration: s.duration, sync: s.sync.at, lufs: s.level.lufs };
      });
    } finally { rmSync(tmp, { recursive: true, force: true }); }
  }
  const used = Object.fromEntries([...ids].sort().map((id) => [id, have[id]]));
  writeFileSync(list, JSON.stringify(used, null, 1) + "\n");
  return used;
}
