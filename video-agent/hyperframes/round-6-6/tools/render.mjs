// node tools/render.mjs <picture | overlay | join | all> [from,to] : renders the film in two layers and lays one over the other
//   picture   the 3D film alone, in 3-second pieces, three at a time (the slow part). Only the button at the end differs between
//             the platforms, so the pieces from there on are drawn once for each
//   overlay   headline, captions and progress line, see-through (a minute or two; always drawn afresh)
//   join      both together, once per platform: renders/master-youtube.mp4 and renders/master-instagram.mp4, still silent.
//             tools/finish.mjs adds the sound
// Picture pieces that exist are kept, so a stopped render carries on where it was. After a change, name the film seconds that
// changed ("picture 24,31" = from 24 to 31, "picture 24-31,45,60-62" = several places) and only those pieces are drawn again.
// A new caption or headline needs only overlay + join.
import { execFileSync, spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { CUE, DURATION, PLATFORMS } from "../src/script.js";

const root = fileURLToPath(new URL("..", import.meta.url)), work = root + "renders/layers/", FPS = 30, STEP = 90, LANES = 3, [what = "all", span] = process.argv.slice(2);
// the plugin's own launcher when it is installed, or the same version from npm
const plug = `${process.env.CLAUDE_PLUGIN_DIR || homedir() + "/.claude/plugins/cache/hyperframes/hyperframes"}/`, HF = existsSync(plug) ? ["node", plug + readdirSync(plug).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).pop() + "/hyperframes/scripts/plugin-cli.mjs"] : ["npx", "--yes", "hyperframes@0.10.66"];
const frames = Math.round(DURATION * FPS), pieces = []; for (let a = 0; a < frames; a += STEP) { const b = frames - a < STEP * 1.5 ? frames : a + STEP; pieces.push([a, b]); if (b === frames) break; }
const third = Math.ceil(frames / LANES / FPS) * FPS, wide = [0, 1, 2].map((i) => [i * third, Math.min(frames, (i + 1) * third)]);
const env = { ...process.env, HYPERFRAMES_NO_TELEMETRY: "1", HYPERFRAMES_RENDER_LOCK: "off", PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS: "600000" }, name = ([a, b]) => `${String(a).padStart(5, "0")}-${String(b).padStart(5, "0")}`;
const count = (f) => +execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f], { encoding: "utf8" }).replace(/\D/g, "");
// the first platform's picture is the whole film; the others only have the pieces with the button in them
const [MAIN, ...OTHERS] = Object.keys(PLATFORMS), own = (p) => p[1] / FPS > CUE.button.GO, where = (kind, platform) => work + kind + (kind === "overlay" || platform === MAIN ? "" : "-" + platform) + "/";

