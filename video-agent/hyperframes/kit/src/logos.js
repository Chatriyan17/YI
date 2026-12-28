// The brands play themselves: their real logos as solid objects, in their own colours. The creator asked for them on 24 Dec 2026.
// Nothing is redrawn: the outlines below are the companies' own files, and a logo always comes to rest the way its owner draws it.
//   ChatGPT      the app icon: the OpenAI mark, black on a white tile. Mark: OpenaiLogoRegular in OpenAI's package @openai/apps-sdk-ui 0.2.2
//   Claude       the logo by itself, without a tile: claude.ai/favicon.svg, 24 Dec 2026
//   Google Maps  the pin of March 2026 with the blended colours. Google gives no outline of it, so shape and colours are measured on the
//                app's icon (map_launcher 7.0.0, Oct 2026) to a thousandth of its size
//   WhatsApp     the symbol in the logo on whatsapp.com itself, 25 Dec 2026, in the green #25D366 of the same page
//   YouTube      the icon in youtube.com's own header, 24 Dec 2026
//   Gamma        the icon in Gamma's own package @gammatech/n8n-nodes-gamma 0.7.0 (9 Dec 2026): the white G floating over its shadow
//   PowerPoint   Microsoft's icon since October 2025, with its own gradients, from the icon set thesvg-color 1.2.41 (22 Dec 2026)
//   Swiggy       the orange mark, from the icon set thesvg-color 1.2.41 (22 Dec 2026), the same outline as in simple-icons 16.42.0
//   Gemini       Google's spark of 2025 with its soft, blurred colours, as it stands on gemini.google.com, from the icon set thesvg-color 1.2.41
//   Google Photos the pinwheel from Google's own logo server (fonts.gstatic.com/s/i/productlogos/photos/v16, 28 Dec 2026), in its four plain colours.
//                The app's icon has had soft gradients on the same shape since November 2025; Google hasn't put that file there yet
// The logos belong to their owners. They stand here for the products they name, and they only say true things.
import { THREE, E, seg, mix, clamp, mat, mesh, group, extrude, roundRect, sheet } from "./lib.js";
import { loud } from "./voice.js";

