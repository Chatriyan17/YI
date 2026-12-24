// node tools/build.mjs : bundles the 3D film and writes index.html and compositions/captions.html from src/script.js
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { CUES, SFX, HEADROOM, WHO, DURATION, toFilm } from "../src/script.js";
import { sounds } from "./sounds.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
// three.js goes into its own file, with only the parts the film uses, so the film's own code stays small enough to read and lint
const src = readdirSync(root + "src").filter((x) => x.endsWith(".js")).map((x) => readFileSync(root + "src/" + x, "utf8")).join("\n");
const all = await import("three"), used = [...new Set([...src.matchAll(/\bTHREE\.([A-Za-z_][A-Za-z0-9_]*)/g)].map((m) => m[1]))].filter((n) => n in all).sort();
const three = await build({ stdin: { contents: `export { ${used.join(", ")} } from "three"; export { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";`, resolveDir: root }, bundle: true, minify: true, format: "iife", globalName: "lib", legalComments: "none", write: false, logLevel: "warning" });
writeFileSync(root + "assets/vendor/three.min.js", `/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
(function (global, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : factory((global.THREE = {}));
})(this, function (exports) {
${three.outputFiles[0].text}
Object.assign(exports, lib);
});
`);
const fromGlobal = { name: "three-global", setup(b) { b.onResolve({ filter: /^three(\/|$)/ }, () => ({ path: "three", namespace: "global" })); b.onLoad({ filter: /.*/, namespace: "global" }, () => ({ contents: "module.exports = window.THREE;" })); } };
await build({ entryPoints: [root + "src/main.js"], bundle: true, minify: true, loader: { ".json": "json" }, plugins: [fromGlobal], outfile: root + "assets/js/world.js", logLevel: "warning" });

const f = (n) => String(Math.round(n * 1000) / 1000), esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/'/g, "&#8217;");
const G = JSON.parse(readFileSync(root + "src/glyphs.json")).text, em = (s) => [...s].reduce((a, c) => a + G[c].w, 0);
const BOX = 696, PAD = 34; // widest caption that stays clear of the buttons on Shorts and Reels (x 192 to 888)

const groups = CUES.map(([a, b, who, text, fix = {}], n) => {
  const lines = text.split("/").map((l) => l.trim().split(/\s+/)), size = Math.min(56, Math.floor((BOX - 2 * PAD) / Math.max(...lines.map((l) => em(l.join(" ")) * 1.045))));
  if (size < 44) throw new Error(`caption too long: ${text}`);
  // words arrive over the first 72% of the line, by length, unless the table pins them
  const flat = lines.flat(), len = flat.map((w) => w.length + 1.5), tot = len.reduce((x, y) => x + y, 0), at = []; let c = 0;
  flat.forEach((w, i) => { at.push(a + 0.06 + ((b - a) * 0.72 * c) / tot); c += len[i]; });
  let from = 0; // words between two pinned ones keep their order: squeezed in if the second pin comes early
  Object.entries(fix).forEach(([i, t]) => {
    const k = +i, shift = t - at[k];
    if (k > from + 1 && at[k - 1] > t - 0.04) { const t0 = at[from], c0 = at[k]; for (let j = from + 1; j < k; j += 1) at[j] = t0 + ((t - t0) * (at[j] - t0)) / (c0 - t0); }
    for (let j = k; j < at.length; j += 1) at[j] = Math.min(b - 0.25, at[j] + shift);
    from = k;
  });
  let k = 0; const html = lines.map((l) => `<span class="line">${l.map((w) => `<span class="w" id="w${n}-${k++}">${esc(w)}</span>`).join(" ")}</span>`).join("");
  const [name, team] = WHO[who], s = toFilm(a), e = toFilm(b);
  return { html: `      <div class="cue clip" id="c${n}" data-start="${f(s)}" data-duration="${f(e - s)}" data-track-index="1"><div class="card" id="k${n}"><span class="tag ${team}">${name}</span><span class="txt" style="font-size:${size}px">${html}</span></div></div>`,
    js: `      [${n}, ${f(s)}, ${f(e)}, [${at.map((x) => f(toFilm(x))).join(", ")}]],` };
});

