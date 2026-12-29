// node tools/build.mjs : bundles the 3D film and writes index.html, compositions/captions.html and compositions/hud.html
// (headline and progress line) from src/script.js and src/timing.js (which tools/voices.mjs makes from the recordings)
import { build } from "esbuild";
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { SFX, HEADROOM, WHO, DURATION, HEADS, FLAGS, DOORS, CHANNEL, TITLE, PLATFORMS } from "../src/script.js";
import * as SCRIPT from "../src/script.js"; // a round where the light changes exports dusk(T), 0 to 1, and NIGHT, the colour of the dark (see round-1-4)
import { SPOKEN } from "../src/timing.js";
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
const FONT = JSON.parse(readFileSync(root + "src/glyphs.json")), em = (s, set = "head", track = 0) => [...s].reduce((a, c) => { if (!FONT[set].g[c]) throw new Error(`no letter "${c}" in ${set}`); return a + FONT[set].g[c].w + track; }, 0);
// the look, measured on the reference reel and moved up so the buttons of Shorts and Reels lie over nothing that matters
const C = { cream: "#F7E8D5", sand: "#D9C4AB", black: "#0B090B", white: "#FFFFFF", lav: "#A98CC7", brick: "#A84F49", grey: "#8E8580" }, BOX = 696, X0 = 540 - BOX / 2; // x 192 to 888
const doors = DOORS();

// ------------------------------------------------------------------ captions: a black pill, one to three words, the spoken one on a chip
const cards = SPOKEN.filter((l) => l.card).flatMap((l) => { let i = 0; return l.text.split("|").map((t) => { const words = t.trim().split(/\s+/); return { who: l.who, text: words, words: l.words.slice(i, (i += words.length)) }; }); });
cards.forEach((c) => { c.start = Math.max(0, c.words[0][0] - 0.07); });
cards.forEach((c, n) => { c.end = Math.min(c.words[c.words.length - 1][1] + 0.5, cards[n + 1] ? cards[n + 1].start : DURATION); });
const groups = cards.map(({ who, text, words, start, end }, n) => {
  const size = Math.min(62, Math.floor((BOX - 2 * 18 - text.length * 24) / em(text.join("")))); if (size < 46) throw new Error(`caption too long: ${text.join(" ")}`);
  const [name, team] = WHO[who];
  return { html: `      <div class="cue clip" id="c${n}" data-start="${f(start)}" data-duration="${f(end - start)}" data-track-index="1"><div class="cap" id="k${n}"><span class="who ${team}">${name.toUpperCase()}</span><span class="pill" style="font-size:${size}px">${text.map((w, k) => `<span class="w"><i id="i${n}-${k}"></i><b id="b${n}-${k}">${esc(w)}</b></span>`).join("")}</span></div></div>`,
    js: `      [${n}, ${f(start)}, ${f(end)}, [${words.map(([x], k) => f(Math.max(start, k ? x - 0.03 : start))).join(", ")}]],` };
});
mkdirSync(root + "compositions", { recursive: true });
writeFileSync(root + "compositions/captions.html", `<!-- built by tools/build.mjs from src/script.js: edit that, not this -->
<template id="captions-template">
  <div id="captions" data-composition-id="captions" data-start="0" data-duration="${f(DURATION)}" data-width="1080" data-height="1920">
    <style>
      #captions { position: absolute; inset: 0; font-family: "Gantari", sans-serif; font-weight: 900; }
      #captions .cue { position: absolute; left: ${X0}px; top: 1092px; width: ${BOX}px; height: 148px; }
      #captions .cap { position: absolute; left: 0; right: 0; bottom: 2px; height: 102px; display: flex; justify-content: center; }
      #captions .pill { display: flex; align-items: center; height: 102px; padding: 0 18px; border-radius: 34px; background: ${C.black}; color: ${C.grey}; line-height: 1; letter-spacing: -0.012em; white-space: nowrap; }
      #captions .w { position: relative; display: block; padding: 14px 12px; }
      #captions .w i { position: absolute; left: -2px; right: -2px; top: 50%; height: 78px; margin-top: -39px; border-radius: 22px; background: ${C.lav}; opacity: 0; }
      #captions .w b { position: relative; display: block; font-weight: 900; -webkit-text-stroke: 1.6px currentColor; paint-order: stroke fill; }
      #captions .who { position: absolute; left: 50%; top: -38px; transform: translateX(-50%); z-index: 2; height: 50px; padding: 0 21px; border-radius: 25px; border: 3px solid ${C.white}; font: 700 30px/44px "JetBrains Mono", monospace; letter-spacing: 0.05em; white-space: nowrap; }
      #captions .old { background: ${C.black}; color: ${C.white}; }
      #captions .new { background: ${C.lav}; color: ${C.black}; border-color: ${C.black}; }
      #captions .ref { background: ${C.white}; color: ${C.black}; border-color: ${C.black}; }
      #captions .you { background: ${C.brick}; color: ${C.white}; }
    </style>
${groups.map((g) => g.html).join("\n")}
    <script>
      (function () {
        var tl = gsap.timeline({ paused: true });
        [
${groups.map((g) => g.js).join("\n")}
        ].forEach(function (c) {
          var cap = "#captions #k" + c[0], id = "#captions #", n = c[0] + "-";
          tl.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: 0.066, ease: "none" }, c[1]);
          c[3].forEach(function (t, i) {
            tl.fromTo(id + "i" + n + i, { rotation: -4, scale: 0.8 }, { rotation: 0, scale: 1, duration: 0.14, ease: "back.out(2.4)" }, t);
            tl.set(id + "i" + n + i, { opacity: 1 }, t).set(id + "b" + n + i, { color: "${C.black}" }, t);
            if (c[3][i + 1]) tl.set(id + "i" + n + i, { opacity: 0 }, c[3][i + 1]).set(id + "b" + n + i, { color: "${C.white}" }, c[3][i + 1]);
          });
          tl.set(cap, { opacity: 0, visibility: "hidden" }, c[2]);
        });
        window.__timelines = window.__timelines || {};
        window.__timelines["captions"] = tl;
      })();
    </script>
  </div>
</template>
`);