const KNOT = "M9.20509 8.76514V6.50548C9.20509 6.31517 9.27649 6.17237 9.44293 6.07733L13.9861 3.46091C14.6046 3.10416 15.342 2.93772 16.103 2.93772C18.9573 2.93772 20.7651 5.14986 20.7651 7.50457C20.7651 7.67101 20.7651 7.86132 20.7412 8.05164L16.0316 5.29243C15.7462 5.12599 15.4607 5.12599 15.1753 5.29243L9.20509 8.76514ZM19.8136 17.566V12.1665C19.8136 11.8334 19.6708 11.5955 19.3854 11.4291L13.4152 7.95637L15.3656 6.83836C15.5321 6.74332 15.6749 6.74332 15.8413 6.83836L20.3845 9.45477C21.6928 10.216 22.5728 11.8334 22.5728 13.4032C22.5728 15.2108 21.5025 16.8759 19.8136 17.5657V17.566ZM7.80173 12.8088L5.8513 11.6671C5.68486 11.5721 5.61346 11.4293 5.61346 11.239V6.00616C5.61346 3.46114 7.56389 1.53436 10.2042 1.53436C11.2033 1.53436 12.1307 1.86746 12.9159 2.46205L8.2301 5.17374C7.94475 5.34018 7.80196 5.57801 7.80196 5.91112V12.809L7.80173 12.8088ZM12 15.2349L9.20509 13.6651V10.3352L12 8.76537L14.7947 10.3352V13.6651L12 15.2349ZM13.7958 22.4659C12.7967 22.4659 11.8693 22.1328 11.0841 21.5382L15.7699 18.8265C16.0553 18.6601 16.198 18.4223 16.198 18.0892V11.1912L18.1723 12.3329C18.3388 12.4279 18.4102 12.5707 18.4102 12.7611V17.9939C18.4102 20.5389 16.4359 22.4657 13.7958 22.4657V22.4659ZM8.15848 17.1617L3.61528 14.5453C2.30696 13.784 1.42701 12.1667 1.42701 10.5969C1.42701 8.76537 2.52115 7.12417 4.20987 6.43431V11.8575C4.20987 12.1906 4.35266 12.4284 4.63802 12.5948L10.5846 16.0437L8.63415 17.1617C8.46771 17.2567 8.32492 17.2567 8.15848 17.1617ZM7.897 21.0626C5.20919 21.0626 3.23488 19.0407 3.23488 16.5432C3.23488 16.3529 3.25875 16.1626 3.2824 15.9723L7.96817 18.684C8.25352 18.8504 8.53911 18.8504 8.82447 18.684L14.7947 15.2351V17.4948C14.7947 17.6851 14.7233 17.8279 14.5568 17.9229L10.0136 20.5394C9.39518 20.8961 8.6578 21.0626 7.89677 21.0626H7.897ZM13.7958 23.8929C16.6739 23.8929 19.0762 21.8475 19.6235 19.1358C22.2874 18.4459 24 15.9484 24 13.4034C24 11.7383 23.2865 10.121 22.002 8.95546C22.121 8.45591 22.1924 7.95637 22.1924 7.45705C22.1924 4.05573 19.4331 1.51048 16.2458 1.51048C15.6037 1.51048 14.9852 1.60553 14.3668 1.81971C13.2963 0.773101 11.8215 0.107117 10.2042 0.107117C7.32606 0.107117 4.92383 2.15259 4.37653 4.86428C1.7126 5.55414 0 8.05164 0 10.5967C0 12.2617 0.713506 13.8791 1.99795 15.0446C1.87904 15.5441 1.80764 16.0437 1.80764 16.543C1.80764 19.9443 4.56685 22.4896 7.75421 22.4896C8.39632 22.4896 9.01478 22.3945 9.63324 22.1803C10.7035 23.2269 12.1783 23.8929 13.7958 23.8929Z";
const SPARK = "M52.4285 162.873L98.7844 136.879L99.5485 134.602L98.7844 133.334H96.4921L88.7237 132.862L62.2346 132.153L39.3113 131.207L17.0249 130.026L11.4214 128.844L6.2 121.873L6.7094 118.447L11.4214 115.257L18.171 115.847L33.0711 116.911L55.485 118.447L71.6586 119.392L95.728 121.873H99.5485L100.058 120.337L98.7844 119.392L97.7656 118.447L74.5877 102.732L49.4995 86.1905L36.3823 76.62L29.3779 71.7757L25.8121 67.2858L24.2839 57.3608L30.6515 50.2716L39.3113 50.8623L41.4763 51.4531L50.2636 58.1879L68.9842 72.7209L93.4357 90.6804L97.0015 93.6343L98.4374 92.6652L98.6571 91.9801L97.0015 89.2625L83.757 65.2772L69.621 40.8192L63.2534 30.6579L61.5978 24.632C60.9565 22.1032 60.579 20.0111 60.579 17.4246L67.8381 7.49965L71.9133 6.19995L81.7193 7.49965L85.7946 11.0443L91.9074 24.9865L101.714 46.8451L116.996 76.62L121.453 85.4816L123.873 93.6343L124.764 96.1155H126.292V94.6976L127.566 77.9197L129.858 57.3608L132.15 30.8942L132.915 23.4505L136.608 14.4708L143.994 9.62643L149.725 12.344L154.437 19.0788L153.8 23.4505L150.998 41.6463L145.522 70.1215L141.957 89.2625H143.994L146.414 86.7813L156.093 74.0206L172.266 53.698L179.398 45.6635L187.803 36.802L193.152 32.5484H203.34L210.726 43.6549L207.415 55.1159L196.972 68.3492L188.312 79.5739L175.896 96.2095L168.191 109.585L168.882 110.689L170.738 110.53L198.755 104.504L213.91 101.787L231.994 98.7149L240.144 102.496L241.036 106.395L237.852 114.311L218.495 119.037L195.826 123.645L162.07 131.592L161.696 131.893L162.137 132.547L177.36 133.925L183.855 134.279H199.774L229.447 136.524L237.215 141.605L241.8 147.867L241.036 152.711L229.065 158.737L213.019 154.956L175.45 145.977L162.587 142.787H160.805V143.85L171.502 154.366L191.242 172.089L215.82 195.011L217.094 200.682L213.91 205.172L210.599 204.699L188.949 188.394L180.544 181.069L161.696 165.118H160.422V166.772L164.752 173.152L187.803 207.771L188.949 218.405L187.294 221.832L181.308 223.959L174.813 222.777L161.187 203.754L147.305 182.486L136.098 163.345L134.745 164.2L128.075 235.42L125.019 239.082L117.887 241.8L111.902 237.31L108.718 229.984L111.902 215.452L115.722 196.547L118.779 181.541L121.58 162.873L123.291 156.636L123.14 156.219L121.773 156.449L107.699 175.752L86.304 204.699L69.3663 222.777L65.291 224.431L58.2867 220.768L58.9235 214.27L62.8713 208.48L86.304 178.705L100.44 160.155L109.551 149.507L109.462 147.967L108.959 147.924L46.6977 188.512L35.6182 189.93L30.7788 185.44L31.4156 178.115L33.7079 175.752L52.4285 162.873Z";
const SCREEN = "M14.4848 20C14.4848 20 23.5695 20 25.8229 19.4C27.0917 19.06 28.0459 18.08 28.3808 16.87C29 14.65 29 9.98 29 9.98C29 9.98 29 5.34 28.3808 3.14C28.0459 1.9 27.0917 0.94 25.8229 0.61C23.5695 0 14.4848 0 14.4848 0C14.4848 0 5.42037 0 3.17711 0.61C1.9286 0.94 0.954148 1.9 0.59888 3.14C0 5.34 0 9.98 0 9.98C0 9.98 0 14.65 0.59888 16.87C0.954148 18.08 1.9286 19.06 3.17711 19.4C5.42037 20 14.4848 20 14.4848 20Z";
const CLAY = "#D97757", RED = "#FF0033";

