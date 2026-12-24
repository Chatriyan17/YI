/* Post 1 hook: the debate, then Chatriyan steps in. Lines and captions come from
   video-agent/scripts/week-2027-01-04.md. Times are estimates at ~150 words a minute:
   when the ElevenLabs audio arrives, change LINES (and the acting that hangs off it). */
const LINES = [ /* speaker, start, end, caption chunks */
  ['chatgpt', .25, 2.35, ["I'm the superpower", 'of 2022.']],
  ['claude', 2.75, 4.2, ['I showed up', 'right after.']],
  ['maps', 4.6, 7.3, ['Superpower?', 'I predicted', 'your traffic in 2018.']],
  ['keyboard', 7.75, 9.35, ['I was guessing', 'your next word.']],
  ['youtube', 9.8, 11.2, ['I picked', 'your next video.']],
  ['maps', 11.6, 12.85, ['We were AI first.']],
  ['keyboard', 13.15, 14.95, ['So why do', 'people love YOU?']],
  ['host', 15.3, 15.8, ['Stop.']],
  ['host', 16.2, 17.9, ['Hi, my name is', 'Chatriyan.']],
  ['host', 18.15, 21.5, ['This is', 'Design for AI,', 'and both teams', 'are right.']],
];
const DUR = 22.8, CUT = 15.12, REVEAL = 18.15, TITLE = 18.75, RIGHT = 20.35;
const [L1, L2, L3, L4, L5, L6, L7, L8, L9, L10] = LINES.map(l => l[1]);
const talk = (a, who) => { for (const [w, p, q] of LINES) if (w === who) a.bicara(p, q); return a; };
const XM = 500, XK = 870, XY = 150, XG = 1480, XC = 1850;

/* ===================== ACTING ===================== */
/* after the cut the teams stand on risers either side of the host */
const chatgpt = mascot('chatgpt', { x: XG, benih: 2, look: LOOK.chatgpt, cut: CUT, act2: { x: 1280, floor: F - 262, s: .64 }, awal: { mw: 54, ms: 20, brow: .3, kaX: 60, kaY: 74, kiX: -60, kiY: 74 },
  main: a => { talk(a, 'chatgpt');
    /* fists on hips, then a superhero launch pose on "superpower" */
    a.pose(1, -2, 'genggam').pose(-1, -2, 'genggam').rasa(-.5, 'senang').kunci('lean', [.1, -.06, .2], [.7, .07, .16], [1.7, 0, .4]);
    a.tangan(1, .72, [212, -150], 'genggam', .16, .35).kunci('sq', [.5, -.13, .16], [.7, .17, .07], [1.05, 0, .3]).kunci('naik', [.5, 60, .16], [.7, -10, .06], [1, 0, .2]).lompat(.72, 70);
    a.rasa(.8, 'girang').rasa(1.6, 'senang').tangan(1, 1.75, [60, 74], 'genggam', .34).toleh(2.35, .55).rasa(2.6, 'kaget', .1).kaget(3.0, .5).rasa(3.5, 'netral').kunci('lid', [3.55, .4, .15]).toleh(3.6, .5);
    /* basking in the hearts */
    a.rasa(13.4, 'girang').toleh(13.6, -.2, .1).lambai(1, 13.9, 15.05).lompat(14.15, 60);
    a.rasa(CUT, 'kaget', .02).toleh(CUT + .1, -.65, .1).lepas(-1, CUT, .1).lepas(1, CUT, .1).rasa(16.3, 'bengong').toleh(16.4, -.6).rasa(19.1, 'netral').rasa(RIGHT + .15, 'girang').girang(RIGHT + .2).lompat(RIGHT + .3, 60).lompat(RIGHT + .85, 45).toleh(RIGHT + .6, -.3); } });
const claude = mascot('claude', { x: 2700, benih: 5, look: LOOK.claude, cut: CUT, act2: { x: 1280, floor: F, s: .64 }, awal: { mw: 44, ms: 14 },
  main: a => { talk(a, 'claude');
    a.kunci('px', [2.3, XC, .42]).kunci('lean', [2.3, -.2, .1], [2.72, .26, .1], [3.0, 0, .3]).kunci('sq', [2.78, -.14, .08], [3.0, .06, .12], [3.2, 0, .3]).rasa(2.3, 'senang');
    a.toleh(3.0, -.3).tunjuk(-1, 3.05, [-240, -60]).rasa(3.3, 'girang').lepas(-1, 3.75).rasa(3.85, 'senang').toleh(3.95, .05).kedip(4.05);
    a.rasa(13.4, 'puas').kunci('lean', [13.8, -.06, .4], [14.4, .07, .4], [15, 0, .3]).kunci('lid', [14.5, .06, .1]).tangan(-1, 14.0, [-40, 40], 'rebah', .3).tangan(1, 14.05, [40, 60], 'rebah', .3);
    a.lepas(1, CUT, .1).lepas(-1, CUT, .1).rasa(CUT - .06, 'bengong', .02).toleh(CUT + .22, -.6, -.35).toleh(17.0, -.5, -.3).rasa(17.2, 'senang').jempol(1, RIGHT + .3).lompat(RIGHT + .5, 40).toleh(RIGHT + .4, -.45, -.2); } });