// ------------------------------------------------------------------ headline and progress line
const heads = HEADS(), SMALL = 87, hud = [], move = [];
heads.forEach(([t0, one, two, t2, { steps = [] } = {}], n) => {
  if (!one) return; const end = heads[n + 1] ? heads[n + 1][0] : DURATION, big = Math.min(148, Math.floor(BOX / em(one, "head", -0.022))), small = Math.min(SMALL, big), at2 = Math.max(t2, t0 + 0.3);
  const words = [[at2, two], ...steps], size = Math.min(106, Math.floor((BOX - 64) / Math.max(...words.map(([, w]) => em(w, "head", -0.008))))), h = Math.round(size * 0.668 + 48);
  hud.push(`      <div class="head clip" id="h${n}" data-start="${f(t0)}" data-duration="${f(end - t0)}" data-track-index="0"><div class="in" id="n${n}"><div class="one" id="o${n}" style="font-size:${big}px;top:${(319 - big * 0.36).toFixed(1)}px">${esc(one)}</div>${words.map(([, w], k) => `<div class="two" id="t${n}-${k}"><span style="font-size:${size}px;height:${h}px;line-height:${h}px">${esc(w)}</span></div>`).join("")}</div></div>`);
  move.push(`      [${n}, ${f(t0)}, ${f(end)}, ${(small / big).toFixed(3)}, [${words.map(([t]) => f(Math.max(at2, t))).join(", ")}]],`);
});
const px = (t) => Math.round(X0 + (BOX * t) / DURATION), clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, flags = [], plant = [];
FLAGS().forEach(([word, on, t, { row = 0, open, side = 1, becomes } = {}], n) => {
  const x = px(on), top = row ? 1322 : 1278, cloth = (w, o, id) => `<span class="${o ? "box" : "cloth"}" id="${id}">${esc(w)}</span>`;
  flags.push([row, `      <div class="flag ${side < 0 ? "left" : "right"}" id="f${n}" style="left:${x}px;top:${top}px;height:${1376 - top}px">${cloth(word, open, `fa${n}`)}${becomes ? cloth(becomes[1], 0, `fb${n}`) : ""}</div>`]);
  plant.push(`      [${n}, ${f(t)}, ${becomes ? f(becomes[0]) : 0}],`);
});
// two flags in one row that can be read at the same time may not lie on each other. (The upper row is written first, so the lower flags always hang in front of its poles.)
const seen = FLAGS().flatMap(([word, on, t, { row = 0, open, side = 1, becomes } = {}], n) => [[word, t, becomes ? becomes[0] : DURATION, open], ...(becomes ? [[becomes[1], becomes[0], DURATION, 0]] : [])].map(([w, a, b, box]) => { const x = px(on), l = box ? 26 + 22 * em(w) : 33 + 12.6 * w.length; return { n, w, a, b, row, l: side < 0 ? x + 4 - l : x, r: side < 0 ? x + 4 : x + l }; }));
seen.forEach((p) => seen.forEach((q) => { const from = Math.max(p.a, q.a); if (q.n > p.n && p.row === q.row && Math.min(p.b, q.b) - from > 0.1 && Math.min(p.r, q.r) - Math.max(p.l, q.l) > 2) console.log(`note: from ${from.toFixed(1)} s the flag "${q.w}" lies on "${p.w}": change a row or a side in FLAGS`); }));
// where the light changes, a key every fifteenth of a second: the same mix of the two colours as in the world (in linear light)
const lin = (h) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }), shade = (d) => "#" + lin(C.cream).map((a, i) => { const c = a + (lin(SCRIPT.NIGHT)[i] - a) * d; return Math.round(255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055)).toString(16).padStart(2, "0"); }).join("");
// a sand-coloured edge round the headline's first line, so it stays readable in front of black things: export const EDGE = true in src/script.js (round 4.2; not for a film with dusk)
const EDGE = SCRIPT.EDGE ? `text-shadow: ${Array.from({ length: 16 }, (_, i) => `${(9 * Math.cos((i * Math.PI) / 8)).toFixed(1)}px ${(9 * Math.sin((i * Math.PI) / 8)).toFixed(1)}px 0 ${C.cream}`).join(", ")}; ` : "";
const night = !SCRIPT.dusk ? [] : Array.from({ length: Math.floor(DURATION * 15) }, (_, i) => [i / 15, SCRIPT.dusk(i / 15)]).filter(([, v], i, a) => !i || v !== a[i - 1][1] || (a[i + 1] && v !== a[i + 1][1])).map(([t, v]) => `[${f(t)}, "${shade(v)}"]`);
// when the space gets really dark, headline and progress line turn light: at every moment the ink that reads better on its colour (round 4.4)
const lum = (h) => lin(h).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0.05), dark = (t) => (lum(shade(SCRIPT.dusk(t))) ** 2 < lum(C.cream) * lum(C.black) ? 1 : 0);
const INK = [{ "--ink": C.black, "--paper": C.white, "--space": C.cream, "--rail": C.sand, "--total": SCRIPT.dusk ? "#39312a" : "#6d6259", "--edge": "rgba(247, 232, 213, 0)", "--halo": "rgba(30, 20, 28, 0)" },
  { "--ink": C.cream, "--paper": C.black, "--space": SCRIPT.NIGHT, "--rail": "#7E6C74", "--total": "#CDBFB5", "--edge": "rgba(247, 232, 213, 1)", "--halo": "rgba(30, 20, 28, 0.75)" }];