/** the closed loops of an SVG path (absolute M L H V C Z), k units long per SVG unit, centred on (cx, cy), y upwards */
function loops(d, k, cx, cy) {
  const out = [], X = (v) => (v - cx) * k, Y = (v) => (cy - v) * k; let p, x = 0, y = 0;
  for (const [, c, a] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)) {
    const n = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (c === "M") { out.push((p = new THREE.Path())); [x, y] = n; p.moveTo(X(x), Y(y)); }
    else if (c === "H") { [x] = n; p.lineTo(X(x), Y(y)); } else if (c === "V") { [y] = n; p.lineTo(X(x), Y(y)); }
    else if (c === "L") for (let i = 0; i < n.length; i += 2) { x = n[i]; y = n[i + 1]; p.lineTo(X(x), Y(y)); }
    else if (c === "C") for (let i = 0; i < n.length; i += 6) { p.bezierCurveTo(X(n[i]), Y(n[i + 1]), X(n[i + 2]), Y(n[i + 3]), X((x = n[i + 4])), Y((y = n[i + 5]))); }
    else p.closePath();
  }
  return out;
}
/** the largest loop, with all the others cut out of it. Holes run the other way round than the outline, or their soft edge would grow inwards */
function solid(ls, n = 12) {
  const { area } = THREE.ShapeUtils, [out, ...holes] = ls.map((l) => (Array.isArray(l) ? l : l.getPoints(n)).filter((p, i, a) => p.distanceTo(a[(i + 1) % a.length]) > 1e-5)).filter((l) => l.length > 2).sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
  const run = (pts, k) => (area(pts) * k > 0 ? pts : [...pts].reverse()), s = new THREE.Shape(run(out, 1)); s.holes = holes.map((h) => new THREE.Path(run(h, -1))); return s;
}
const cached = (make) => { let g; return () => (g ||= make()); };
/** for a logo that stands with its back to the main light, behind the wall: 1.43 times the colour, so it comes out as given there too */
export const relit = (g, k = 1.43) => { g.traverse((m) => { if (m.isMesh) m.material.color.multiplyScalar(k); }); return g; };

// ------------------------------------------------------------------ New AI
const TILE = 3.5, tileGeo = cached(() => { const s = new THREE.Shape(), a = TILE / 2, n = 5; for (let i = 0; i < 120; i += 1) { const t = (i / 120) * Math.PI * 2, r = a / (Math.abs(Math.cos(t)) ** n + Math.abs(Math.sin(t)) ** n) ** (1 / n); if (i) s.lineTo(r * Math.cos(t), r * Math.sin(t)); else s.moveTo(r, 0); } s.closePath(); return extrude(s, { depth: 1.0, bevel: 0.2, seg: 8, crease: 1.3 }); });
const knotGeo = cached(() => extrude(solid(loops(KNOT, (TILE * 0.67) / 24, 12, 12)), { depth: 0.2, bevel: 0.02, seg: 2, crease: 0.6 }));
/** ChatGPT, origin at the bottom. The mark looks the same after a sixth of a turn, so it can click round while it talks and still be itself */
export function chatgpt() {
  const knot = mesh(knotGeo(), mat.brand("#000000", { roughness: 0.9 }), { x: 0, y: 0, z: 0.54 }), b = group(mesh(tileGeo(), mat.brand("#FFFFFF")), knot), g = group(b); b.position.y = TILE / 2;
  g.userData = { body: b, knot,
    /** a sixth of a turn at each of these moments */
    turn(T, beats, dur = 0.34) { knot.rotation.z = (-Math.PI / 3) * beats.reduce((v, t) => v + seg(T, t, t + dur, E.back(1.8)), 0); },
    talk(T, k = 1) { const v = loud("gpt", T); b.scale.set(1 + 0.035 * v * k, 1 + 0.085 * v * k, 1); b.position.y = (TILE / 2) * b.scale.y; knot.scale.setScalar(1 + 0.07 * v * k); return v; } };
  return g;
}
const STAR = 4.0, starGeo = cached(() => extrude(solid(loops(SPARK, STAR / 235.6, 124, 124), 6), { depth: 0.6, bevel: 0.04, seg: 3, crease: 0.5 }));
/** Claude, origin at the tip of its lowest ray. The rays can shoot out one after the other, and they quiver with the voice */
export function claude() {
  const geo = starGeo().clone(), p = geo.attributes.position, P = Float32Array.from(p.array), n = p.count, ray = new Float32Array(n * 2), b = group(mesh(geo, mat.brand(CLAY))), g = group(b); b.position.y = STAR / 2;
  for (let i = 0; i < n; i += 1) { const x = P[i * 3], y = P[i * 3 + 1]; ray[i * 2] = seg(Math.hypot(x, y) / (STAR / 2), 0.2, 0.9, E.sine); ray[i * 2 + 1] = (Math.atan2(x, y) / (Math.PI * 2) + 1) % 1; }
  g.userData = { body: b,
    /** call it for every picture. in: the rays shoot out clockwise from here on, only as it arrives (folded in, nobody knows it). flares: they stretch for a moment */
    spark(T, { in: t0 = -9, flares = [] } = {}) {
      const v = loud("claude", T); for (let i = 0; i < n; i += 1) { const w = ray[i * 2], a = ray[i * 2 + 1], out = t0 < 0 ? 1 : seg(T, t0 + 0.2 * a, t0 + 0.2 * a + 0.28, E.back(2.4)), hit = flares.reduce((q, t) => { const x = T - t - 0.16 * a; return q + (x > 0 ? Math.exp(-6 * x) * Math.sin(14 * x) : 0); }, 0), k = 1 + w * (mix(-0.62, 0, out) + 0.3 * hit + v * (0.05 + 0.1 * Math.sin(a * 37.7 + T * 26)) + 0.012 * Math.sin(a * 25.1 + T * 5)); p.array[i * 3] = P[i * 3] * k; p.array[i * 3 + 1] = P[i * 3 + 1] * k; } p.needsUpdate = true;
    },
    talk(T, k = 1) { const v = loud("claude", T); b.scale.set(1 + 0.03 * v * k, 1 + 0.07 * v * k, 1); b.position.y = (STAR / 2) * b.scale.y; return v; } };
  return g;
}