const maps = mascot('maps', { x: -900, benih: 3, look: LOOK.maps, cut: CUT, act2: { x: 728, floor: F - 418, s: .47 }, awal: { mw: 30, ms: -8, browT: .6 },
  main: a => { talk(a, 'maps');
    a.kunci('px', [4.08, XM, .42]).kunci('lean', [4.08, .24, .12], [4.55, -.18, .08], [4.8, 0, .3]).kunci('sq', [4.55, -.12, .07], [4.78, .05, .12], [5, 0, .3]).rasa(4.1, 'kesal');
    a.toleh(4.6, .4).kunci('brow', [4.62, 1.1, .1]).tangan(1, 4.7, [214, -20], 'buka', .2, .2).rasa(5.3, 'senang').lihat(5.35, .5, -.85).tunjuk(1, 5.45, [260, -210]).toleh(6.2, .25, -.1).tangan(-1, 5.9, [-60, 74], 'genggam', .3).lepas(1, 7.0).rasa(7.0, 'puas');
    /* "first": index fingers up */
    a.rasa(11.3, 'senang').tangan(1, 11.55, [200, -140], null, .2, .25).pose(1, 11.6, 'tunjuk', { ang: -PI / 2, fl: 1 }).lompat(11.95, 80).toleh(12.0, .1).rasa(12.05, 'girang').lepas(1, 13.0);
    a.lepas(-1, CUT, .1).rasa(CUT, 'kaget', .02).toleh(CUT + .05, .6, .4).rasa(16.4, 'netral').toleh(16.5, .6, .35).rasa(RIGHT + .1, 'puas').angguk(RIGHT + .25, 3).dekap(RIGHT + .1); } });
const keyboard = mascot('keyboard', { x: 2300, benih: 7, look: LOOK.keyboard, cut: CUT, act2: { x: 728, floor: F, s: .53 }, awal: { ms: -8, browT: .7, brow: -.3 },
  main: a => { talk(a, 'keyboard');
    a.kunci('px', [7.0, 1300, .01], [7.25, XK, .4]).kunci('lean', [7.25, -.16, .1], [7.66, .16, .08], [7.95, 0, .3]).kunci('sq', [7.66, -.16, .07], [7.9, .06, .12], [8.1, 0, .3]).rasa(7.3, 'kesal');
    a.toleh(7.8, -.1).lihat(8.3, 0, -1).kunci('pitch', [8.35, -.45, .2], [9.2, 0, .25]).tunjuk(1, 8.45, [120, -240]).rasa(8.9, 'senang').lepas(1, 9.3);
    a.rasa(11.3, 'senang').tangan(-1, 11.65, [-196, -120], null, .2, .25).pose(-1, 11.7, 'tunjuk', { ang: -PI / 2, fl: -1 }).lompat(12.05, 70).lepas(-1, 12.85);
    /* the big question: glare, point across the stage */
    a.rasa(13.0, 'kesal').toleh(13.1, .45).tangan(1, 13.15, [160, 10], 'buka', .2, .2).tangan(-1, 13.18, [-160, 10], 'buka', .2, .2).kunci('lean', [13.85, -.08, .12], [14.0, .16, .1]).tunjuk(1, 14.0, [330, -10]).kunci('sq', [13.9, -.08, .1], [14.02, .1, .07], [14.4, 0, .3]);
    a.lepas(1, CUT, .1).lepas(-1, CUT, .1).kunci('lean', [CUT, 0, .1]).rasa(CUT, 'kaget', .02).toleh(CUT + .15, .6, -.35).rasa(16.5, 'kesal').kunci('lid', [16.6, .35, .2]).rasa(RIGHT + .2, 'bengong').rasa(RIGHT + .7, 'senang').jempol(-1, RIGHT + .75).toleh(RIGHT + .25, .5, -.3); } });
const youtube = mascot('youtube', { x: -900, benih: 9, look: LOOK.youtube, cut: CUT, act2: { x: 728, floor: F - 208, s: .5 }, awal: { mw: 56, ms: 20 },
  main: a => { talk(a, 'youtube');
    a.kunci('px', [9.28, XY, .4]).kunci('lean', [9.28, .22, .1], [9.7, -.2, .08], [9.95, 0, .3]).kunci('sq', [9.7, -.13, .07], [9.92, .06, .12], [10.1, 0, .3]).rasa(9.3, 'girang');
    a.toleh(9.8, .1).lompat(9.95, 70).lihat(10.4, .3, -1).tunjuk(1, 10.35, [150, -240]).rasa(10.7, 'senang').lepas(1, 11.2);
    a.tangan(-1, 11.6, [-206, -130], null, .2, .25).pose(-1, 11.65, 'tunjuk', { ang: -PI / 2, fl: -1 }).rasa(11.7, 'girang').lompat(12.0, 95).lepas(-1, 13.0);
    a.rasa(CUT, 'kaget', .02).toleh(CUT + .1, .6).rasa(16.4, 'bengong').rasa(17.0, 'senang').girang(RIGHT + .15).lompat(RIGHT + .2, 60).lompat(RIGHT + .75, 50).toleh(RIGHT + .5, .3); } });

