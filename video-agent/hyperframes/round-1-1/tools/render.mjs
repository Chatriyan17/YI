// node tools/render.mjs <picture | captions | join | all> [from,to] : renders the film in two layers and lays one over the other
//   picture   the 3D film without captions, in 3-second pieces, three at a time (slow: about 45 frames a minute here)
//   captions  the captions alone, see-through (about a minute; always drawn afresh)
//   join      both together: renders/master.mp4, still silent. tools/finish.mjs adds the sound
// Picture pieces that exist are kept, so a stopped render carries on where it was. After a change, name the film seconds that
// changed ("picture 24,31") and only those pieces are drawn again. A new voice line that moves nothing needs only captions + join.
import { execFileSync, spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { DURATION } from "../src/script.js";

const root = fileURLToPath(new URL("..", import.meta.url)), work = root + "renders/layers/", FPS = 30, STEP = 90, LANES = 3, [what = "all", span] = process.argv.slice(2);
const plug = `${process.env.CLAUDE_PLUGIN_DIR || homedir() + "/.claude/plugins/cache/hyperframes/hyperframes"}/`, HF = plug + readdirSync(plug).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).pop() + "/hyperframes/scripts/plugin-cli.mjs";
const frames = Math.round(DURATION * FPS), pieces = []; for (let a = 0; a < frames; a += STEP) { const b = frames - a < STEP * 1.5 ? frames : a + STEP; pieces.push([a, b]); if (b === frames) break; }
const env = { ...process.env, HYPERFRAMES_NO_TELEMETRY: "1", HYPERFRAMES_RENDER_LOCK: "off", PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS: "600000" }, name = ([a, b]) => `${String(a).padStart(5, "0")}-${String(b).padStart(5, "0")}`;
const count = (f) => +execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f], { encoding: "utf8" }).replace(/\D/g, "");

/** a copy of the project that holds one layer and no sound */
function layer(kind, lane) {
  const dir = `${work}${kind}-project-${lane}/`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir + "assets", { recursive: true });
  for (const x of ["compositions", "hyperframes.json", "meta.json", "assets/fonts", "assets/js", "assets/vendor"]) if (existsSync(root + x)) cpSync(root + x, dir + x, { recursive: true });
  let h = readFileSync(root + "index.html", "utf8").replace(/^\s*<audio .*\n/gm, "");
  h = kind === "picture" ? h.replace(/^\s*<div id="captions-host".*\n/m, "") : h.replace(/^\s*<canvas id="world".*\n/m, "").replace(/^\s*<script src="assets\/(vendor\/three\.min|js\/world)\.js"><\/script>\n/gm, "").replace("overflow: hidden; background: #0b090b;", "overflow: hidden; background: transparent;");
  writeFileSync(dir + "index.html", h); return dir;
}
const render = (dir, [a, b], out, log, more) => new Promise((ok) => {
  const p = spawn("node", [HF, "render", "--start", String(+(a / FPS).toFixed(6)), "--end", String(+(b / FPS).toFixed(6)), "--no-wait", "--protocol-timeout", "600000", "-w", "2", ...more, "-o", out], { cwd: dir, env }); let t = ""; p.stdout.on("data", (d) => { t += d; }); p.stderr.on("data", (d) => { t += d; }); p.on("close", (code) => { writeFileSync(log, t); ok(code); });
});
async function draw(kind, list, ext, more) {
  const dir = work + kind + "/", t0 = Date.now(); mkdirSync(dir, { recursive: true });
  for (const f of readdirSync(dir)) if (!list.some((p) => f.startsWith(name(p)))) rmSync(dir + f, { recursive: true }); // pieces of an older cut
  const [x, y] = (span || "").split(",").map(Number), again = (p) => kind === "captions" || (span && p[0] < y * FPS && p[1] > x * FPS), queue = list.filter((p) => again(p) || !existsSync(dir + name(p) + ext)); let bad = 0, done = 0;
  await Promise.all(Array.from({ length: Math.min(LANES, queue.length) }, async (_, lane) => {
    const proj = layer(kind, lane);
    for (let p = queue.shift(); p; p = queue.shift()) {
      const out = `${proj}out${ext}`, t = Date.now(); let code = 1;
      for (let k = 0; k < 2 && code; k += 1) { rmSync(out, { force: true }); code = await render(proj, p, out, `${work}${kind}-${name(p)}.log`, more); if (!code && count(out) !== p[1] - p[0]) code = 99; }
      if (code) bad += 1; else { rmSync(dir + name(p) + ext, { force: true }); renameSync(out, dir + name(p) + ext); done += p[1] - p[0]; }
      console.log(`${kind} ${(p[0] / FPS).toFixed(1)} to ${(p[1] / FPS).toFixed(1)} s: ${code ? `FAILED (${code})` : "ok"}, ${((Date.now() - t) / 1000).toFixed(0)} s; ${queue.length} waiting`);
    }
    rmSync(proj, { recursive: true, force: true });
  }));
  console.log(`${kind}: ${done} frames in ${((Date.now() - t0) / 60000).toFixed(1)} min${bad ? `, ${bad} pieces FAILED` : ""}`); if (bad) process.exit(1);
}
function join() {
  for (const [kind, ext] of [["picture", ".mp4"], ["captions", ".mov"]]) { const miss = (kind === "picture" ? pieces : wide).filter((p) => !existsSync(`${work}${kind}/${name(p)}${ext}`)); if (miss.length) throw new Error(`${kind}: ${miss.length} pieces are missing`); writeFileSync(`${work}${kind}.txt`, (kind === "picture" ? pieces : wide).map((p) => `file '${work}${kind}/${name(p)}${ext}'`).join("\n")); }
  const src = ["-f", "concat", "-safe", "0", "-i"], bt = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"];
  execFileSync("ffmpeg", ["-v", "error", "-y", ...src, work + "picture.txt", ...src, work + "captions.txt", "-filter_complex", `[0:v]setpts=N/${FPS}/TB[p];[1:v]setpts=N/${FPS}/TB[c];[p][c]overlay=format=yuv420:eof_action=pass,format=yuv420p[v]`, "-map", "[v]", "-r", String(FPS), "-c:v", "libx264", "-preset", "slow", "-crf", "13", "-profile:v", "high", "-level", "4.2", "-g", "60", "-bf", "2", "-x264-params", "aq-mode=3:aq-strength=0.8:open-gop=0", ...bt, "-movflags", "+faststart", root + "renders/master.mp4"], { stdio: "inherit" });
  const n = count(root + "renders/master.mp4"); console.log(`renders/master.mp4: ${n} frames${n === frames ? "" : `, but the film has ${frames}`}`); if (n !== frames) process.exit(1);
}
const third = Math.ceil(frames / LANES / FPS) * FPS, wide = [0, 1, 2].map((i) => [i * third, Math.min(frames, (i + 1) * third)]);
if (what === "captions" || what === "all") await draw("captions", wide, ".mov", ["--format", "mov"]);
if (what === "picture" || what === "all") await draw("picture", pieces, ".mp4", ["--crf", "12"]);
if (what === "join" || what === "all") join();