// ------------------------------------------------------------------ Old AI
const HEAD = 1.42, TIP = 1.5432, pinGeo = cached(() => {
  // head, down the right side to the round tip, and the same mirrored. As plain points, so nothing doubles up where the curves meet
  const R = HEAD, half = [], add = (x, y) => half.push([x * R, y * R]), th = 0.4131, ph = 0.4202, [p0, p1, p2, p3] = [[0.9159, -0.4014], [0.7544, -0.7698], [0.2914, -1.0641], [0.1089, -1.4726]];
  for (let i = 0; i <= 44; i += 1) { const t = Math.PI / 2 - (i / 44) * (Math.PI / 2 + th); add(Math.cos(t), Math.sin(t)); }
  for (let i = 1; i <= 24; i += 1) { const t = i / 24, u = 1 - t; add(...[0, 1].map((k) => u ** 3 * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t ** 3 * p3[k])); }
  for (let i = 1; i <= 8; i += 1) { const t = ph + (i / 8) * (Math.PI / 2 - ph); add(0.1193 * Math.cos(t), -1.4239 - 0.1193 * Math.sin(t)); }
  const v = (x, y) => new THREE.Vector2(x, y), rim = [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [-x, y])].map((p) => v(...p)), hole = Array.from({ length: 80 }, (_, i) => v(0.531 * R * Math.cos((i / 40) * Math.PI), 0.531 * R * Math.sin((i / 40) * Math.PI)));
  const g = extrude(solid([rim, hole]), { depth: 0.95, bevel: 0.15, seg: 6, crease: 0.9 }), p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i += 1) { uv[i * 2] = (p.getX(i) / R + 1) / 2; uv[i * 2 + 1] = (p.getY(i) / R + TIP) / (1 + TIP); } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g;
});
// the colours sweep around the hole: every 15 degrees, anticlockwise from the right, near the hole and near the rim
const NEAR = "08AE9D 0BA4BE 189BD8 2891EE 3488FB 4483FE 6180FC 8C77ED B76DCE D461A3 E85672 F65B4B FA7830 F99F1F E9C31D BBCF2F 74CB4A 37C25C 17BD60 0EBB64 0DBA66 0DBA66 0DBA6B 0AB67D", RIM = "0BB778 06ADA2 0FA3C8 2399E4 2F8DF7 3787FD 5281FD 8C77EE D065B4 F54E65 FB4443 FC453C FE632F FE9D18 F4C913 DCD71E 94D33F 47C860 1FBF62 0FBB61 0CB967 0CB96A 0EBB61 0DBB63";
const sweep = cached(() => {
  const [near, rim] = [NEAR, RIM].map((t) => t.split(" ").map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)))), w = 128, h = Math.round((w * (1 + TIP)) / 2), c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"), im = x.createImageData(w, h);
  for (let j = 0; j < h; j += 1) for (let i = 0; i < w; i += 1) { const u = ((i + 0.5) / w) * 2 - 1, v = 1 - ((j + 0.5) / h) * (1 + TIP), a = ((Math.atan2(v, u) / (Math.PI * 2) + 1) % 1) * 24, k = Math.floor(a) % 24, f = a - Math.floor(a), r = clamp((Math.hypot(u, v) - 0.594) / 0.353, -0.2, 1.2), o = (j * w + i) * 4; for (let q = 0; q < 3; q += 1) im.data[o + q] = mix(mix(near[k][q], near[(k + 1) % 24][q], f), mix(rim[k][q], rim[(k + 1) % 24][q], f), r); im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
});
/** Google Maps, origin at the tip */
export function pin() {
  const b = group(mesh(pinGeo(), mat.brand("#FFFFFF", { map: sweep() }), { x: 0, y: TIP * HEAD, z: 0 })), g = group(b);
  g.userData = { body: b, talk(T, k = 1) { const v = loud("maps", T); b.scale.set(1 + 0.035 * v * k, 1 + 0.09 * v * k, 1); return v; } };
  return g;
}
const WIDE = 4.3, k0 = WIDE / 28.97, TALL = 20 * k0, screenGeo = cached(() => extrude(solid(loops(SCREEN, k0, 14.4848, 10)), { depth: 1.0, bevel: 0.24, seg: 8, crease: 1.3 }));
const playGeo = cached(() => extrude(solid(loops("M19 10L11.5 5.75V14.25L19 10Z", k0, 14, 10)), { depth: 0.22, bevel: 0.02, seg: 2, crease: 0.4 }));
/** YouTube, origin at the bottom edge */
export function youtube() {
  const play = mesh(playGeo(), mat.brand("#FFFFFF"), { x: (14 - 14.4848) * k0, y: 0, z: 0.52 }), b = group(mesh(screenGeo(), mat.brand(RED)), play), g = group(b); b.position.y = TALL / 2;
  g.userData = { body: b, play,
    /** the triangle is pressed at t (after talk), or beats along while it works: beat(0 to 1) */
    press(T, t) { const x = T - t; play.scale.setScalar(play.scale.x + (x > 0 ? 0.45 * Math.exp(-6 * x) * Math.cos(16 * x) : 0)); }, beat(v) { play.scale.setScalar(1 + 0.22 * v); },
    talk(T, k = 1) { const v = loud("yt", T); play.scale.setScalar(1 + 0.24 * v * k); b.scale.set(1 + 0.025 * v * k, 1 + 0.075 * v * k, 1); b.position.y = (TALL / 2) * b.scale.y; return v; } };
  return g;
}