const inks = !SCRIPT.dusk ? [[0, 0]] : Array.from({ length: Math.floor(DURATION * 30) }, (_, i) => [i / 30, dark(i / 30)]).filter(([, v], i, a) => !i || v !== a[i - 1][1]);
const ticks = Array.from({ length: Math.floor(DURATION / 5) + 1 }, (_, i) => `<i style="left:${px(i * 5) - X0 - 1}px"></i>`).join("");
writeFileSync(root + "compositions/hud.html", `<!-- built by tools/build.mjs from src/script.js: edit that, not this -->
<template id="hud-template">
  <div id="hud" data-composition-id="hud" data-start="0" data-duration="${f(DURATION)}" data-width="1080" data-height="1920">
    <style>
      #hud { position: absolute; inset: 0; font-family: "Gantari", sans-serif; font-weight: 900; color: var(--ink); ${Object.entries(INK[inks[0][1]]).map(([k, v]) => `${k}: ${v};`).join(" ")} }
      #hud .fog { position: absolute; left: 0; right: 0; top: 1096px; bottom: 0; background-color: ${SCRIPT.dusk ? shade(SCRIPT.dusk(0)) : C.cream}; -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0) 0, rgba(0, 0, 0, 0.5) 80px, #000 170px); mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0) 0, rgba(0, 0, 0, 0.5) 80px, #000 170px); }
      #hud .veil { position: absolute; left: 0; top: 0; width: 1080px; height: 620px; opacity: 0; background: linear-gradient(to bottom, ${C.cream} 0, ${C.cream} 480px, rgba(247, 232, 213, 0) 620px); }
      #hud .head, #hud .in { position: absolute; left: 0; top: 0; width: 1080px; height: 560px; }
      #hud .one { ${EDGE || (SCRIPT.dusk ? "text-shadow: 0 0 26px var(--halo), 0 0 8px var(--halo); " : "")}position: absolute; left: 0; width: 1080px; text-align: center; line-height: 0.72; letter-spacing: -0.022em; white-space: nowrap; -webkit-text-stroke: 3.4px var(--ink); paint-order: stroke fill; }
      #hud .two { position: absolute; left: 0; top: 362px; width: 1080px; text-align: center; opacity: 0; }
      #hud .two span { display: inline-block; padding: 0 28px; border-radius: 15px; background: ${C.black}; ${SCRIPT.dusk ? "box-shadow: 0 0 0 4px var(--edge); " : ""}color: ${C.white}; letter-spacing: -0.008em; white-space: nowrap; -webkit-text-stroke: 2.6px ${C.white}; paint-order: stroke fill; }
      #hud .bar { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
      #hud .rail, #hud .fill { position: absolute; left: ${X0}px; top: 1374px; width: ${BOX}px; height: 8px; border-radius: 4px; background: var(--rail); }
      #hud .fill { background: var(--ink); transform-origin: 0 50%; }
      #hud .knob { position: absolute; left: ${X0 - 17}px; top: 1361px; width: 34px; height: 34px; border-radius: 17px; border: 7px solid var(--ink); background: var(--space); }
      #hud .ticks { position: absolute; left: ${X0}px; top: 1392px; } #hud .ticks i { position: absolute; top: 0; width: 3px; height: 9px; background: var(--rail); }
      #hud .time { position: absolute; left: ${X0}px; top: 1412px; font: 700 26px/34px "JetBrains Mono", monospace; } #hud .time span { color: var(--total); }
      #hud .name { position: absolute; right: ${1080 - X0 - BOX}px; top: 1412px; font-size: 30px; line-height: 34px; letter-spacing: -0.01em; }
      #hud .flag { position: absolute; width: 4px; background: var(--ink); transform-origin: 50% 100%; }
      #hud .flag span { position: absolute; top: 0; height: 36px; white-space: nowrap; } #hud .right span { left: 0; } #hud .left span { right: 0; }
      #hud .cloth { padding: 0 22px 0 11px; font: 700 21px/36px "JetBrains Mono", monospace; background: var(--ink); color: var(--paper); clip-path: polygon(0 0, 100% 0, calc(100% - 11px) 50%, 100% 100%, 0 100%); } #hud .left .cloth { padding: 0 11px 0 22px; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 11px 50%); }
      #hud .box { padding: 0 10px; font-size: 22px; line-height: 30px; border: 3px solid var(--ink); border-radius: 4px; background: var(--space); }
    </style>
    <div class="fog" id="fog"></div>${SCRIPT.VEIL ? '<div class="veil" id="veil"></div>' : ""}
${hud.join("\n")}
    <div class="bar" id="bar">
      <div class="rail"></div><div class="fill" id="fill"></div><div class="ticks">${ticks}</div>
${flags.sort((a, b) => a[0] - b[0]).map((v) => v[1]).join("\n")}
      <div class="knob" id="knob"></div>
      <div class="time"><b id="now">0:00</b><span> / ${clock(DURATION)}</span></div><div class="name" id="name">${esc(CHANNEL)}</div>
    </div>
    <script>
      (function () {
        var tl = gsap.timeline({ paused: true }), id = "#hud #", D = ${f(DURATION)};
        // [headline, from, to, small size, when each second line comes]
        [
${move.join("\n")}
        ].forEach(function (h) {
          var one = id + "o" + h[0], two = id + "t" + h[0] + "-";
          if (h[1] > 0) tl.fromTo(id + "n" + h[0], { opacity: 0 }, { opacity: 1, duration: 0.066, ease: "none" }, h[1]);
          tl.fromTo(one, { y: 74, scale: h[1] > 0 ? 0.9 : 1 }, { y: 68, scale: 1, duration: 0.16, ease: "power3.out" }, h[1]);
          tl.to(one, { y: 0, scale: h[3], duration: 0.2, ease: "power4.out" }, h[4][0]);
          h[4].forEach(function (t, k) {
            tl.fromTo(two + k, { y: k ? 16 : 52, opacity: 0 }, { y: 0, opacity: 1, duration: k ? 0.1 : 0.16, ease: "power3.out" }, t);
            if (h[4][k + 1]) tl.set(two + k, { opacity: 0 }, h[4][k + 1]);
          });
          if (h[2] < D) tl.to(id + "n" + h[0], { opacity: 0, duration: 0.066, ease: "none" }, h[2] - 0.066);
        });
        tl.fromTo(id + "fill", { scaleX: 0 }, { scaleX: 1, duration: D, ease: "none" }, 0).fromTo(id + "knob", { x: 0 }, { x: ${BOX}, duration: D, ease: "none" }, 0);
        for (var s = 1; s < D; s += 1) tl.set(id + "now", { textContent: Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2) }, s);
        // [flag, planted at, turns into its answer at]
        [
${plant.join("\n")}
        ].forEach(function (p) {
          tl.fromTo(id + "f" + p[0], { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.26, ease: "back.out(2.2)" }, p[1]);
          if (p[2]) tl.fromTo(id + "fb" + p[0], { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0).set(id + "fa" + p[0], { autoAlpha: 0 }, p[2]).set(id + "fb" + p[0], { autoAlpha: 1 }, p[2]).fromTo(id + "fb" + p[0], { scale: 1.4 }, { scale: 1, duration: 0.24, ease: "back.out(2)" }, p[2]);
        });
${night.length ? `        // the haze goes dark with the room
        [${night.join(", ")}].forEach(function (k, i, a) { if (i) tl.to(id + "fog", { backgroundColor: k[1], duration: k[0] - a[i - 1][0], ease: "none" }, a[i - 1][0]); });
` : ""}${inks.length > 1 ? `        // black ink by day, light ink at night
        var INK = ${JSON.stringify(INK)}; [${inks.slice(1).map(([t, v]) => `[${f(t)}, ${v}]`).join(", ")}].forEach(function (k) { tl.set("#hud", INK[k[1]], k[0]); });
` : ""}${SCRIPT.VEIL ? `        // a veil of sand behind the headline (VEIL in src/script.js)
        [${SCRIPT.VEIL().map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(", ")}].forEach(function (v) { tl.fromTo(id + "veil", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, v[0]).to(id + "veil", { opacity: 0, duration: 0.25, ease: "none" }, v[1] - 0.25); });
` : ""}        // the doors of the intro cover everything
        tl.to([id + "fog", id + "bar"], { opacity: 0, duration: 0.1, ease: "none" }, ${f(doors[0])}).to([id + "fog", id + "bar"], { opacity: 1, duration: 0.2, ease: "none" }, ${f(doors[1])});
        window.__timelines = window.__timelines || {};
        window.__timelines["hud"] = tl;
      })();
    </script>
  </div>
</template>
`);