const host = tokoh('host', { x: 1000, lantai: F, s: .7, benih: 4, ukur: { kaki: 340, badan: 226, kepala: .96, tangan: 1.22 },
  gaya: { model: 'belah', kulit: '#CE9062', kulitG: '#A56B43', rambut: '#241932', rambutG: '#171023', rambutT: '#4A3A5C', baju: '#FF6FB0', bajuG: '#CB3F82', bajuT: '#FFD3E6', lengan: 'panjang', motif: 'saku', celana: '#34407A', celanaG: '#232B57', bawah: 'panjang', sepatu: '#FFFFFF', sepatuG: '#BDB5DC', kaus: '#FFD3E6' },
  awal: { mw: 30, ms: 0 },
  main: a => { talk(a, 'host');
    /* one palm out: "Stop." */
    a.rasa(CUT - .1, 'netral').kunci('lean', [CUT - .02, -.05, .02], [CUT + .1, .06, .1], [16, 0, .4]).tangan(1, CUT - .05, [150, 90], 'buka', .02).tangan(1, CUT + .06, [150, -8], 'buka', .13, .25).pose(1, CUT + .1, 'buka', { sudut: -PI / 2 }).kunci('sq', [CUT + .02, -.06, .06], [CUT + .16, .07, .07], [CUT + .5, 0, .3]).kunci('brow', [CUT + .1, -.25, .1]).kunci('browT', [CUT + .08, .75, .1]).kunci('ms', [CUT + .5, -8, .1]).kedip(15.98);
    /* friendly wave on "Hi" */
    a.rasa(16.08, 'senang').lambai(1, 16.1, 17.35).kunci('tilt', [17.0, -.09, .3], [17.9, 0, .3]).tangan(-1, 17.2, [-44, 70], 'rebah', .3).rasa(17.25, 'girang').rasa(17.8, 'senang').lepas(-1, 17.9);
    /* presents the title, then both teams */
    a.lihat(18.3, .1, -.9).kunci('pitch', [18.4, -.3, .25], [19.3, 0, .3]).tangan(1, 18.45, [196, -120], 'buka', .26, .2).rasa(18.8, 'girang').lepas(1, 19.35).lihat(19.4, 0, 0);
    a.toleh(19.5, -.4).tangan(-1, 19.5, [-214, 10], 'buka', .26, .2).toleh(20.0, .4).tangan(1, 20.0, [214, 10], 'buka', .26, .2).toleh(RIGHT + .1, 0).angguk(RIGHT + .2, 2).rasa(RIGHT + .1, 'senang').lepas(1, 21.7).lepas(-1, 21.75).rasa(21.6, 'puas').rasa(22.1, 'senang'); } });

/* ===================== CAMERA ===================== */
/* put world point (x, y) at screen (504, sy), the middle of the Shorts safe zone */
const sh = (t, x, y, sy, z, d, e) => [t, x + 36 / z, y + (960 - sy) / z, z, d, e];
const G0 = 1066; /* screen height of the stage floor, so name tags always clear the captions */
const first = sh(0, XG, F, G0, 1.3, 0);
const act1 = kamera(first.slice(1, 4), [
  sh(.62, XG, F, G0, 1.42, .5), sh(1.7, XG, F, G0, 1.34, .6),
  sh(2.35, (XG + XC) / 2, F, G0, 1.08, .5), sh(4.12, XM + 10, F, G0, 1.22, .5), sh(5.1, XM + 40, F, G0, 1.02, .5),
  sh(7.28, XK, F, G0, 1.28, .46), sh(9.3, XY + 14, F, G0, 1.2, .46), sh(11.2, (XM + XY + XK) / 3, F, G0, .84, .5),
  sh(12.98, XK, F, G0, 1.45, .45), sh(13.95, (XG + XC) / 2, F, G0, 1.1, .5),
], { f: 3, z: .8, sampai: CUT + .1, guncang: [[.72, 7, 8], [2.74, 6, 8], [4.56, 10, 7], [7.67, 9, 7], [9.72, 8, 7], [12.4, 6, 8]] });
const c2 = sh(0, 1000, F - 440, 690, 1.95, 0);
const act2 = kamera(c2.slice(1, 4), [sh(CUT + .02, 1000, F - 440, 690, 2.08, .12), sh(16.05, 1000, F - 440, 690, 1.9, .6), sh(REVEAL - .1, 1004, F, 1080, 1.0, .75), sh(RIGHT, 1004, F, 1080, 1.04, 1.6)], { f: 3, z: .8, guncang: [[CUT + .16, 10, 8], [TITLE + .2, 8, 7]] });
const kam = t => t < CUT ? act1(t) : act2(t);