// WhatsApp: a ring with a tail, and the handset in it. Two solid pieces, nothing filled in between
const CALL = "M173 0C77.45 0 0 77.45 0 173 0 204.43 8.38 233.91 23.04 259.31L0 346 89.87 324.75C114.54 338.29 142.87 346 173 346 268.55 346 346 268.55 346 173 346 77.45 268.55 0 173 0ZM173 315.01C144.09 315.01 117.19 306.37 94.76 291.53L41.66 305.05 56.55 254.3C40.44 231.27 30.99 203.24 30.99 173 30.99 94.57 94.57 30.99 173 30.99 251.43 30.99 315.01 94.57 315.01 173 315.01 251.43 251.43 315.01 173 315.01ZM213.54 195.84L255.4 215.57C257.32 216.48 258.55 218.42 258.38 220.54 257.93 226.05 255.72 237.09 245.82 246.98 217.89 274.91 167.73 243.31 165.69 242.09 153.35 235.46 141.63 226.6 130.52 215.48 119.41 204.37 110.54 192.64 103.91 180.31 102.69 178.27 71.09 128.12 99.02 100.18 108.92 90.28 119.95 88.08 125.46 87.62 127.58 87.45 129.53 88.68 130.43 90.6L150.16 132.46C151.09 134.44 150.68 136.79 149.14 138.34L134.43 153.05C131.25 156.23 130.31 161.18 132.51 165.11 137.88 174.74 145.1 184.01 153.46 192.54 161.99 200.9 171.26 208.12 180.89 213.49 184.82 215.68 189.77 214.75 192.95 211.57L207.66 196.86C209.21 195.31 211.56 194.9 213.54 195.84Z", GREEN = "#25D366", WA = 3.9;
const callGeo = cached(() => { const { area } = THREE.ShapeUtils, ls = loops(CALL, WA / 346, 173, 173).sort((a, b) => Math.abs(area(b.getPoints(12))) - Math.abs(area(a.getPoints(12)))); return [solid(ls.slice(0, 2), 32), solid(ls.slice(2), 20)].map((s) => extrude(s, { depth: 0.75, bevel: 0.05, seg: 3, crease: 0.6 })); });
/** WhatsApp, origin at the bottom edge */
export function whatsapp() {
  const m = mat.brand(GREEN), b = group(...callGeo().map((q) => mesh(q, m))), g = group(b); b.position.y = WA / 2;
  g.userData = { body: b, talk(T, k = 1) { const v = loud("wa", T); b.scale.set(1 + 0.03 * v * k, 1 + 0.08 * v * k, 1); b.position.y = (WA / 2) * b.scale.y; return v; } };
  return g;
}

// ------------------------------------------------------------------ since post three
/** gives a flat-faced solid the picture of a logo: the part of it that lies x0..x0+w, y0..y0+h (units, y upwards) is stretched over the solid's front */
function wrap(g, x0, y0, w, h) { const p = g.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i += 1) { uv[i * 2] = clamp((p.getX(i) - x0) / w, 0.004, 0.996); uv[i * 2 + 1] = clamp((p.getY(i) - y0) / h, 0.004, 0.996); } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g; }
const speaks = (b, tall, who) => (T, k = 1) => { const v = loud(who, T); b.scale.set(1 + 0.03 * v * k, 1 + 0.08 * v * k, 1); b.position.y = (tall / 2) * b.scale.y; return v; };