/** a copy of the project that holds one layer, for one platform, and no sound */
function layer(kind, platform, lane) {
  const dir = `${work}project-${kind}-${platform}-${lane}/`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir + "assets", { recursive: true });
  for (const x of ["compositions", "hyperframes.json", "meta.json", "assets/fonts", "assets/js", "assets/vendor"]) if (existsSync(root + x)) cpSync(root + x, dir + x, { recursive: true });
  const cut = (h, re, to = "") => { if (!re.test(h)) throw new Error("index.html has changed: nothing matches " + re); return h.replace(re, to); };
  let h = cut(readFileSync(root + "index.html", "utf8").replace(/^\s*<audio .*\n/gm, ""), /data-platform="\w+"(?=>)/, `data-platform="${platform}"`);
  h = kind === "picture" ? cut(cut(h, /^\s*<div id="captions-host".*\n/m), /^\s*<div id="hud-host".*\n/m) : cut(cut(cut(h, /^\s*<canvas id="world".*\n/m), /^\s*<script src="assets\/(vendor\/three\.min|js\/world)\.js"><\/script>\n/gm), /(html, body \{[^}]*background: )#\w+/, "$1transparent");
  writeFileSync(dir + "index.html", h); return dir;
}
const render = (dir, [a, b], out, log, more) => new Promise((ok) => {
  const p = spawn(HF[0], [...HF.slice(1), "render", "--start", String(+(a / FPS).toFixed(6)), "--end", String(+(b / FPS).toFixed(6)), "--no-wait", "--protocol-timeout", "600000", "-w", "2", ...more, "-o", out], { cwd: dir, env }); let t = ""; p.stdout.on("data", (d) => { t += d; }); p.stderr.on("data", (d) => { t += d; }); p.on("close", (code) => { writeFileSync(log, t); ok(code); });
});
async function draw(kind, jobs, ext, more) {
  const t0 = Date.now(), dirs = [...new Set(jobs.map((j) => where(kind, j.platform)))]; let bad = 0, done = 0;
  for (const dir of dirs) { mkdirSync(dir, { recursive: true }); for (const f of readdirSync(dir)) if (!jobs.some((j) => where(kind, j.platform) === dir && f.startsWith(name(j.p)))) rmSync(dir + f, { recursive: true }); } // pieces of an older cut
  const spans = !span ? [] : /^[\d.]+,[\d.]+$/.test(span) ? [span.split(",").map(Number)] : span.split(",").map((s) => { const [x, y = x] = s.split("-").map(Number); return [x, y + 0.001]; }), again = ({ p }) => kind === "overlay" || spans.some(([x, y]) => p[0] < y * FPS && p[1] > x * FPS), queue = jobs.filter((j) => again(j) || !existsSync(where(kind, j.platform) + name(j.p) + ext));
  await Promise.all(Array.from({ length: Math.min(LANES, queue.length) }, async (_, lane) => {
    const made = {};
    for (let j = queue.shift(); j; j = queue.shift()) {
      const { p, platform } = j, proj = (made[platform] ||= layer(kind, platform, lane)), out = `${proj}out${ext}`, to = where(kind, platform) + name(p) + ext, t = Date.now(); let code = 1;
      for (let k = 0; k < 2 && code; k += 1) { rmSync(out, { force: true }); code = await render(proj, p, out, `${work}${kind}-${platform}-${name(p)}.log`, more); if (!code && count(out) !== p[1] - p[0]) code = 99; }
      if (code) bad += 1; else { rmSync(to, { force: true }); renameSync(out, to); done += p[1] - p[0]; }
      console.log(`${kind} ${platform} ${(p[0] / FPS).toFixed(1)} to ${(p[1] / FPS).toFixed(1)} s: ${code ? `FAILED (${code})` : "ok"}, ${((Date.now() - t) / 1000).toFixed(0)} s; ${queue.length} waiting`);
    }
    Object.values(made).forEach((d) => rmSync(d, { recursive: true, force: true }));
  }));
  console.log(`${kind}: ${done} frames in ${((Date.now() - t0) / 60000).toFixed(1)} min${bad ? `, ${bad} pieces FAILED` : ""}`); if (bad) process.exit(1);
}
function join(platform) {
  const out = `renders/master-${platform}.mp4`, lists = { picture: pieces.map((p) => where("picture", own(p) ? platform : MAIN) + name(p) + ".mp4"), overlay: wide.map((p) => where("overlay") + name(p) + ".mov") };
  for (const [kind, files] of Object.entries(lists)) { const miss = files.filter((f) => !existsSync(f)); if (miss.length) throw new Error(`${kind}: ${miss.length} pieces are missing, the first is ${miss[0]}`); writeFileSync(`${work}${kind}-${platform}.txt`, files.map((f) => `file '${f}'`).join("\n")); }
  const src = ["-f", "concat", "-safe", "0", "-i"], bt = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"];
  execFileSync("ffmpeg", ["-v", "error", "-y", ...src, `${work}picture-${platform}.txt`, ...src, `${work}overlay-${platform}.txt`, "-filter_complex", `[0:v]setpts=N/${FPS}/TB[p];[1:v]setpts=N/${FPS}/TB[c];[p][c]overlay=format=yuv420:eof_action=pass,format=yuv420p[v]`, "-map", "[v]", "-r", String(FPS), "-c:v", "libx264", "-preset", "slow", "-crf", "13", "-profile:v", "high", "-level", "4.2", "-g", "60", "-bf", "2", "-x264-params", "aq-mode=3:aq-strength=0.8:open-gop=0", ...bt, "-movflags", "+faststart", root + out], { stdio: "inherit" });
  const n = count(root + out); console.log(`${out}: ${n} frames${n === frames ? "" : `, but the film has ${frames}`}`); if (n !== frames) process.exit(1);
}
if (what === "overlay" || what === "all") await draw("overlay", wide.map((p) => ({ p, platform: MAIN })), ".mov", ["--format", "mov"]);
if (what === "picture" || what === "all") await draw("picture", [...OTHERS.flatMap((platform) => pieces.filter(own).map((p) => ({ p, platform }))), ...pieces.map((p) => ({ p, platform: MAIN }))], ".mp4", ["--crf", "12"]);
if (what === "join" || what === "all") [MAIN, ...OTHERS].forEach(join);