/* ===================== STAGE ===================== */
const REF = [1000, 900];
function stage(cam, t) {
  const two = t >= CUT;
  ctx.save(); ctx.setTransform(SC, 0, 0, SC, 0, 0); ctx.fillStyle = vgrad(0, H, '#2B1670', '#4B27A8', '#6A37C9', '#331A78'); ctx.fillRect(0, 0, W, H); ctx.restore();
  layer(cam, .35, REF, () => { glow(620, 760, 900, '#FF9A2E', .5); glow(1400, 760, 900, '#18D9C0', .48); });
  /* light panels on the back wall */
  layer(cam, .5, REF, () => { for (let i = -9; i <= 10; i++) { const x = 1000 + i * 150, c = i < 0 ? '#FFB627' : '#3FE0C5', p = .5 + .5 * sin(t * 2.2 - abs(i) * .8); fill(rr(x - 58, 60, 116, 1200, 30), i % 2 ? '#3B1F8E' : '#452599'); for (let j = 0; j < 9; j++) { ctx.globalAlpha = .14 + .5 * pow(max(0, sin(t * 2.4 + j * .7 - abs(i) * .6)), 6); fill(ell(x, 140 + j * 118, 13), c); } ctx.globalAlpha = .18 + p * .2; fill(rr(x + 68, 60, 7, 1200, 3), c); ctx.globalAlpha = 1; } });
  /* sweeping beams */
  layer(cam, .62, REF, () => { for (let i = 0; i < 6; i++) { const x = 250 + i * 300, a = sin(t * .8 + i * 1.7) * .26 + (i < 3 ? .1 : -.1), c = i < 3 ? '#FFC65A' : '#6FF3DD'; at(x, -160, a, 1, () => { ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .3; const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, c); g.addColorStop(1, c + '00'); const P = new Path2D('M-26,0 L26,0 L230,1500 L-230,1500 Z'); fill(P, g); }); } });
  layer(cam, 1, REF, () => {
    /* floor */
    fill(rr(-2600, F - 74, 7200, 1600, 0), '#7B45DB'); fill(rr(-2600, F - 74, 7200, 12, 0), '#A877FF');
    ctx.save(); ctx.globalAlpha = .55; const g = ctx.createLinearGradient(0, F - 60, 0, F + 210); g.addColorStop(0, '#4A2399'); g.addColorStop(1, '#4A239900'); ctx.fillStyle = g; ctx.fillRect(-2600, F - 62, 7200, 270); ctx.restore();
    for (let i = -14; i < 26; i++) { const x = 1000 + (i - 6) * 170; line(new Path2D(`M${lerp(1000, x, .86)},${F - 60} L${x},${F + 190}`), '#6B3ACB', 4); }
    ctx.save(); ctx.globalAlpha = .5; fill(ell(XM, F + 30, 640, 76), '#E88A2A'); fill(ell(1665, F + 30, 520, 76), '#1FB8A6'); ctx.restore();
    /* stage lip with chasing bulbs */
    fill(rr(-2600, F + 190, 7200, 22, 0), '#C79BFF'); fill(rr(-2600, F + 212, 7200, 900, 0), '#2A1466');
    for (let i = 0; i < 74; i++) { const x = -1300 + i * 66, on = floor(t * 6 + i) % 3 === 0; if (on) glow(x, F + 252, 46, '#FFD36B', .7); fill(ell(x, F + 252, 13), on ? '#FFF3C4' : '#8A5BC9'); }
    if (two) risers(t);
  });
}
function risers() { const box = (x, y, w, h, c, d, l) => { fill(rr(x - w / 2, y, w, h, 16), d); fill(rr(x - w / 2, y, w, 26, 12), c); fill(rr(x - w / 2 + 14, y + 40, w - 28, 8, 4), l); };
  box(728, F - 418, 216, 424, '#FFB627', '#8A4A17', '#C9781C'); box(728, F - 208, 250, 214, '#FFB627', '#A65C18', '#DE8D22'); box(1280, F - 262, 274, 268, '#3FE0C5', '#0F6E70', '#1C9C94'); }