mkdirSync(root + "compositions", { recursive: true });
writeFileSync(root + "compositions/captions.html", `<!-- built by tools/build.mjs from src/script.js: edit that, not this -->
<template id="captions-template">
  <div id="captions" data-composition-id="captions" data-start="0" data-duration="${f(DURATION)}" data-width="1080" data-height="1920">
    <style>
      #captions { position: absolute; inset: 0; font-family: "Mona Sans", sans-serif; }
      #captions .cue { position: absolute; left: ${540 - BOX / 2}px; top: 984px; width: ${BOX}px; height: 260px; display: flex; align-items: flex-end; justify-content: center; }
      #captions .card { position: relative; padding: 40px ${PAD}px 26px; border-radius: 34px; background: #0b090b; color: #ffffff; text-align: center; transform-origin: 50% 100%; }
      #captions .tag { position: absolute; left: 50%; top: -26px; transform: translateX(-50%); height: 52px; padding: 0 24px; border-radius: 26px; font-size: 30px; line-height: 52px; font-weight: 750; white-space: nowrap; box-shadow: 0 0 0 7px #0b090b; }
      #captions .new { background: #a98cc7; color: #0b090b; }
      #captions .old { background: #a84f49; color: #ffffff; }
      #captions .ref { background: #ffffff; color: #0b090b; }
      #captions .txt { display: block; font-weight: 800; line-height: 1.16; letter-spacing: -0.005em; }
      #captions .line { display: block; white-space: nowrap; }
      #captions .w { display: inline-block; }
    </style>
${groups.map((g) => g.html).join("\n")}
    <script>
      (function () {
        var tl = gsap.timeline({ paused: true });
        [
${groups.map((g) => g.js).join("\n")}
        ].forEach(function (c) {
          var card = "#captions #k" + c[0];
          tl.fromTo(card, { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)" }, c[1]);
          c[3].forEach(function (t, i) { tl.fromTo("#captions #w" + c[0] + "-" + i, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" }, t); });
          tl.to(card, { opacity: 0, duration: 0.1, ease: "power2.in" }, c[2] - 0.1);
          tl.set(card, { opacity: 0, visibility: "hidden" }, c[2]);
        });
        window.__timelines = window.__timelines || {};
        window.__timelines["captions"] = tl;
      })();
    </script>
  </div>
</template>
`);

// each sound starts early enough for its sync point to land one frame after the picture
const LIB = sounds([...new Set(SFX.map((x) => x[1]))], root + "assets/sfx/"), LAG = 1 / 30;
const lanes = [], audio = SFX.map(([at, id, loud, { len, stop, rate = 1 } = {}], i) => {
  const { duration, sync, lufs } = LIB[id]; let s = toFilm(at) + LAG - sync / rate, skip = 0; if (s < 0) { skip = -s * rate; s = 0; }
  const whole = (duration - skip) / rate, d = Math.min(stop ? toFilm(at) + LAG - s : len || whole, whole, DURATION - s), fade = stop ? 0.02 : d < whole - 0.01 ? Math.min(0.35, d * 0.4) : 0;
  const vol = Math.min(3.98, 10 ** ((loud + HEADROOM - lufs) / 20)); let l = lanes.findIndex((end) => end <= s); if (l < 0) { l = lanes.length; lanes.push(0); } lanes[l] = s + d;
  return `      <audio id="s${i}" src="assets/sfx/${id}.flac" data-start="${f(s)}" data-duration="${f(d)}"${skip ? ` data-media-start="${f(skip)}"` : ""}${rate !== 1 ? ` data-playback-rate="${rate}"` : ""} data-volume="${vol.toFixed(3)}"${fade ? ` data-fade-out="${f(fade)}"` : ""} data-track-index="${10 + l}"></audio>`;
});

writeFileSync(root + "index.html", `<!doctype html>
<!-- built by tools/build.mjs: edit src/ and rebuild -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>AI vs AI, Round 1.1</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Mona Sans"; src: url("assets/fonts/MonaSans-Variable.woff2") format("woff2"); font-weight: 200 900; font-stretch: 75% 125%; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #0b090b; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; }
      .clip { position: absolute; }
      #world { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; display: block; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${f(DURATION)}" data-width="1080" data-height="1920">
      <canvas id="world" class="clip" data-start="0" data-duration="${f(DURATION)}" data-track-index="0" width="1080" height="1920"></canvas>
      <div id="captions-host" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${f(DURATION)}" data-track-index="1" data-track-kind="captions" data-width="1080" data-height="1920"></div>
${audio.join("\n")}
    </div>
    <script src="assets/vendor/three.min.js"></script>
    <script src="assets/js/world.js"></script>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`);
console.log(`built: ${CUES.length} captions, ${SFX.length} sounds on ${lanes.length} lanes`);
