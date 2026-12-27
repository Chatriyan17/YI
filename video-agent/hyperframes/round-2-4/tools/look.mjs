// node tools/look.mjs <what> [--big] [--clean] : quick pictures of the film, with headline, captions and progress line on it
//   3.2 7.9 12          these film seconds
//   10-20/0.5           every half second from 10 to 20 (several ranges and seconds may be mixed)
//   all                 the whole film, one picture a second
//   words               the start of every spoken line, plus a moment later
//   flash               the whole film small, at full frame rate: renders/draft.mp4, and the flash test on it (about two minutes)
// Pictures go to renders/look/, twelve to a sheet; the lines show the safe zone (characters and text belong inside).
//   --big = three to a sheet, --clean = without the lines, --world = without headline and captions, --nobuild = keep the last build
import { build } from "esbuild";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)), args = process.argv.slice(2), has = (f) => args.includes("--" + f), what = args.filter((a) => !a.startsWith("--"));
if (!what.length) throw new Error("say what to look at, for example: node tools/look.mjs 3.2 10-20/0.5");
if (!existsSync(root + "src/timing.js")) execFileSync("node", ["tools/draft-timing.mjs"], { cwd: root, stdio: "inherit" });
if (!has("nobuild")) execFileSync("node", ["tools/build.mjs"], { cwd: root, stdio: "inherit" });
const out = root + "renders/look/"; mkdirSync(out, { recursive: true });
await build({ entryPoints: [root + "src/dev.js"], bundle: true, loader: { ".json": "json" }, outfile: out + "dev.js", logLevel: "warning" });
const { DURATION } = await import(root + "src/script.js"), { SPOKEN } = await import(root + "src/timing.js"), FPS = 30, flash = what[0] === "flash";
const inner = (f) => readFileSync(root + "compositions/" + f, "utf8").replace(/<!--.*?-->\s*/s, "").replace(/<template[^>]*>/, "").replace(/<\/template>\s*$/, "");
const url = (f) => pathToFileURL(root + f).href, zone = has("clean") || flash ? "" : `<svg style="position:absolute;inset:0;z-index:99" width="1080" height="1920" fill="none" stroke="#A84F49" stroke-width="3" stroke-dasharray="14 12"><path d="M120 288H888V840H780V1248H120Z"/></svg>`;
const page = (pr) => `<!doctype html><html data-platform="youtube"><meta charset="utf-8"><style>@font-face{font-family:"Gantari";src:url("${url("assets/fonts/Gantari-Black.woff2")}");font-weight:900}@font-face{font-family:"JetBrains Mono";src:url("${url("assets/fonts/JetBrainsMono-Bold.woff2")}");font-weight:700}*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#F7E8D5}.clip{position:absolute}#world{position:absolute;left:0;top:0;width:1080px;height:1920px}</style>
<body><canvas id="world"></canvas><script src="${url("assets/vendor/gsap.min.js")}"></script>${has("world") ? "" : `<div style="position:absolute;inset:0">${inner("hud.html")}</div><div style="position:absolute;inset:0">${inner("captions.html")}</div>`}${zone}<script>window.PR=${pr};window.PLATFORM="youtube"</script><script src="${url("renders/look/dev.js")}"></script>
<script>const clips=[...document.querySelectorAll(".clip[data-start]")].map(e=>[e,+e.dataset.start,+e.dataset.start+ +e.dataset.duration]);window.go=(t,blur)=>{shot(t,blur);Object.values(window.__timelines||{}).forEach(l=>l.time(t));clips.forEach(([e,a,b])=>{e.style.visibility=t>=a&&t<b?"visible":"hidden"})}</script>`;
const { chromium } = createRequire(import.meta.url)(existsSync(root + "node_modules/playwright") ? "playwright" : execFileSync("npm", ["root", "-g"], { encoding: "utf8" }).trim() + "/playwright");
const open = async (b, pr) => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: pr }); const bad = new Promise((_, no) => p.on("pageerror", (e) => no(new Error("in the film: " + e.stack)))); bad.catch(() => {}); p.bad = bad; const f = `${out}page-${pr}.html`; writeFileSync(f, page(pr)); await p.goto(pathToFileURL(f).href); await Promise.race([p.waitForFunction("window.ready"), bad]); await p.evaluate("document.fonts.ready"); return p; };

