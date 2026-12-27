// The coin gives its caption to a star that glows in its own colours. The Telugu signs lift off one after the other, go through the star in one calm stream
// and settle on the other side in letters you can read. ChatGPT, next to it, forgets to finish its turn.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, mat, text3, jumps } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { telugu3 } from "./telugu.js";
import { CUE } from "./script.js";

const X = 145, Z = -82, SIDE = 9, U = 0.6; // ChatGPT stands this far to the right; U lifts the signs, the star and the words off the floor
export function gemini(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, STAR, PUSH, FLOW, LAND, WAS, GPT, HM, LEAN, OUT } = CUE.gem;
  const star = add(O.gemini()), halo = add(glow(5.2)), coin = actor(add, O.coin(), { k: 0.42, sh: 1.6 }), gpt = actor(add, O.chatgpt(), { k: 0.8, sh: 3.8 }), you = add(O.cursor()), air = add(P.specks(60, 4.2, 8, 8)), light = add(P.pool(5.5, "#D9C9E8", 0.32)), light2 = add(P.spot(12, 3.6, { o: 0.3, floor: 0.35 }));
  // Telugu above, in two rows ("design" ends the first one), every sign as set by the text engine
  const from = telugu3(mat.white({ emissive: "#F3EFF2", emissiveIntensity: 0.3 }), { size: 0.56, depth: 0.2, bevel: 0.015 }), S = from.userData.letters, rowsT = [S.slice(0, 7), S.slice(7)]; add(from);
  rowsT.forEach((r, j) => { const a = r[0].userData, b = r.at(-1).userData, mid = (a.x0 - a.w / 2 + b.x0 + b.w / 2) / 2; r.forEach((l) => { l.userData.home = [l.userData.x0 - mid, U + 5.42 - j * 1.02, 0]; }); });
  // English below: the same words
  const to = ["Ee design", "chala bagundi"].map((t) => add(text3(t, mat.white({ emissive: "#F3EFF2", emissiveIntensity: 0.3 }), { size: 0.64, depth: 0.24, bevel: 0.02, track: 0.015 }))), R = to.flatMap((g, j) => g.userData.letters.map((l) => { l.userData.home = [l.userData.x0, U + 0.72 - j * 1.04, 0]; return l; })); to.forEach((g) => g.position.set(X, 0, Z));
  const C = [0, U + 2.62, 0], n = S.length, SPAN = LAND + 0.1 - FLOW - 0.85, tS = (i) => FLOW + (SPAN * i) / (n - 1), tR = (j) => FLOW + 0.5 + (SPAN * j) / (R.length - 1); // a sign takes 0.62 s in, a letter 0.62 s out
  const curve = (p, a, b, c) => [0, 1, 2].map((k) => (1 - p) ** 2 * a[k] + 2 * p * (1 - p) * b[k] + p * p * c[k]);
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[WAS, 0.3], [GPT, 0.5]], quick: [],
    views: [[IN + 0.42, { look: [X - 0.25, U + 2.9, Z], d: 40, yaw: 0.14, pitch: 0.03 }, E.io4], [FLOW, { look: [X - 0.3, U + 2.95, Z], d: 37.5, yaw: 0.05, pitch: 0.03 }, E.sine], [LAND, { look: [X - 0.3, U + 2.75, Z], d: 36.5, yaw: -0.08, pitch: 0.03 }, E.sine], [WAS + 0.1, { look: [X - 0.08, U + 1.6, Z], d: 33, yaw: -0.05, pitch: 0.03 }, E.io2], [GPT - 0.1, { look: [X - 0.08, U + 1.6, Z], d: 32, yaw: -0.02, pitch: 0.03 }, E.sine],
      [GPT + 0.4, { look: [X + SIDE - 1.45, 2.75, Z], d: 32, yaw: 0.05, pitch: 0.04 }, E.io3], [LEAN + 0.2, { look: [X + SIDE - 1.45, 2.75, Z], d: 30.5, yaw: 0.01, pitch: 0.04 }, E.sine], [OUT, { look: [X + SIDE - 1.45, 2.7, Z], d: 28, yaw: -0.05, pitch: 0.04 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), off = -8 * go, gone = seg(T, GPT - 0.15, GPT + 0.25, E.io2);
      // the star: floats, turns a little, breathes when a sign goes through. Its colours stay as they are
      const s = E.back(1.4)(seg(T, STAR - 0.1, STAR + 0.35)), busy = seg(T, FLOW + 0.5, FLOW + 0.8) * (1 - seg(T, LAND, LAND + 0.3)), k = 0.62 * s * (1 + 0.035 * busy * Math.sin(T * 8)), sx = mix(X, X + SIDE - 3.35, gone), sy = mix(U + 2.62, 3.7, gone) + 0.07 * Math.sin(T * 1.9) + off; star.visible = halo.visible = s > 0.01; star.scale.setScalar(Math.max(0.01, k)); star.position.set(sx, sy - 2 * k, Z); star.rotation.set(0, 0.34 * Math.sin(T * 1.25), 0); halo.position.set(sx, sy, Z - 0.8); face(halo, cam); halo.scale.setScalar(s * (1 + 0.1 * busy)); halo.material.uniforms.o.value = 0.55 + 0.3 * busy;
      light.position.x = sx; light.userData.on(s * (1 - go)); air.position.set(sx, 0, Z - 1); air.userData.run(T, s * (1 - go));
      // the signs: up, down in a soft curve, small in the middle of the star
      const push = 0.16 * jolt(T, PUSH, 1, 0.4); from.position.set(X, off, Z); from.visible = T < LAND + 0.3; S.forEach((l, i) => { const h = l.userData.home, a = pop(T, IN + 0.3 + 0.025 * i), u = seg(T, tS(i), tS(i) + 0.8, E.io2), sw = 0.9 * Math.sin(i * 0.9) , q = curve(u, [h[0], h[1], 0], [-1.5 + sw * 0.3, U + 4.6, 1.5], C); const z = a * mix(1, 0.3, u ** 2); l.visible = z > 0.02 && u < 1; l.scale.setScalar(Math.max(0.01, z)); l.position.set(q[0] + push * (1 - u), q[1] + 0.05 * Math.sin(T * 2.4 + i * 0.5) * (1 - u), q[2]); l.rotation.set(0, 0.5 * Math.sin(Math.PI * u), 0.25 * Math.sin(Math.PI * u)); });
      to.forEach((g) => { g.position.y = off - 8 * seg(T, GPT - 0.12, GPT + 0.12, E.in2); g.visible = T < GPT + 0.12; }); R.forEach((l, j) => { const h = l.userData.home, u = seg(T, tR(j) + 0.12, tR(j) + 0.92, E.io2), q = curve(u, C, [1.7, U + 1.7, 1.5], h), z = mix(0.25, 1, Math.min(1, u * 1.25)); l.visible = u > 0.02; l.scale.setScalar(z); l.position.set(q[0], q[1] + 0.03 * Math.sin(T * 2.4 + j * 0.4) * u + jolt(T, WAS + 0.018 * j, 0.22, 0.26), q[2]); l.rotation.set(0, 0.6 * Math.sin(Math.PI * u), 0.2 * Math.sin(Math.PI * u)); });
      // the coin gives it away with one push
      const cx = X - 3.35 + 0.35 * seg(T, FLOW, FLOW + 0.5, E.io2) + 0.45 * jolt(T, PUSH - 0.12, 1, 0.34); coin.at(cx, U + 4.35 + 0.1 * Math.sin(T * 2.6) - 1.45 * seg(T, FLOW, FLOW + 0.5, E.io2) + off, Z + 0.6, 0, 0.42 * pop(T, IN + 0.35)); coin.o.rotation.set(0, 0.35 + 0.2 * Math.sin(T * 2), 0.06 * Math.sin(T * 4)); coin.s.visible = false; coin.u.talk(T, 1); coin.show(T < GPT + 0.3); coin.s.visible = false;
      // you: wait beside the stream, read at the end of the line, and hop when it's done
      const y0 = U + 0.95, q = jumps(T, [[IN, [X + 2.5, U + 1.45, Z + 0.7]], [LAND + 0.42, [X + 2.55, y0, Z + 0.3], 0.5], [WAS + 0.3, [X + 2.55, y0, Z + 0.3], 0.6], [GPT + 0.35, [X + SIDE - 2.6, 0, Z + 2.5], 1.3]], 0.36); you.position.set(q.x, q.y + (T < LAND ? 0.1 * Math.sin(T * 3) : 0) + off, q.z); you.scale.setScalar(Math.max(0.001, 0.62 * pop(T, IN + 0.45, OUT - 0.25))); you.userData.pose(q.s * 0.6, 0.1 * Math.sin(T * 5) - 0.22 * seg(T, LEAN, LEAN + 0.5)); face(you, cam);
      // ChatGPT: a sixth of a turn, as always. This time it stops halfway, and then it leans over to look, very slowly
      const lean = seg(T, LEAN, LEAN + 0.75, E.io2); gpt.show(T > GPT - 0.3); if (gpt.o.visible) { gpt.drop(T, GPT + 0.3, [X + SIDE + 0.1, 0, Z], 7); gpt.o.position.y += off; } gpt.u.talk(T, 1); gpt.u.knot.rotation.z = -Math.PI / 3 * (0.5 * seg(T, HM - 0.05, HM + 0.35, E.out3)) ; gpt.o.rotation.set(0, -0.1 - 0.5 * lean, 0.23 * lean); light2.position.set(X + SIDE, 0, Z); light2.userData.on(seg(T, GPT, GPT + 0.3) * (1 - go));
    },
  };
}
/** a soft light behind the star, pale lavender, brightest in the middle */
function glow(R) {
  return new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { o: { value: 0.6 } }, vertexShader: "varying vec2 q; void main(){ q = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "uniform float o; varying vec2 q; void main(){ float r = length(q), a = pow(max(0.0, 1.0 - r), 2.0); gl_FragColor = vec4(vec3(0.78, 0.66, 0.95) * a * o, 1.0); }" }));
}