// Gamma: a square with its blue gradient and the oval shadow on it, and the white G as a solid in front of it
const GEE = "M142.3 96.6C128.6 107.6 118.3 121.4 111.8 137.6C105.3 153.8 103.3 170.8 106.1 188.3C108.9 205.7 115.9 221.4 127.2 234.8C138.4 248.2 152.4 258.1 168.9 264.4C185.4 270.7 202.9 272.3 221 269.5L294.2 257.9L275.5 139.9L190.5 153.3L197 194.3L237 188L242.3 221.3L215.4 225.6C205.8 227.1 196.6 226.1 187.8 222.6C179 219.1 171.5 213.6 165.6 206.3C159.6 199 155.8 190.4 154.3 180.9C152.8 171.3 153.8 162 157.2 153.2C160.6 144.4 166 136.9 173.3 130.8C180.6 124.8 189.1 120.9 198.6 119.4L270.4 108L263.5 64.2L190.3 75.8C172.2 78.7 156 85.7 142.3 96.7L142.3 96.7C142.3 96.7 142.3 96.7 142.3 96.7L142.3 96.7Z", OVAL = "M267.5 312.8C262.9 309.1 257.2 307.1 251.6 305.5C238 301.7 223.9 300.3 209.9 300.2L209.9 300.2C209.9 300.2 209.9 300.2 209.9 300.2C195.8 300.2 181.7 301.7 168.2 305.5C162.6 307.1 156.9 309.1 152.3 312.8C143.9 320.3 154.3 326.8 161.1 329.2C176.7 334.9 193.4 336.8 209.9 336.9L209.9 336.9C226.4 336.9 243.2 334.9 258.7 329.2C265.5 326.8 275.9 320.3 267.5 312.8Z", GAM = 3.5, gk = GAM / 400;
const gamGeo = cached(() => { const a = GAM / 2, s = new THREE.Shape(); s.moveTo(-a, -a); s.lineTo(a, -a); s.lineTo(a, a); s.lineTo(-a, a); s.closePath(); return [wrap(extrude(s, { depth: 1.0, bevel: 0.09, seg: 5, crease: 1.3 }), -a, -a, GAM, GAM), extrude(solid(loops(GEE, gk, 200, 200), 24), { depth: 0.26, bevel: 0.03, seg: 3, crease: 0.6 })]; });
const gamFace = cached(() => sheet(4, 4, (x) => { const g = x.createLinearGradient(0, 4, 0, 0); [[0, "#112446"], [0.5, "#1b2c63"], [0.6, "#2e4192"], [1, "#558ed9"]].forEach(([o, c]) => g.addColorStop(1 - o, c)); x.fillStyle = g; x.fillRect(0, 0, 4, 4); x.scale(0.01, 0.01); x.fillStyle = "#002253"; x.fill(new Path2D(OVAL)); }, 160));
/** Gamma, origin at the bottom edge. float(T): its G hovers over its shadow, as it does in the logo */
export function gamma() {
  const [t, q] = gamGeo(), G = mesh(q, mat.brand("#FAF9F5"), { x: 0, y: 0, z: 0.56 }), b = group(mesh(t, mat.brand("#FFFFFF", { map: gamFace() })), G), g = group(b); b.position.y = GAM / 2;
  const talk = speaks(b, GAM, "gamma"); g.userData = { body: b, G, talk(T, k = 1) { const v = talk(T, k); G.position.z = 0.56 + 0.22 * v * k; return v; }, float(T) { G.position.y = 0.035 * Math.sin(T * 2.6); } };
  return g;
}

