// node tools/deliver.mjs <name> : from the finished script and scenes to the two files you hand over, with every last check
//   renders the picture and the text (pieces that exist are kept), joins them, mixes the sound, then tests both finished files:
//   renders/<name>-youtube.mp4 and renders/<name>-instagram.mp4
// About five minutes for a one-minute film. Run it in the background: it stops when the shell that started it exits.
//   --changed 24,31          draw the film from second 24 to 31 again first (after a change in a scene; a caption or a headline needs no flag)
//   --changed 24-31,45,60-62 the same for several places. If you forget one, the last test (pictures) finds it and says what to type
//   --fresh           draw everything again (after a change in the timing or the length)
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)), a = process.argv.slice(2), name = a.find((x) => !x.startsWith("--") && !/^[\d.,-]+$/.test(x)), span = a.includes("--changed") && a[a.indexOf("--changed") + 1];
if (!name) throw new Error("say what the film is called, for example: node tools/deliver.mjs seven-commands");
const run = (c, ...x) => { const r = spawnSync(c, x, { cwd: root, stdio: "inherit" }); if (r.status) { console.log(`STOPPED: ${c} ${x.join(" ")} failed`); process.exit(1); } }, t0 = Date.now(), min = () => ((Date.now() - t0) / 60000).toFixed(1);
run("node", "tools/build.mjs"); if (a.includes("--fresh") && existsSync(root + "renders/layers")) rmSync(root + "renders/layers", { recursive: true });
run("node", "tools/render.mjs", "overlay"); if (span) run("node", "tools/render.mjs", "picture", span); run("node", "tools/render.mjs", "picture"); run("node", "tools/render.mjs", "join");
const { DURATION, PLATFORMS } = await import("../src/script.js"), rows = []; let bad = 0;
for (const p of Object.keys(PLATFORMS)) {
  const out = `renders/${name}-${p}.mp4`; run("node", "tools/finish.mjs", `renders/master-${p}.mp4`, out);
  const flash = spawnSync("python3", ["tools/flash.py", out], { cwd: root, encoding: "utf8" }), same = spawnSync("node", ["tools/look.mjs", "same", out, "--nobuild"], { cwd: root, encoding: "utf8" }), info = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-count_packets", "-show_entries", "stream=codec_type,width,height,nb_read_packets,duration:format=size", "-of", "json", root + out], { encoding: "utf8" }));
  const v = info.streams.find((s) => s.codec_type === "video"), s = info.streams.find((x) => x.codec_type === "audio"), want = Math.round(DURATION * 30), e = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", root + out, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"], { encoding: "utf8" }).stderr, sum = e.slice(e.lastIndexOf("Summary:")), loud = +sum.match(/I:\s+(-?[\d.]+)/)[1], peak = +sum.match(/Peak:\s+(-?[\d.]+)/)[1];
  const tests = { size: v.width === 1080 && v.height === 1920, frames: +v.nb_read_packets === want, sound: s && Math.abs(+s.duration - DURATION) < 0.1, loudness: loud > -16 && loud < -13, peak: peak <= -1, flashing: flash.status === 0, pictures: same.status === 0 };
  bad += Object.values(tests).filter((x) => !x).length; rows.push(`${out}: ${(+info.format.size / 1e6).toFixed(0)} MB, ${v.nb_read_packets} of ${want} frames, ${DURATION.toFixed(1)} s, ${loud} LUFS, peak ${peak} dB\n  ${Object.entries(tests).map(([k, x]) => `${k} ${x ? "ok" : "FAILED"}`).join(" · ")}\n  ${(flash.stdout.trim() + "\n" + same.stdout.trim()).split("\n").join("\n  ")}${same.status ? "\n  " + same.stderr.slice(0, 400) : ""}`);
}
console.log(`\n${rows.join("\n")}\n${bad ? `${bad} TESTS FAILED` : "ALL TESTS PASSED"}, ${min()} min`); process.exit(bad ? 1 : 0);