if (flash) {
  // flash 5-14 : only these film seconds, quicker while you fix something (renders/part.mp4); the whole film must pass before you deliver
  const [f0, f1] = (what[1] || "0-9999").split("-").map(Number), n0 = Math.round(f0 * FPS), n = Math.round(Math.min(DURATION, f1) * FPS) - n0, file = what[1] ? "renders/part.mp4" : "renders/draft.mp4", LANES = 4, size = Math.ceil(n / LANES), t0 = Date.now(), parts = [];
  await Promise.all(Array.from({ length: LANES }, async (_, k) => {
    const b = await chromium.launch(), p = await open(b, 0.2), f = `${out}part-${k}.mp4`; parts[k] = f;
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-crf", "12", "-pix_fmt", "yuv420p", "-r", String(FPS), f], { stdio: ["pipe", "inherit", "inherit"] }), end = new Promise((ok) => ff.on("close", ok));
    for (let i = k * size; i < Math.min(n, (k + 1) * size); i += 1) { await p.evaluate((t) => go(t), (i + n0) / FPS); const j = await p.screenshot({ type: "jpeg", quality: 92 }); if (!ff.stdin.write(j)) await new Promise((ok) => ff.stdin.once("drain", ok)); }
    ff.stdin.end(); await end; await b.close();
  }));
  writeFileSync(out + "parts.txt", parts.map((f) => `file '${f}'`).join("\n")); execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", out + "parts.txt", "-c", "copy", root + file]);
  console.log(`${file}: ${n} frames in ${((Date.now() - t0) / 60000).toFixed(1)} min`); process.exitCode = spawnSync("python3", ["tools/flash.py", file, String(f0)], { cwd: root, stdio: "inherit" }).status;
} else {
  const times = what.flatMap((w) => { if (w === "all") return Array.from({ length: Math.ceil(DURATION) }, (_, i) => i + 0.5); if (w === "words") return SPOKEN.flatMap((l) => [l.words[0][0] + 0.1, l.words.at(-1)[1] - 0.05]); const m = w.match(/^([\d.]+)-([\d.]+)(?:\/([\d.]+))?$/); if (!m) return [+w]; const [a, b, s] = [+m[1], +m[2], +(m[3] || 0.5)]; return Array.from({ length: Math.floor((b - a) / s + 1.0001) }, (_, i) => a + i * s); }).filter((t) => t >= 0 && t < DURATION);
  const big = has("big"), per = big ? 3 : 12, cols = big ? 3 : 6, w = big ? 540 : 270, b = await chromium.launch(), p = await open(b, big ? 0.5 : 0.4), shots = [];
  for (const t of times) { await Promise.race([p.evaluate((x) => go(x, 1), t), p.bad]); shots.push([t, (await p.screenshot({ type: "jpeg", quality: 90 })).toString("base64")]); }
  const q = await b.newPage(); const files = [];
  for (let i = 0; i < shots.length; i += per) {
    const set = shots.slice(i, i + per), line = (t) => { const l = SPOKEN.find((x) => t >= x.from && t < x.from + x.length); return l ? " " + l.key : ""; };
    await q.setViewportSize({ width: cols * w, height: Math.ceil(set.length / cols) * Math.round((w * 16) / 9 + 22) }); await q.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;background:#fff;font:700 15px/22px monospace">${set.map(([t, s]) => `<div style="width:${w}px"><div style="height:22px;padding-left:6px">${t.toFixed(2)} s${line(t)}</div><img style="display:block;width:${w}px" src="data:image/jpeg;base64,${s}"></div>`).join("")}</body>`);
    const f = `${out}${String(i / per + 1).padStart(2, "0")}.jpg`; await q.screenshot({ path: f, type: "jpeg", quality: 88 }); files.push(f);
  }
  await b.close(); console.log(files.join("\n"));
}