// PowerPoint: the round slice with Microsoft's own gradients, and the plate with the P standing in front of it
const PP = 581.25, pk = 4.0 / PP, PX = 60 + PP / 2, PY = 360, PPT = [["M641.2 360c0-155.332-125.907-281.25-281.223-281.25S78.75 204.668 78.75 360s125.91 281.25 281.227 281.25S641.199 515.332 641.199 360Z", 0, 1, 2], ["M360.016 78.75c155.312.004 281.218 125.922 281.218 281.25c0 51.672-13.96 100.07-38.273 141.68l4.57-10.121c27.832-61.797-17.406-131.727-85.183-131.676l-111.93.086c-27.824.023-50.402-22.535-50.402-50.36V197.477c-.004-67.805-70.012-112.993-131.793-85.067l-8.996 4.074c41.406-23.992 89.492-37.734 140.789-37.734m0 0", 3, 4, 5, 6, 7]], PLATE = ["M108.75 345h142.5c26.926 0 48.75 21.824 48.75 48.75v142.5c0 26.926-21.824 48.75-48.75 48.75h-142.5C81.824 585 60 563.176 60 536.25v-142.5C60 366.824 81.824 345 108.75 345m0 0", 8, 9], PEE = "M168.293 488.906L168.293 533.57L137.418 533.57L137.418 396.426L185.118 396.426C202.195 396.426 215.195 400.156 224.118 407.617C233.105 415.075 237.598 426.136 237.598 440.801C237.598 455.913 232.563 467.709 222.492 476.188C212.487 484.667 199.04 488.907 182.152 488.906ZM168.293 420.145L168.293 465.188L181.199 465.188C188.844 465.188 194.742 463.184 198.883 459.164C203.023 455.148 205.098 449.379 205.098 441.855C205.098 434.906 203.055 429.551 198.977 425.785C194.962 422.024 189.195 420.144 181.676 420.145Z";
// every fill as in the file: [kind, the matrix of its gradientTransform, stops as offset, colour, opacity]
const FILLS = [
  ["l", [15.0, 0.0, 0.0, 15.0, 0, 0], [[0.058, "rgba(255,127,72,1)"], [1.0, "rgba(229,73,91,1)"]], [22.096, 4.056, -0.876, 26.033]],
  ["r", [-399.2887, 399.2887, -672.0565, -672.0565, 471.1415, 241.9608], [[0.152, "rgba(170,29,45,1)"], [0.381, "rgba(209,43,24,0.439)"], [0.602, "rgba(255,60,0,0)"]]],
  ["r", [484.0129, -228.6162, 414.1714, 876.8597, -19.4113, 588.6135], [[0.407, "rgba(255,102,251,0.502)"], [1.0, "rgba(234,61,1,0)"]]],
  ["l", [15.0, 0.0, 0.0, 15.0, 0, 0], [[0.311, "rgba(255,110,48,1)"], [0.635, "rgba(255,160,92,1)"]], [27.549, 28.172, 47.729, 13.216]],
  ["r", [355.8575, 74.5694, -71.0903, 339.2546, 312.7583, 393.6346], [[0.786, "rgba(255,160,92,0)"], [0.905, "rgba(255,206,132,1)"]]],
  ["r", [307.2104, -201.0175, 192.2354, 293.7888, 369.7992, 355.7819], [[0.295, "rgba(255,153,233,0.8)"], [0.728, "rgba(255,153,233,0)"]]],
  ["r", [257.1431, -294.3951, 268.8645, 234.8431, 328.5669, 398.7177], [[0.0, "rgba(253,110,249,1)"], [0.637, "rgba(255,153,68,1)"], [0.852, "rgba(252,196,121,1)"]]],
  ["r", [-29.0462, 196.8193, -444.8147, -65.6449, 302.9852, 115.9211], [[0.144, "rgba(255,141,19,1)"], [0.537, "rgba(255,127,41,0)"]]],
  ["r", [239.9998, 239.9998, -239.9998, 239.9998, 59.9708, 344.9996], [[0.0, "rgba(248,25,62,1)"], [0.939, "rgba(146,6,22,1)"]]],
  ["r", [0.0, 168.0, -191.25, 0.0, 179.97, 489.0], [[0.576, "rgba(255,176,85,0)"], [0.974, "rgba(255,242,190,0.302)"]]],
];
function layers(x, [d, ...ids]) { const p = new Path2D(d); ids.forEach((i) => { const [kind, m, stops, l] = FILLS[i]; x.save(); x.clip(p); x.transform(...m); const g = kind === "r" ? x.createRadialGradient(0, 0, 0, 0, 0, 1) : x.createLinearGradient(...l); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; const R = kind === "r" ? 40 : 2000; x.fillRect(-R, -R, 2 * R, 2 * R); x.restore(); }); }
const pptFace = cached(() => [[(x) => { x.translate(-78.75, -78.75); PPT.forEach((l) => layers(x, l)); }, 562.5], [(x) => { x.translate(-60, -345); layers(x, PLATE); }, 240]].map(([draw, w]) => sheet(4, 4, (x) => { x.scale(4 / w, 4 / w); draw(x); }, 190)));
const pptGeo = cached(() => { const R = 281.25 * pk, disc = new THREE.Shape(); disc.absarc(0, 0, R, 0, Math.PI * 2); const a = 120 * pk; return [wrap(extrude(disc, { depth: 0.8, bevel: 0.14, seg: 6, curve: 72, crease: 1.3 }), -R, -R, 2 * R, 2 * R), wrap(extrude(roundRect(2 * a, 2 * a, 48.75 * pk), { depth: 0.5, bevel: 0.08, seg: 5, curve: 14, crease: 1.3 }), -a, -a, 2 * a, 2 * a), extrude(solid(loops(PEE, pk, 180, 465), 16), { depth: 0.12, bevel: 0.015, seg: 2, crease: 0.5 })]; });
/** PowerPoint, origin at the bottom edge */
export function powerpoint() {
  const [d, p, l] = pptGeo(), [fd, fp] = pptFace(), tall = 562.5 * pk, X = (v) => (v - PX) * pk, Y = (v) => (PY - v) * pk;
  const plate = group(mesh(p, mat.brand("#FFFFFF", { map: fp })), mesh(l, mat.brand("#FFFFFF"), { x: 0, y: 0, z: 0.29 })); plate.position.set(X(180), Y(465), 0.62);
  const b = group(mesh(d, mat.brand("#FFFFFF", { map: fd }), { x: X(360), y: 0, z: 0 }), plate), g = group(b); b.position.y = tall / 2; const talk = speaks(b, tall, "ppt");
  g.userData = { body: b, plate, talk(T, k = 1) { const v = talk(T, k); plate.position.z = 0.62 + 0.18 * v * k; return v; } };
  return g;
}

// Swiggy: the mark by itself, one piece. Its smallest curve is 0.055 wide: a larger bevel folds over and closes the lower notch
const SWIG = "M12.034 24C11.658 23.589 9.959 21.416 8.084 18.487C7.537 17.571 7.183 16.857 7.251 16.673C7.429 16.193 10.606 15.93 11.584 16.365C11.882 16.497 11.874 16.672 11.874 16.774C11.874 17.214 11.852 18.393 11.852 18.393C11.8524 18.5507 11.9368 18.6963 12.0736 18.7749C12.2104 18.8534 12.3787 18.853 12.5151 18.7739C12.6515 18.6947 12.7354 18.5487 12.735 18.391L12.73 15.452C12.73 15.197 12.452 15.133 12.399 15.123C11.888 15.121 10.851 15.117 9.738 15.117C7.281 15.117 6.732 15.218 6.315 14.945C5.411 14.354 3.932 10.368 3.898 8.126C3.849 4.964 5.723 2.225 8.362 0.868C9.4982 0.2949 10.7534 -.0025 12.026 0C16.203 0 19.643 3.153 20.101 7.209L20.102 7.22C20.186 8.201 14.781 8.409 13.712 8.124C13.548 8.08 13.506 7.912 13.506 7.84L13.5 4.996C13.4994 4.7519 13.3011 4.5544 13.057 4.555C12.8129 4.5556 12.6154 4.7539 12.616 4.998L12.625 8.864C12.627 9.0208 12.739 9.1546 12.893 9.184L16.247 9.183C18.037 9.183 18.789 9.39 19.289 9.771C19.622 10.025 19.75 10.51 19.638 11.141C18.633 16.755 12.273 23.71 12.034 24", SW = 4.0, swigGeo = cached(() => extrude(solid(loops(SWIG, SW / 24, 12, 12), 16), { depth: 0.85, bevel: 0.04, seg: 3, crease: 0.7 }));
/** Swiggy, origin at the tip */
export function swiggy() { const b = group(mesh(swigGeo(), mat.brand("#FC8019"))), g = group(b); b.position.y = SW / 2; g.userData = { body: b, talk: speaks(b, SW, "swiggy") }; return g; }

