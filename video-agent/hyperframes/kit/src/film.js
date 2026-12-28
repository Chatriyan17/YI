// One world, one camera, no cuts. Each scene file puts its things somewhere in the world and says where the camera is
// at which moment; the camera travels in between. The running order is in scenes.js. Everything is a function of the film second T.
import { THREE, PAL, W, H, camera, lights, clamp, mix, E, seg, rng, floor } from "./lib.js";
import { SCENES } from "./scenes.js";
import * as SCRIPT from "./script.js";

const lerp3 = (a, b, p) => [mix(a[0], b[0], p), mix(a[1], b[1], p), mix(a[2], b[2], p)];
/** a view: look = what the camera looks at, d = how far away, yaw / pitch / roll in radians */
function place(cam, v) {
  const c = Math.cos(v.pitch); cam.position.set(v.look[0] + v.d * Math.sin(v.yaw) * c, v.look[1] + v.d * Math.sin(v.pitch), v.look[2] + v.d * Math.cos(v.yaw) * c);
  cam.up.set(0, 1, 0); cam.lookAt(...v.look); if (v.roll) cam.rotateZ(v.roll); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
}
/** a few specks of dust hanging in the air, always behind the point the camera looks at (in front of a dark thing they would look like dirt) */
function motes(n = 46, box = [22, 11, 26]) {
  const r = rng(5), im = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 10), new THREE.MeshBasicMaterial({ color: PAL.white, fog: false }), n), o = new THREE.Object3D(), P = Array.from({ length: n }, () => ({ p: [r() * box[0], r() * box[1], r() * box[2]], v: [0.25 * (r() - 0.5), 0.1 + 0.16 * r(), 0.2 * (r() - 0.5)], s: 0.022 + 0.034 * r() ** 2, a: r() * 7 })), wrap = (x, w) => ((x % w) + w) % w;
  im.frustumCulled = false; im.userData.run = (T, at, cam) => { const f = o.position.set(0, 0, -1).applyQuaternion(cam.quaternion), look = [at[0] + f.x * 14, 0, at[2] + f.z * 14]; P.forEach((m, i) => { const q = [0, 1, 2].map((k) => { const lo = k === 1 ? 0.15 : look[k] - box[k] / 2; return lo + wrap(m.p[k] + m.v[k] * T - lo, box[k]); }), e = Math.min(1, 3 * Math.min(...[0, 1, 2].map((k) => { const lo = k === 1 ? 0.15 : look[k] - box[k] / 2, u = (q[k] - lo) / box[k]; return Math.min(u, 1 - u) * 3; }))); o.position.set(q[0] + 0.12 * Math.sin(T * 0.9 + m.a), q[1], q[2]); o.quaternion.copy(cam.quaternion); o.scale.setScalar(m.s * e); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; };
  return im;
}
export function makeFilm(stage, { platform = "youtube", only } = {}) {
  const scene = new THREE.Scene(), cam = camera(), probe = camera(); scene.background = new THREE.Color(PAL.bg); scene.fog = new THREE.Fog(PAL.bg, 48, 120); const sun = lights(scene); scene.add(cam); const dust = motes(), ground = floor(0, 0, 132, 132); scene.add(dust, ground); // the lines on the floor come along, six units at a time
  // the light goes down, 0 = day, 1 = the colour NIGHT. It follows dusk(T) of script.js by itself; a scene that wants its own evening calls scene.userData.dusk(q) in its update. DIM = how much of each light goes away
  const { dusk = () => 0, NIGHT = "#A892B0", DIM = [0.62, 0.4, 0.42] } = { ...SCRIPT }, DAY = new THREE.Color(PAL.bg), EVE = new THREE.Color(NIGHT), LINE = new THREE.Color(PAL.line), LEVE = EVE.clone().multiplyScalar(0.8), FULL = [sun.k, sun.b, sun.h].map((l) => l.intensity);
  scene.userData.dusk = (q) => { scene.background.copy(DAY).lerp(EVE, q); scene.fog.color.copy(scene.background); ground.material.color.copy(LINE).lerp(LEVE, q); [sun.k, sun.b, sun.h].forEach((l, i) => { l.intensity = FULL[i] * (1 - DIM[i] * q); }); }; scene.userData.grid = ground;
  const all = SCENES.map((f) => f(scene, { platform, cam })), keys = all.flatMap((s) => s.views.map(([t, v, ease], i) => ({ t, v: { roll: 0, yaw: 0, pitch: 0.12, ...v }, ease: ease || E.io3, first: i === 0 && s.jump }))), shake = all.flatMap((s) => s.shakes || []), quick = all.flatMap((s) => s.quick || []);
  function view(T) {
    let i = keys.length - 1; while (i > 0 && keys[i].t > T) i -= 1; const a = keys[i], b = keys[i + 1]; let v = a.v;
    if (b && !b.first) { const p = seg(T, a.t, b.t, b.ease); v = { look: lerp3(a.v.look, b.v.look, p), d: mix(a.v.d, b.v.d, p), yaw: mix(a.v.yaw, b.v.yaw, p), pitch: mix(a.v.pitch, b.v.pitch, p), roll: mix(a.v.roll, b.v.roll, p) }; }
    // never quite still, like the reel: a slow sway, and a thud after each big landing
    const o = { ...v, look: [...v.look], yaw: v.yaw + 0.022 * Math.sin(T * 0.83), pitch: v.pitch + 0.012 * Math.sin(T * 1.13 + 1) };
    shake.forEach(([t, amp]) => { const x = (T - t) / 0.42; if (x > 0 && x < 1) { const k = (1 - x) ** 2 * amp * v.d * 0.012; o.look[0] += 0.5 * k * Math.sin(3 * Math.PI * x); o.look[1] += k * Math.cos(3 * Math.PI * x); } });
    return o;
  }
  /** how far things move on screen while the shutter is open, in px: decides how many passes the blur gets */
  const P = [[0, 0, 0], [3, 0, 0], [0, 3, 0], [0, 0, 4]], q = new THREE.Vector3();
  function travel(T, s) { const l = view(T).look, xy = [T - s / 2, T + s / 2].map((t) => { place(probe, view(t)); probe.updateProjectionMatrix(); return P.map((o) => { q.set(l[0] + o[0], l[1] + o[1], l[2] + o[2]).project(probe); return [q.x * W * 0.5, q.y * H * 0.5]; }); }); return Math.max(...P.map((_, i) => Math.hypot(xy[1][i][0] - xy[0][i][0], xy[1][i][1] - xy[0][i][1]))); }
  const SH = 1 / 50;
  return { view, travel: (T) => travel(T, SH),
    draw(T, force) {
      const px = travel(T, SH); let n = clamp(Math.ceil(px / 9), 1, 14); quick.forEach(([a, b, k]) => { if (T >= a && T < b) n = Math.max(n, k); }); if (force) n = force;
      stage.draw(scene, cam, (d) => { const t = T + d + 1e-6; const v = view(t); place(cam, v); cam.updateProjectionMatrix(); dust.userData.run(t, v.look, cam); ground.position.set(Math.round(v.look[0] / 6) * 6, 0, Math.round(v.look[2] / 6) * 6); scene.userData.dusk(dusk(t)); ground.visible = true; all.forEach((s) => { s.root.visible = t >= s.from && t < s.to; if (s.root.visible) s.update(t, cam); }); }, n, SH); return n;
    },
  };
}
