// Where everything stands. The whole film is one world, so that the undo can really drive back: the wedding is right in front of the bridge, 48 units nearer to you.
import { THREE, clamp, mix, seg, E } from "./lib.js";

export const J0 = [0, 0, -82], TURN = 0.5; // the robot's place in the jam. The road runs away to the back right, like in the last picture of round 7.3
/** from the road's own measures (x along it, z across) to the world */
export const road = (x, z, y = 0) => [J0[0] + x * Math.cos(TURN) + z * Math.sin(TURN), y, J0[2] - x * Math.sin(TURN) + z * Math.cos(TURN)];
export const COW = [36, -1.6]; // the front of the jam, on the road
export const DOOR = [-34, 0, -82], CITY = [-34, 0, -116], TITLES = [-54, 0, -82];
export const WED = [0, 0, -34], BOARD = [34, 0, -34], LESSON = [17, 0, -34], HAT = [-24, 0, -84], BUTTON = -2;
/** the robot's way out of the jam and down the lane: [x, z] */
const WAY = new THREE.CatmullRomCurve3([[0, -82], [0.15, -76], [0.2, -70], [-0.35, -61], [0.35, -52], [0, -44], [0, -38], [-1.2, -34.6], [-2.95, -33.2]].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal"); WAY.arcLengthDivisions = 400;
/** p = 0 in the jam, 1 at the wedding: { x, z, yaw } with yaw = where the scooter points. It turns round on the spot first */
export function way(p) { const q = WAY.getPointAt(clamp(p)), t = WAY.getTangentAt(clamp(p)), a = Math.atan2(-t.z, t.x), k = seg(p, 0, 0.09, E.io2); return { x: q.x, z: q.z, yaw: mix(TURN, a, k) }; }
