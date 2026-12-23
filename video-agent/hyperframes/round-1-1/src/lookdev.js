// Contact sheet of every object on white and on black (development only).
import { THREE, PAL, Stage, camera, lightRig, shadowPlane, text3, mat, mesh } from "./lib.js";
import * as O from "./objects.js";
const stage = new Stage(document.getElementById("world"), window.PR || 1);
function sheet(dark) {
  const s = new THREE.Scene(); s.background = new THREE.Color(dark ? PAL.black : PAL.white);
  lightRig(s, stage, dark ? { env: "dark", envI: 1.0, key: 1.6, fill: 0.15 } : {});
  if (!dark) shadowPlane(s, { wall: true, z: -1.4, opacity: 0.22 });
  const put = (o, x, y, sc = 1, ry = 0, rx = 0) => { o.position.set(x, y, 0); o.scale.setScalar(sc); o.rotation.set(rx, ry, 0); s.add(o); return o; };
  put(O.chatgpt(), -2.7, 7.4, 1, 0.35, 0.1); put(O.claude(), 2.6, 7.3, 1, -0.35, 0.1);
  put(O.pin(), -3.4, 1.9, 0.95, 0.3, 0.12); put(O.keyboard(), 0.6, 4.0, 0.9, 0.3, -0.35); put(O.player(), 3.0, 1.6, 0.85, -0.35, 0.05);
  put(O.coin(), -2.9, -1.6, 1, 0.5, 0.1); put(O.trophy(), 0.5, -3.3, 1, 0.3, 0.12); put(O.micButton(), 3.4, -2.0, 0.8, -0.4, 0.1);
  put(O.effortBlock(0), -3.6, -5.6, 0.85, 0.3, 0.15); put(O.effortBlock(1), -1.2, -5.6, 0.85, 0.2, 0.15); put(O.effortBlock(2), 1.2, -5.6, 0.85, -0.2, 0.15); put(O.effortBlock(3), 3.6, -5.6, 0.85, -0.3, 0.15);
  put(O.weighScale(), -1.6, -8.2, 0.62, 0.3, 0.25); put(O.card(0), 2.0, -8.0, 0.7, -0.4, 0.1); put(O.card(2), 4.1, -7.9, 0.7, -0.4, 0.1);
  const v = text3("VS", mat.chrome(), { size: 1.7, depth: 0.7, bevel: 0.09 }); put(v, 0.4, 0.7, 1, -0.25, 0.1);
  const n = text3("2022", mat.gloss(PAL.white), { size: 0.9, depth: 0.4, bevel: 0.05 }); put(n, -2.6, 5.1, 1, 0.3, 0);
  return s;
}
const cam = camera();
window.shot = (dark) => { stage.draw(sheet(dark), cam, () => {}, 0, 1); return 1; };
window.ready = 1;
