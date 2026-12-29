// The robot on its scooter, the golden ring round its belly, and you, hanging on at the back. One rider for the whole film: in the jam, down the lane, at the
// wedding, and all the way back. Where it is follows from one number, journey(T), so the undo is the same drive with the time turned round.
import { THREE, PAL, E, seg, mix, kf, blob, jolt, put, burst, shock, face } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { TURN, road, way, WED } from "./places.js";
import { rolled } from "./a-bridge.js";
import { CUE } from "./script.js";

const { hook: H, intro: I, cow: K, system: S, ride: R, ten: X, lesson: M, vow: W, again: G, hat: Z } = CUE;
const PARTY = X.RING; // at the second visit the party goes on from here
/** the wedding's own time. Normal at first; from the vow on it picks up where we left; and after the click it runs backwards, faster and faster, until the robot is back in the jam */
export const SPEED = { from: W.BACK, to: W.END };
export function party(T) {
  if (T < W.IN - 0.6) return T; const then = (t) => PARTY + (t - (W.IN - 0.6)); if (T < W.BACK) return then(T);
  const mid = W.BACK + 0.5; return T < mid ? mix(then(W.BACK), R.STOP, seg(T, W.BACK, mid, (p) => p * p * (1.6 - 0.6 * p))) : mix(R.STOP, R.GO, seg(T, mid, W.END)); // the party in a rush, then the drive at a speed you can follow
}
export const LEANING = PARTY + 0.6 + (W.LEAN - W.IN), DOWN = PARTY + 0.6 + (W.CLICK - W.IN), RINGUP = PARTY + 0.6 + (W.RING - W.IN); // moments of the vow in the party's own time
export const drive = (w) => seg(w, R.GO, R.STOP, (p) => { const q = p < 0.18 ? 0.09 * (p / 0.18) ** 2 * 1.0 : 0.09 + 0.91 * (1 - Math.max(0, 1 - (p - 0.18) / 0.82) ** 1.7); return q; });
export function rider(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), sc = add(P.scooter()), bot = add(O.robot()), ring = add(P.washer()), ssh = add(blob(4.2, 1.9, 0.42)), you = add(O.cursor()), hit = add(shock(PAL.white)), dust = add(burst(18, 9, { size: 0.16, speed: 6, up: 3, colors: [PAL.white, PAL.lav] }));
  ring.userData.gold(1); ring.rotation.order = "YXZ";
  return { root, from: -1, to: Z.IN + 0.5, views: [], shakes: [[R.STOP, 0.4], [W.END, 0.4]],
    update(now) {
      const a = now < I.SLAM + 0.3, b = now > K.IN - 0.5 && now < K.OUT + 0.55, c = now > S.DIVE - 0.12 && now < M.IN + 0.5, d = now > W.IN - 0.35; root.visible = a || b || c || d; if (!root.visible) return;
      const T = a ? Math.min(now, H.STOP + 0.03) : now, w = c || d ? party(now) : -1, p = w < 0 ? 0 : drive(w), back = now > W.BACK && now < W.END, q = way(p), go = p > 0 && p < 1, sink = 16 * seg(now, Z.IN + 0.02, Z.IN + 0.45, E.in3), jam = p <= 0;
      const [jx, , jz] = road(rolled(now, 0), 0), x = jam ? jx : q.x, z = jam ? jz : q.z, yaw = jam ? TURN : q.yaw, bob = jam ? 0.012 * Math.sin(T * 31) : go ? 0.05 * Math.sin(p * 90) : 0.01 * Math.sin(T * 6), y = bob - sink + (go ? 0.5 * Math.sin(Math.PI * seg(p, 0, 0.1)) + 0.9 * Math.sin(Math.PI * seg(p, 0.72, 0.86)) : 0); // it hops off the kerb, and once more through the arch
      const lean = go ? -0.1 * Math.sin(p * 21) : 0; sc.position.set(x, y, z); sc.rotation.set(0, yaw, go ? 0.1 * Math.sin(Math.PI * seg(p, 0, 0.1)) + 0.08 * Math.sin(Math.PI * seg(p, 0.72, 0.86)) : 0); sc.userData.front.rotation.y = jam ? 0.06 * Math.sin(T * 3) : lean * 2;
      // the robot: it looks at you in the jam, and down the road when it drives
      const cheer = jolt(T, H.ROLL + 0.45, 0.35, 0.3) + jolt(T, H.ROLL + 0.75, 0.25, 0.28), five = T > G.ARMS ? 1 : 0, u = bot.userData, at5 = jam && now > W.END ? 0.4 * Math.exp(-6 * (now - W.END)) * Math.abs(Math.sin(12 * (now - W.END))) : 0;
      put(bot, x, y + P.DECK + cheer + at5 + jolt(T, G.ARMS, 0.3), z, 0.85, -0.12 * (jam && now > W.END ? Math.exp(-7 * (now - W.END)) * Math.cos(20 * (now - W.END)) : 0)); const turnTo = jam ? (now > W.END - 0.1 ? -0.55 : 0.3) : mix(yaw + Math.PI / 2, 0.35, seg(p, 0.86, 1, E.io2)); bot.rotation.set(go && !back ? 0.12 : back ? -0.16 : 0, turnTo, 0.03 * Math.sin(T * 4) + lean);
      const v = u.talk(T, 1), idle = 2.35 + 0.2 * Math.sin(T * 9), A = a ? kf(T, [0, 1.2], [CUE.hook.MAPS - 2.35, 1.2], [CUE.hook.MAPS - 2.2, 2.75, E.back(1.6)], [CUE.hook.MAPS - 0.1, 2.75], [CUE.hook.MAPS + 0.1, 1.0, E.io2], [H.ROLL + 0.2, 1.0], [H.ROLL + 0.4, 2.8, E.back(1.6)], [H.KNOCK - 0.3, 2.8], [H.KNOCK, 1.1, E.io2]) : back || go ? 2.7 : five ? 2.75 : p >= 1 ? kf(w, [R.STOP, 2.7], [X.CLOCK, 2.7], [X.CLOCK + 0.3, 1.0, E.io2]) : now > W.END ? 1.4 : 1.2, wave = 0.2 * Math.sin((back ? w : T) * 15) * (A > 2 ? 1 : 0.25);
      u.arms(A + wave + 0.1 * v, A - wave + 0.1 * v); u.look(a ? kf(T, [H.MAPS, 0], [H.MAPS + 0.2, 0.75, E.out3], [H.ROLL, 0.75], [H.ROLL + 0.2, 0, E.io2], [H.KNOCK, 0], [H.KNOCK + 0.2, 0.7, E.io2]) : 0.1 * Math.sin(T * 1.7), v * 0.12 * Math.sin(T * 10)); u.wind(back ? w : T, go ? 3 : 0.5);
      // the ring: round its belly, until it flies over to the two keys (ten.js puts it there)
      const S0 = 0.8, off = c || d ? seg(w, LEANING - 0.35, LEANING + 0.25) : 0, bx = x, by = y + cheer + at5 + jolt(T, G.ARMS, 0.3) + P.DECK + 0.85 * 1.32 + 0.05 * Math.sin(T * 9), up = [WED[0] + 0.05, 2.35, WED[2] + 0.2], dn = seg(w, RINGUP, DOWN, E.in2), hang = up[1] + 0.12 * Math.sin(w * 2.6) - (up[1] - 0.3) * dn;
      const e = E.io2(off); ring.position.set(mix(bx, up[0], e), mix(by, hang, e) + (off < 1 ? 1.1 * Math.sin(Math.PI * off) : 0), mix(z, up[2], e)); ring.scale.setScalar(mix(S0, 1.26, e) * (1 + 0.05 * v)); ring.rotation.set(mix(0.17 + 0.07 * Math.sin(T * 9), 0.06 * (1 - dn) + 0.03, e), mix(jam ? TURN : yaw, w * 0.6, e), 0); if (off >= 1) ring.rotation.z = 0.08 * Math.sin(w * 3) * (1 - dn);
      ssh.position.set(x, jam ? 0.02 : 0.014, z + 0.1); ssh.rotation.z = yaw; ssh.visible = sink < 0.2; ssh.userData.lift(Math.max(0, y));
      // you hang on at the back and fly like a flag
      you.visible = go && !(c && w < R.GO); if (you.visible) { const f = Math.sin(p * 60), bx2 = Math.cos(yaw), bz2 = -Math.sin(yaw); put(you, x - bx2 * 1.5 + 1.35, y + 1.75 + 0.16 * f, z - bz2 * 1.5, 0.62); face(you, cam); you.userData.pose(0.1, back ? 0.7 + 0.12 * f : -0.75 + 0.12 * f); }
      hit.position.set(WED[0] - 2.6, 0.03, WED[2] + 0.8); hit.userData.run(w < 0 ? -9 : w, R.STOP, { from: 0.8, to: 4 }); dust.userData.run(w < 0 ? -9 : w, R.STOP, [WED[0] - 2.6, 0.2, WED[2] + 1]);
    } };
}