// each sound starts early enough for its sync point to land one frame after the picture
const LIB = sounds([...new Set(SFX.map((x) => x[1]))], root + "assets/sfx/"), LAG = 1 / 30;
const lanes = [], audio = SFX.map(([at, id, loud, { len, stop, rate = 1, duck } = {}], i) => {
  const { duration, sync, lufs } = LIB[id]; let s = at + LAG - sync / rate, skip = 0; if (s < 0) { skip = -s * rate; s = 0; }
  const whole = (duration - skip) / rate, d = Math.min(stop ? at + LAG - s : len || whole, whole, DURATION - s), fade = stop ? 0.02 : d < whole - 0.01 ? Math.min(0.35, d * 0.4) : 0;
  const vol = Math.min(3.98, 10 ** ((loud + HEADROOM - lufs) / 20)); let l = lanes.findIndex((end) => end <= s); if (l < 0) { l = lanes.length; lanes.push(0); } lanes[l] = s + d;
  return `      <audio id="s${i}" src="assets/sfx/${id}.flac" data-start="${f(s)}" data-duration="${f(d)}"${skip ? ` data-media-start="${f(skip)}"` : ""}${rate !== 1 ? ` data-playback-rate="${rate}"` : ""} data-volume="${vol.toFixed(3)}"${fade ? ` data-fade-out="${f(fade)}"` : ""}${duck !== undefined ? ` data-duck="${duck}"` : ""} data-track-index="${12 + l}"></audio>`;
});
// the voices sit on top; tools/finish.mjs brings the effects down under them
const lines = SPOKEN.filter((l) => existsSync(`${root}assets/voice/lines/${l.id}.flac`)); if (lines.length < SPOKEN.length) console.log(`note: ${SPOKEN.length - lines.length} of ${SPOKEN.length} voice lines have no sound yet (tools/voices.mjs makes them)`);
const voices = lines.map((l, i) => { const skip = Math.max(0, -l.from), s = l.from + skip; return `      <audio id="v${i}" data-voice="${l.who}" src="assets/voice/lines/${l.id}.flac" data-start="${f(s)}" data-duration="${f(Math.min(l.length - skip, DURATION - s))}"${skip ? ` data-media-start="${f(skip)}"` : ""} data-volume="${(10 ** (HEADROOM / 20)).toFixed(3)}" data-track-index="${10 + (i % 2)}"></audio>`; });

