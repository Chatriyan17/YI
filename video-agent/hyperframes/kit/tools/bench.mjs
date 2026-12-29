// node tools/bench.mjs <file.js> [out.png]: a quick picture of single things, one for each view. The file (in src/) exports views = [[x, y, z, distance, turn, tilt], …], angles in radians, and make(scene)
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve } from "node:path";
const root = fileURLToPath(new URL("..", import.meta.url)), file = resolve(process.argv[2]), out = resolve(process.argv[3] || root + "renders/look/bench.png"); mkdirSync(root + "renders/look", { recursive: true });
await build({ stdin: { contents: `import * as M from ${JSON.stringify(file)}; import { THREE, Stage, camera, lights, floor, PAL } from "./lib.js";
const s = new THREE.Scene(); s.background = new THREE.Color(PAL.bg); lights(s); s.add(floor(0,0,132,132)); const cam = camera(), up = M.make(s, cam), box = document.getElementById("b"); M.views.forEach((v, i) => { const c = document.createElement("canvas"); box.appendChild(c); const st = new Stage(c, 0.5), [x, y, z, d, yaw, p] = v; if (up) up(i, cam); cam.position.set(x + d*Math.sin(yaw)*Math.cos(p), y + d*Math.sin(p), z + d*Math.cos(yaw)*Math.cos(p)); cam.lookAt(x, y, z); cam.updateMatrixWorld(); if (up) up(i, cam); st.draw(s, cam, () => {}); }); window.ready = 1;`, resolveDir: root + "src" }, bundle: true, loader: { ".json": "json" }, outfile: root + "renders/look/bench.js", logLevel: "warning" });
writeFileSync(root + "renders/look/bench.html", `<body style="margin:0"><div id="b" style="display:flex"></div><script src="bench.js"></script>`);
const { chromium } = createRequire(import.meta.url)(existsSync(root + "node_modules/playwright") ? "playwright" : execFileSync("npm", ["root", "-g"], { encoding: "utf8" }).trim() + "/playwright");
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2160, height: 960 } }); p.on("pageerror", (e) => { console.error(e.stack); process.exit(1); }); await p.goto(pathToFileURL(root + "renders/look/bench.html").href); await p.waitForFunction("window.ready"); await (await p.$("#b")).screenshot({ path: out }); await b.close();