// Gemini: the spark in one piece. Its tips have a radius of 7 of 296 units (0.1 here), so the bevel stays below that
const GEM = 4.2, gemk = GEM / 298, GEMI = "M141.201 4.886C143.483 -1.284 152.243 -1.185 154.385 5.034L160.37 22.404C178.476 74.958 219.369 116.509 271.627 135.453L290.931 142.45C297.074 144.677 297.087 153.36 290.951 155.605L271.601 162.687C220.797 181.279 180.749 221.287 162.106 272.072L154.533 292.701C152.292 298.806 143.664 298.822 141.4 292.726L133.492 271.43C114.775 221.021 74.943 181.321 24.472 162.772L4.774 155.533C-1.328 153.29 -1.344 144.666 4.749 142.401L24.832 134.934C75.089 116.249 114.696 76.571 133.291 26.28Z";
// the colours in the order of the file: [colour, blur, an ellipse as (x, y, rx, ry) or an outline]
const GEMC = [["#3689ff", 18, [163, 149, 196, 159]], ["#f6c013", 32, [33.5, 142.5, 68.5, 72.5]], ["#f6c013", 32, [19.5, 148.5, 68.5, 72.5]], ["#fa4340", 32, "M194 10.5C172 82.5 65.5 134.333 22.5 135L144 -66Z"], ["#fa4340", 32, "M190.5 -12.5C168.5 59.5 62 111.333 19 112L140.5 -89Z"], ["#14bb69", 32, "M194.5 279.5C172.5 207.5 66 155.667 23 155L144.5 356Z"], ["#14bb69", 32, "M196.5 320.5C174.5 248.5 68 196.667 25 196L146.5 397Z"]];
const gemFace = cached(() => sheet(4, 4, (x) => { const u = 4 / 298, px = 160 * u; x.scale(4 / 296, u); GEMC.forEach(([c, blur, s]) => { x.save(); x.filter = `blur(${(blur * px).toFixed(2)}px)`; x.fillStyle = c; if (typeof s === "string") x.fill(new Path2D(s)); else { x.beginPath(); x.ellipse(...s, 0, 0, Math.PI * 2); x.fill(); } x.restore(); }); }, 160));
const gemGeo = cached(() => wrap(extrude(solid(loops(GEMI, gemk, 148, 149), 24), { depth: 0.6, bevel: 0.05, seg: 3, crease: 0.5 }), -148 * gemk, -149 * gemk, 296 * gemk, GEM));
/** Gemini, origin at its lowest tip */
export function gemini() { const b = group(mesh(gemGeo(), mat.brand("#FFFFFF", { map: gemFace() }))), g = group(b); b.position.y = GEM / 2; g.userData = { body: b, talk: speaks(b, GEM, "gemini") }; return g; }

// Google Photos: the pinwheel, four solid blades. Its smallest curves have a radius of 4 of 192 units (0.095 here), so the bevel stays below that
const PHO = 4.2, phok = PHO / 176, BLADES = [["#EA4335", "M144 52C144 76.3 124.3 96 100 96H96V12C96 9.79 97.79 8 100 8C124.3 8 144 27.7 144 52Z"], ["#4285F4", "M140 144C115.7 144 96 124.3 96 100V96H180C182.21 96 184 97.79 184 100C184 124.3 164.3 144 140 144Z"], ["#34A853", "M48 140C48 115.7 67.7 96 92 96H96V180C96 182.21 94.21 184 92 184C67.7 184 48 164.3 48 140Z"], ["#FBBC04", "M52 48C76.3 48 96 67.7 96 92V96H12C9.79 96 8 94.21 8 92C8 67.7 27.7 48 52 48Z"]];
const bladeGeo = cached(() => BLADES.map(([, d]) => extrude(solid(loops(d, phok, 96, 96), 24), { depth: 0.7, bevel: 0.07, seg: 4, crease: 0.6 })));
/** Google Photos, origin at its lowest edge. spin(T, beats): one slow turn of the whole wheel at each beat (not faster: four strong colours), then it rests as Google draws it */
export function photos() {
  const wheel = group(...bladeGeo().map((g, i) => mesh(g, mat.brand(BLADES[i][0])))), b = group(wheel), g = group(b); b.position.y = PHO / 2;
  g.userData = { body: b, wheel, talk: speaks(b, PHO, "photos"), spin(T, beats, dur = 1.4) { wheel.rotation.z = -Math.PI * 2 * beats.reduce((v, t) => v + seg(T, t, t + dur, E.io2), 0); } };
  return g;
}