/* ===================== PROPS ===================== */
const pop = (t, a, b) => E.back(inv(a, a + .26, t)) * (1 - E.in(inv(b - .16, b, t)));
function year(t, s, x, y, col, a, b) { const p = pop(t, a, b); if (p <= .01) return; at(x, y, wob(t, 2, .7) * .02, p, () => { ctx.font = `800 188px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.save(); ctx.globalAlpha *= .5; ctx.lineWidth = 44; ctx.strokeStyle = col; ctx.filter = 'blur(18px)'; ctx.strokeText(s, 0, 0); ctx.restore(); ctx.lineWidth = 22; ctx.strokeStyle = '#1B0D45'; ctx.strokeText(s, 0, 8); ctx.fillStyle = col; ctx.fillText(s, 0, 0); }); }
/* own drawing of a map with a jam ahead, not a copy of the app */
function roadMap(t) { const a = 5.35, p = pop(t, a, 7.45); if (p <= .01) return; at(XM + 104, F - 578, .035 + wob(t, 3, .7) * .015, p, () => {
  fill(rr(-238, -146, 476, 300, 36), '#160B38'); const S = rr(-224, -132, 448, 272, 26); fill(S, '#CDEBD0'); ctx.save(); ctx.clip(S); fill(rr(-224, 60, 190, 90, 0), '#A7D8F2'); for (const [x, y, w, h] of [[-200, -112, 96, 76], [-60, -124, 92, 60], [96, -30, 110, 74], [-84, 34, 90, 80], [70, 84, 130, 60]]) fill(rr(x, y, w, h, 12), '#F6F1DF');
  const R = new Path2D('M-240,20 C-120,20 -120,-20 -20,-14 S80,50 240,-70'), q = seg(t, a + .15, a + .8, E.sine); line(R, '#FFFFFF', 42); ctx.setLineDash([560 * q, 900]); line(R, '#F0382F', 26); ctx.setLineDash([]);
  /* cars bunch up toward the front */
  const at2 = u => { const v = 1 - u, z = (a, b, c, d) => v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d; return u < .5 ? (u *= 2, [((v) => v * v * v * -240 + 3 * v * v * u * -120 + 3 * v * u * u * -120 + u * u * u * -20)(1 - u), ((v) => v * v * v * 20 + 3 * v * v * u * 20 + 3 * v * u * u * -20 + u * u * u * -14)(1 - u)]) : (u = u * 2 - 1, [((v) => v * v * v * -20 + 3 * v * v * u * 80 + 3 * v * u * u * 80 + u * u * u * 240)(1 - u), ((v) => v * v * v * -14 + 3 * v * v * u * -8 + 3 * v * u * u * 50 + u * u * u * -70)(1 - u)]); };
  for (let i = 0; i < 7; i++) { const e = .86 - i * .115, u = lerp(e - .5, e, E.out(inv(a + .2 + i * .05, a + 1.1 + i * .06, t))) + sin(t * 9 + i) * .002; if (u < 0) continue; const P = at2(u), Q = at2(min(.999, u + .02)); at(P[0], P[1], atan2(Q[1] - P[1], Q[0] - P[0]), 1, () => { fill(rr(-19, -11, 38, 22, 8), ['#2B2050', '#FFFFFF', '#FFB627', '#3B6FE0'][i % 4]); fill(rr(-3, -8, 13, 16, 4), '#A7D8F2'); }); } ctx.restore();
  at(168, -104, sin(t * 16) * .06 * (1 - inv(a + .7, a + 1.6, t)), pop(t, a + .55, 99), () => { fill(rr(-74, -34, 148, 68, 34), '#F0382F'); text('2018', 0, 4, 50, '#FFFFFF'); }); }); }
/* typing with a suggestion bar: "your next …" -> word */
function suggest(t) { const a = 8.05, p = pop(t, a, 9.55); if (p <= .01) return; const hit = 9.02, d = seg(t, hit, hit + .08) * (1 - seg(t, hit + .1, hit + .22)), done = t > hit + .06; at(XK, F - 470, wob(t, 5, .7) * .012, p, () => {
  fill(rr(-262, -104, 524, 204, 34), '#160B38'); fill(rr(-248, -90, 496, 84, 22), '#FFFFFF'); const s = 'your next ' + (done ? 'word' : ''); text(s, -222, -45, 50, '#2B2050', 'left'); ctx.font = `800 50px ${FONT}`; const w = ctx.measureText(s).width; if (sin(t * 11) > -.2) fill(rr(-218 + w, -74, 5, 54, 2), '#7B45DB');
  ['video', 'word', 'trip'].forEach((u, i) => at(-165 + i * 165, 48, 0, i === 1 ? 1 - d * .1 : 1, () => { const on = i === 1 && (done || t > a + .4); fill(rr(-76, -34, 152, 68, 18), on ? '#FFB627' : '#4A3A8C'); text(u, 0, 4, 42, on ? '#2B1608' : '#CFC4FF'); })); }); }
function upNext(t) { const a = 10.3, p = pop(t, a, 11.4); if (p <= .01) return; at(XY + 34, F - 520, -.03 + wob(t, 6, .7) * .012, p, () => { fill(rr(-262, -98, 524, 196, 34), '#160B38'); const S = rr(-242, -78, 236, 156, 20); ctx.save(); ctx.clip(S); fill(S, '#FF8A3D'); fill(ell(-190, 70, 90, 62), '#7B45DB'); fill(ell(-70, 78, 110, 54), '#E9503A'); fill(ell(-62, -36, 24), '#FFE48C'); ctx.restore(); fill(ell(-124, 0, 38), '#FFFFFF'); fill(new Path2D('M-136,-19 L-136,19 L-104,0 Z'), '#E5203A'); text('Up next', 18, -36, 48, '#FFFFFF', 'left'); fill(rr(18, 0, 200, 18, 9), '#5B49A0'); fill(rr(18, 0, 200 * seg(t, a + .2, 11.2, x => x), 18, 9), '#FFB627'); fill(rr(18, 34, 130, 18, 9), '#5B49A0'); }); }
function firstBanner(t) { const a = 11.72, p = pop(t, a, 13.1); if (p <= .01) return; at((XM + XY + XK) / 3, F - 700, wob(t, 4, .8) * .02 + ring(t, a + .1, 2, 5) * .06, p, () => { for (const z of [-1, 1]) { const P = new Path2D(); P.moveTo(z * 250, -34); P.lineTo(z * 372, -14); P.lineTo(z * 334, 36); P.lineTo(z * 372, 88); P.lineTo(z * 250, 68); P.closePath(); fill(P, '#C27C0E'); } shade(rr(-290, -78, 580, 150, 26), '#FFB627', '#DE8D22', 0, -14); text('AI FIRST', 0, 2, 118, '#2B1608'); }); }

/* hearts from the audience to the two chat characters */
const heart = (x, y, s, r, c) => at(x, y, r, s, () => { const P = new Path2D('M0,30 C-46,-2 -34,-36 -14,-34 C-4,-33 0,-24 0,-18 C0,-24 4,-33 14,-34 C34,-36 46,-2 0,30 Z'); line(P, '#8E1748', 7); fill(P, c); fill(ell(-14, -18, 5, 8, .6), '#FFD3E6'); });
function hearts(cam, t) { ctx.save(); ctx.setTransform(SC, 0, 0, SC, 0, 0); for (let i = 0; i < 46; i++) { const a = 13.7 + i * .03, q = (t - a) / .95; if (q <= 0 || q >= 1) continue; const c = i % 2 ? claude : chatgpt, to = layar(cam, c.point(t, (hash(i + 3) - .5) * 300, -190 - hash(i + 8) * 90)), x0 = 60 + hash(i) * 960, y0 = 1560 + hash(i + 5) * 120, e = E.out(q), x = lerp(x0, to[0], e) + sin(q * 5 + i) * 40 * (1 - q), y = lerp(y0, to[1], e); heart(x, y, (.6 + hash(i + 2) * .7) * min(1, q * 6) * (1 - pow(q, 8)), sin(t * 5 + i) * .3, i % 3 ? '#FF4F8B' : '#FF86B4'); } ctx.restore(); }

/* audience silhouettes, in front of everything */
function crowd(cam, t) { ctx.save(); ctx.setTransform(SC, 0, 0, SC, 0, 0); const cheer = max(seg(t, .75, .95) * (1 - seg(t, 1.8, 2.3)), seg(t, 13.6, 13.9) * (1 - seg(t, CUT - .02, CUT)), seg(t, RIGHT + .1, RIGHT + .4));
  for (let r = 0; r < 2; r++) { const n = 12, st = 178, sx = -cam.x * (.8 + r * .35), base = 1580 + r * 165; for (let i = 0; i < n; i++) { const span = n * st, x = ((i * st + r * 90 + sx) % span + span) % span - 300, id = i + r * 20, up = cheer * (.35 + .65 * hash(id)), b = abs(sin(t * (5 + hash(id) * 2.5) + id * 1.9)) * (6 + 34 * up), y = base - b, c = r ? '#170A3D' : '#25115A', h = 60 + hash(id + 4) * 14;
    if (hash(id + 9) > .3) for (const z of [-1, 1]) if (z > 0 || hash(id + 6) > .5) { const e = up * 190, w = sin(t * 8 + id) * 22 * up; if (e > 12) { line(new Path2D(`M${x + z * 78},${y + 90} Q${x + z * 118},${y + 20 - e * .3} ${x + z * 96 + w},${y + 40 - e}`), c, 34); fill(ell(x + z * 96 + w, y + 34 - e, 25), c); } }
    fill(ell(x, y, h, h * 1.08), c); fill(rr(x - 104, y + 58, 208, 500, 74), c); ctx.save(); ctx.globalAlpha = .55; line(new Path2D(`M${x - h * .8},${y - h * .62} A${h},${h * 1.08} 0 0 1 ${x + h * .3},${y - h * 1.02}`), r ? '#6A3FC4' : '#8455E8', 6); ctx.restore(); } }
  ctx.restore(); }

/* the series title, dropping in behind the host */
function title(t) { if (t < REVEAL + .2) return; const q = E.expo(inv(REVEAL + .3, TITLE + .1, t)), y = lerp(-500, F - 736, q) + ring(t, TITLE + .02, 2.2, 4.5) * 26, on = t > TITLE + .12 ? 1 - .75 * (t < TITLE + .34 ? floor((t - TITLE) * 22) % 2 : 0) : .15;
  for (const x of [-250, 250]) line(new Path2D(`M${1004 + x},${y - 900} L${1004 + x},${y - 60}`), '#160B38', 9);
  at(1004, y, ring(t, TITLE + .02, 1.6, 3.6) * .035, 1, () => { ctx.save(); ctx.globalAlpha = .75 * on; ctx.filter = 'blur(26px)'; fill(rr(-322, -70, 644, 136, 46), '#FF6FB0'); ctx.restore(); shade(rr(-316, -68, 632, 132, 42), '#1B0D45', '#120833', 0, -10); line(rr(-303, -55, 606, 106, 32), mix('#4A2B7A', '#FF6FB0', on), 9); text('Design for AI', 0, 5, 90, mix('#5E4796', '#FFFFFF', on));
    for (let i = 0; i < 18; i++) { const u = floor(t * 7 + i) % 2, x = -296 + i % 9 * 74, z = i < 9 ? -68 : 64; fill(ell(x, z, 9), u && on > .5 ? '#FFF3C4' : '#8A5BC9'); } }); }
function confetti(t) { if (t < RIGHT) return; ctx.save(); ctx.setTransform(SC, 0, 0, SC, 0, 0); for (let i = 0; i < 70; i++) { const q = t - RIGHT - hash(i + 40) * .25; if (q < 0) continue; const s = i % 2 ? 1 : -1, x = 540 + s * 560 - s * (1 - exp(-q * 2.2)) * (160 + hash(i) * 560), y = 1150 - (1 - exp(-q * 3)) * (500 + hash(i + 7) * 700) + 210 * q * q; at(x, y, q * (4 + hash(i) * 8), 1, () => { ctx.scale(1, cos(q * 9 + i)); fill(rr(-13, -8, 26, 16, 4), ['#FFB627', '#3FE0C5', '#FF6FB0', '#FFFFFF'][i % 4]); }); } ctx.restore(); }

/* ===================== HUD ===================== */
function score(t) { const p = E.back(inv(2.9, 3.25, t)); if (p <= 0 || t >= 4.25) return; ctx.save(); ctx.setTransform(SC, 0, 0, SC, 0, 0); at(504, lerp(200, 338, p * (1 - E.in(inv(4.05, 4.25, t)))), 0, 1, () => { ctx.globalAlpha = min(1, p * 2) * (1 - inv(4.05, 4.25, t)); fill(rr(-300, -40, 600, 80, 40), '#160B38'); line(rr(-300, -40, 600, 80, 40), '#7B52D6', 4); text('OLD TECH', -88, 4, 44, TEAM.old, 'right'); text('NEW AI', 88, 4, 44, TEAM.ai, 'left'); text('0 : 0', 0, 4, 50, '#FFFFFF'); }); ctx.restore(); }
/* captions come from the script; the current word takes the speaker's team colour */
const COL = { chatgpt: TEAM.ai, claude: TEAM.ai, maps: TEAM.old, keyboard: TEAM.old, youtube: TEAM.old, host: TEAM.host };
const CAPS = LINES.flatMap(([who, a, b, ch]) => { const len = ch.map(c => c.length + 3), sum = len.reduce((x, y) => x + y, 0); let t = a; return ch.map((c, i) => { const d = (b - a) * len[i] / sum, w = c.split(' '), wl = w.map(x => x.length + 1.5), ws = wl.reduce((x, y) => x + y, 0); let u = t; const words = w.map((x, j) => { const r = [x, u]; u += d * wl[j] / ws; return r; }), r = { who, a: t, b: i === ch.length - 1 ? b + .28 : t + d, words, s: c }; t += d; return r; }); });
function captions(t) { const c = CAPS.find(c => t >= c.a - .04 && t < c.b - .04); if (!c) return; ctx.save(); ctx.setTransform(SC, 0, 0, SC, 0, 0); let z = c.s === 'Stop.' ? 128 : 78; ctx.font = `800 ${z}px ${FONT}`; const m = ctx.measureText(c.s).width; if (m > 640) z *= 640 / m; ctx.font = `800 ${z}px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; const sp = ctx.measureText(' ').width, ws = c.words.map(w => ctx.measureText(w[0]).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), p = E.back(inv(c.a - .04, c.a + .12, t)); let x = -tot / 2;
  at(450, 1206, 0, lerp(.8, 1, p), () => { for (const pass of [0, 1]) { x = -tot / 2; c.words.forEach(([w, u], i) => { if (!pass) { ctx.lineWidth = 24; ctx.strokeStyle = '#160B38'; ctx.strokeText(w, x, 0); } else { const on = t >= u - .04 && (i === c.words.length - 1 || t < c.words[i + 1][1] - .04); ctx.fillStyle = on ? COL[c.who] : '#FFFFFF'; ctx.fillText(w, x, 0); } x += ws[i] + sp; }); } }); ctx.restore(); }

/* ===================== FRAME ===================== */
const dust = (t, t0, x, s = 1, floorY = F) => puffs(9, t, t0, .006, .42, (i, q) => [x + (i % 2 ? 1 : -1) * (60 + (1 - exp(-q * 3)) * (60 + hash(i) * 90)) * s, floorY - 4 - q * 30 * s, (15 + hash(i + 2) * 14) * s], '#E9D9FF', '#B493F0');
function render(t) {
  ctx.setTransform(SC, 0, 0, SC, 0, 0); ctx.globalAlpha = 1; const cam = kam(t); stage(cam, t);
  if (t < CUT) {
    layer(cam, 1, REF, () => {
      /* opening spotlight */
      if (t < 2.7) { ctx.save(); ctx.globalAlpha = 1 - seg(t, 2.2, 2.7); at(XG, F, 0, 1, () => { ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, -1200, 0, 40); g.addColorStop(0, '#FFFFFFAA'); g.addColorStop(1, '#BFFFF022'); fill(new Path2D('M-90,-1300 L90,-1300 L300,20 L-300,20 Z'), g); fill(ell(0, 14, 300, 44), '#BFFFF055'); }); ctx.restore(); }
      year(t, '2022', XG, F - 456, '#FFFFFF', -.4, 2.4); year(t, '2023', XC, F - 452, '#FFD9C8', 3.1, 4.4);
      roadMap(t); suggest(t); upNext(t); firstBanner(t);
      cincin(t, .74, XG, F - 250, '#FFFFFF', 230, 400);
      dust(t, 2.7, XC + 60); dust(t, 4.52, XM + 60); dust(t, 7.62, XK - 60); dust(t, 9.68, XY + 60);
      /* whoever is speaking stands in front */
      const old = t < 7.25 ? [youtube, keyboard, maps] : t < 9.3 ? [youtube, maps, keyboard] : t < 11.3 ? [keyboard, maps, youtube] : t < 13 ? [youtube, keyboard, maps] : [youtube, maps, keyboard], since = new Map([[youtube, 9.1], [keyboard, 7.05], [maps, 3.9]]); for (const m of old) if (t > since.get(m)) m.draw(t);
      claude.draw(t); chatgpt.draw(t);
    });
    hearts(cam, t);
  } else {
    layer(cam, 1, REF, () => { title(t); maps.draw(t, { tag: false }); youtube.draw(t, { tag: false }); keyboard.draw(t, { tag: false }); chatgpt.draw(t, { tag: false }); claude.draw(t, { tag: false }); host.gambar(t); nameTag('Chatriyan', TEAM.host, 1000, F + 42, 1, seg(t, 18.1, 18.4)); });
    confetti(t);
  }
  crowd(cam, t); akhir(t, .34); score(t);
  /* a soft base so captions always read */
  captions(t);
  if (t >= CUT && t < CUT + .1) { ctx.setTransform(SC, 0, 0, SC, 0, 0); ctx.globalAlpha = 1 - (t - CUT) / .1; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

/* ===================== SOUND, from the same times ===================== */
const CUE = [
  { t: .72, suara: 'hantam', db: -11 }, { t: .74, suara: 'desir', db: -16 }, { t: 2.4, suara: 'whoosh', db: -16, dur: .6 }, { t: 2.74, suara: 'karet', db: -17 }, { t: 3.12, suara: 'pop', db: -17 }, { t: 3.2, suara: 'plop', db: -20 },
  { t: 4.2, suara: 'whoosh', db: -13, dur: .6 }, { t: 4.56, suara: 'mendarat', db: -9 }, { t: 5.36, suara: 'pop', db: -16 }, { t: 5.95, suara: 'bip', db: -24 },
  { t: 7.35, suara: 'whoosh-pendek', db: -15 }, { t: 7.67, suara: 'mendarat', db: -9, nada: -2 }, ...[0, 1, 2, 3, 4].map(i => ({ t: 8.15 + i * .1, suara: 'tik', db: -20, nada: i })), { t: 9.03, suara: 'ding', db: -17 },
  { t: 9.38, suara: 'whoosh-pendek', db: -15 }, { t: 9.72, suara: 'mendarat', db: -10, nada: 2 }, { t: 10.32, suara: 'pop', db: -16, nada: 2 },
  { t: 11.35, suara: 'desir', db: -18 }, { t: 11.74, suara: 'hantam', db: -12 }, { t: 12.4, suara: 'mendarat', db: -14 }, { t: 14.0, suara: 'whoosh', db: -14, dur: .6 }, ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 14.0 + i * .13, suara: 'pop', db: -23, nada: i })),
  { t: CUT, suara: 'hantam', db: -7 }, { t: 16.12, suara: 'desir', db: -22 }, { t: 18.1, suara: 'whoosh', db: -15, dur: .8 }, { t: TITLE + .06, suara: 'mendarat', db: -9 }, { t: TITLE + .16, suara: 'setrum', db: -26, dur: .3 }, { t: TITLE + .4, suara: 'ding', db: -16 }, { t: RIGHT, suara: 'pop', db: -10, nada: -4 }, { t: RIGHT + .05, suara: 'ding', db: -15, nada: 4 },
];