writeFileSync(root + "index.html", `<!doctype html>
<!-- built by tools/build.mjs: edit src/ and rebuild. data-platform: ${Object.keys(PLATFORMS).join(" or ")} (only the button at the end differs) -->
<html lang="en" data-platform="youtube">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>${TITLE}</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Gantari"; src: url("assets/fonts/Gantari-Black.woff2") format("woff2"); font-weight: 900; }
      @font-face { font-family: "JetBrains Mono"; src: url("assets/fonts/JetBrainsMono-Bold.woff2") format("woff2"); font-weight: 700; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: ${C.cream}; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; }
      .clip { position: absolute; }
      #world { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; display: block; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${f(DURATION)}" data-width="1080" data-height="1920">
      <canvas id="world" class="clip" data-start="0" data-duration="${f(DURATION)}" data-track-index="0" width="1080" height="1920"></canvas>
      <div id="hud-host" data-composition-id="hud" data-composition-src="compositions/hud.html" data-start="0" data-duration="${f(DURATION)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <div id="captions-host" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${f(DURATION)}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920"></div>
${[...voices, ...audio].join("\n")}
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
console.log(`built: ${f(DURATION)} s, ${cards.length} captions, ${move.length} headlines, ${voices.length} voice lines, ${SFX.length} sounds on ${lanes.length} lanes`);
