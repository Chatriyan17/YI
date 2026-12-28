// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Three heads"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref", YOU = "you"; // YOU: your own things, on brick
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], robot: ["Robot", NEW], me: ["Chatriyan", REF], brain: ["Brain", YOU],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, swiggy: 1, yt: 1, theme: 1, robot: 1, brain: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  // three heads on three towers
  ["h1", "gpt", "Ever seen | a head | like mine?", { gap: 0.4 }],
  ["h2", "pc", "Yes. | Mine.", { gap: 0.35, hold: { 0: 0.2 } }],
  ["h3", "brain", "Excuse me. | I was first.", { gap: 0.65, hold: { 1: 0.15 } }],
  ["h4", "kb", "Then open up. | All three!", { gap: 0.4 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.4, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  // one question, three heads, storey by storey
  ["q", "me", "One question | for all three: | What time | is the movie?", { gap: 0.75, hold: { 4: 0.75 } }],
  ["i1", "me", "One: | it goes in.", { gap: 0.95, hold: { 0: 0.15 } }],
  ["i2", "me", "Two: | they work | on it.", { gap: 0.7 }],
  ["i3", "me", "Three: | they look in | their memory.", { gap: 0.75 }],
  ["m1", "brain", "I booked | the seats.", { gap: 0.65 }],
  ["m2", "pc", "It's in | the calendar.", { gap: 0.45 }],
  ["m3", "gpt", "You sent me | the ticket.", { gap: 0.45 }],
  ["i4", "me", "Four: | out it comes.", { gap: 0.65 }],
  ["o1", "brain", "Nine thirty.", { gap: 0.5 }],
  ["o2", "pc", "Nine thirty.", { gap: 0.2 }],
  ["o3", "gpt", "Nine thirty! | Want a | popcorn recipe?", { gap: 0.2, hold: { 1: 0.3 } }],
  ["d", "me", "In, | work, | memory, | out. | The same | four parts. | It's a draw.", { gap: 1.05, hold: { 3: 0.25, 7: 0.3 } }],
  // and without the memory?
  ["sp", "gpt", "But I'm | special!", { gap: 0.6 }],
  ["t", "me", "Then try it | without | your memory.", { gap: 0.45 }],
  ["k", "kb", "What time | is the movie?", { gap: 0.95 }],
  ["x", "gpt", "What movie?", { gap: 1.55 }],
  ["w", "me", "So when an AI | gets it wrong, | ask: | which of | the four | was it?", { gap: 1.1, hold: { 7: 0.2 } }],
  ["next", "me", "Next round: | why does | ChatGPT | type so slowly?", { gap: 1.0 }], // the last line is always called "next"
];
const L = Object.fromEntries(SPOKEN.map((l) => [l.key, l]));
/** the film second at which a word of a line starts (2.5 = halfway through the third word); -1 = the line's end */
export function at(key, k = 0) { const w = L[key]?.words; if (!w) return 0; if (k < 0) return w[w.length - 1][1]; const i = Math.floor(k); return w[i][0] + (w[i][1] - w[i][0]) * (k - i); }
/** STANDARD: the button at the end comes this long after the last word, and the film runs this long after it */
export const CTA = () => at("next", -1) + 0.45;
export const DURATION = Math.round((CTA() + 2.6) * 30) / 30;

/** The moments of every scene, by the word that sets them off. The scenes draw by this table and the sounds below are laid on it. */
const J = (key, k, d = 0) => at(key, k) + d, CTA0 = CTA() - 0.12;
export const CUE = {
  // the cloth is still on the third head; Keyboard comes up in a lift and bangs on all three fronts
  hook: { FLEX: J("h1", 3, 0.05), YES: J("h2", 0), MINE: J("h2", 1, 0.05), CLOTH: J("h3", 0, -0.42), FIRST: J("h3", 4, 0.05), KB: J("h4", 0, -0.35), BANG: [J("h4", 1, 0.08), J("h4", 3, 0.08), J("h4", 4, 0.1)], STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("q", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // OPEN = the fronts begin to fall, SLAM = they hit the floor; then three balls, and up they go
  ask: { IN: J("q", 0, -0.3), OPEN: J("q", 4, -0.12), SLAM: J("q", 4, 0.62), BALLS: [5, 6, 8].map((k) => J("q", k, 0.02)), THROW: J("q", -1, 0.22) },
  // the names slam across all three towers, each on its word
  rows: { NAME: [J("i1", 3, 0.05), J("i2", 2, 0.05), J("i3", 5, 0.05), J("i4", 1, 0.05)] },
  run: { IN: J("i1", 0, 0.05), PRESS: J("i1", 3, 0.2), WORK: J("i2", 0, 0.05), WHEEL: J("i2", 1), DROP: J("i3", 0, 0.05), TAKE: [J("m1", 3, 0.12), J("m2", 3, 0.12), J("m3", 4, 0.12)], FALL: J("i4", 0, 0.0) },
  mem: { SEE: ["m1", "m2", "m3"].map((k) => J(k, 0)) },
  out: { POP: ["o1", "o2", "o3"].map((k) => J(k, 0, 0.1)), CORN: J("o3", 4, 0.1) },
  draw: { IN: J("d", 0, -0.75), LIT: [0, 1, 2, 3].map((k) => J("d", k, 0.05)), SAME: J("d", 5, 0.05), BOARD: J("d", 8, -0.25), DRAW: J("d", 10, 0.15) },
  hole: { UP: J("sp", 2, 0.02), COIN: J("t", 0, -0.35), PULL: J("t", 3, 0.05), OFF: J("t", 5, 0.12), KB: J("k", 0, -0.55), THROW: J("k", 4, 0.12), IN: J("k", -1, 0.1), WORK: J("k", -1, 0.42), GONE: J("k", -1, 0.78), LAND: J("k", -1, 1.2), WHAT: J("x", 0, 0.05), OUT: J("w", 0, -0.35) },
  doors: { IN: J("w", 0, -0.35), OPEN: [J("w", 3, 0.05), J("w", 5, 0.1), J("w", 8, 0.0), J("w", 10, 0.0)], THAT: J("w", 12, 0.05), OUT: J("next", 0, -0.35) },
  type: { IN: J("next", 0, -0.35), GPT: J("next", 4, 0.05), HIT: J("next", 5, 0.12) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, ask: Q, rows: R, run: U, out: X, draw: D, hole: K, doors: W, type: Y, button: N } = CUE;
/** a veil of sand behind the headline while the towers stand up into it: [from, to] */
export const VEIL = () => [[Q.IN + 0.1, U.IN + 0.55], [U.PRESS + 0.1, D.IN + 0.15], [K.COIN - 0.1, K.KB + 1.0], [K.THROW + 0.1, K.OUT + 0.1], [W.THAT - 0.05, W.OUT + 0.1]];
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "WHOSE HEAD", "IS SPECIAL ?", J("h1", 3, -0.05), { steps: [[H.MINE - 0.08, "MINE !"], [J("h3", 2, -0.05), "I WAS FIRST"]] }],
  [J("h4", 0, -0.05), "OPEN UP", "ALL THREE", J("h4", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("q", 0, -0.05), "1 QUESTION", "3 HEADS", J("q", 3, -0.05)],
  [J("i1", 0, -0.05), "3 HEADS", "1 IN", R.NAME[0] - 0.08],
  [J("i2", 0, -0.05), "3 HEADS", "2 WORK", R.NAME[1] - 0.08],
  [J("i3", 0, -0.05), "3 HEADS", "3 MEMORY", R.NAME[2] - 0.08],
  [J("i4", 0, -0.05), "3 HEADS", "4 OUT", R.NAME[3] - 0.08],
  [X.POP[0] - 0.05, "9:30", "SAYS THE BRAIN", X.POP[0] + 0.1, { steps: [[X.POP[1] - 0.05, "THE COMPUTER"], [X.POP[2] - 0.05, "AND CHATGPT"], [X.CORN - 0.08, "+ POPCORN"]] }],
  [D.IN - 0.02, null], // twelve rooms and four names have the whole picture to themselves
  [D.BOARD + 0.42, "3 HEADS", "IT'S A DRAW", D.DRAW - 0.15],
  [J("sp", 0, -0.05), "BUT I'M", "SPECIAL !", J("sp", 2, -0.05)],
  [J("t", 0, -0.05), "TRY IT", "NO MEMORY", J("t", 3, -0.05)],
  [J("k", 0, -0.05), "NO MEMORY", "WHAT TIME ?", J("k", 1, -0.05), { steps: [[J("x", 0, -0.05), "WHAT MOVIE ?"]] }],
  [J("w", 0, -0.05), "AI WRONG ?", "ASK WHICH 1", J("w", 8, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "WHY SO SLOW ?", J("next", 5, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["SPECIAL ?", D.DRAW, J("h1", 3), { row: 1, open: 1, becomes: [D.DRAW + 0.1, "A DRAW"] }],
  ["IN", R.NAME[0], R.NAME[0], { row: 1, side: -1 }], ["WORK", R.NAME[1], R.NAME[1], { row: 0, side: -1 }], ["MEMORY", R.NAME[2], R.NAME[2], { row: 0 }], ["OUT", R.NAME[3], R.NAME[3], { row: 1 }],
  ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
];

/** STANDARD: the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
// helpers: a row of the same sound, a rising scale, a big hit
export const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
export const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
/** STANDARD sounds: the doors, the host's titles, the button */
const DOOR_SOUNDS = [[H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }], [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18]];
const TITLE_SOUNDS = [[C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17], [C.GO + 0.15, "whoosh-medium-hard", -19]];
const BUTTON_SOUNDS = [[N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
const plank = (t) => [[t - 0.1, "whoosh-fast-hard", -20], ...hit(t, -14), [t, "foley-wood-touch", -15]];
export const SFX = [
  [0.12, "foley-fabric-touch", -20], [H.FLEX, "impact-medium-firm", -17], [H.FLEX + 0.02, "click-snap-firm", -20], [H.YES, "click-toggle-on-firm", -19], [H.MINE, "impact-heavy-firm", -16], [H.CLOTH, "foley-fabric-slide", -14], [H.CLOTH + 0.1, "whoosh-medium-medium", -19], [H.CLOTH + 0.36, "pop-medium-bubble", -17], [H.FIRST, "pop-small-in", -17],
  [H.KB, "mechanical-ratchet-light", -19, { len: 0.5 }], [H.KB + 0.4, "mechanical-latch-heavy", -18], ...H.BANG.flatMap((t, i) => [[t, "impact-heavy-hard", -14 + i], [t, "foley-wood-touch", -13], [t, "keyboard-space-firm", -18]]),
  [Q.IN + 0.15, "whoosh-medium-hard", -19], [Q.OPEN, "mechanical-latch-heavy", -14], [Q.OPEN + 0.05, "whoosh-slow-hard", -17], [Q.SLAM, "cinematic-slam-massive", -12, { len: 1.5, duck: 1 }], ...hit(Q.SLAM, -10, { duck: 1 }), [Q.SLAM + 0.02, "foley-wood-touch", -12],
  ...Q.BALLS.flatMap((t, i) => [[t, "impact-medium-firm", -16], [t, "tone-step-" + (i + 1), -18]]), [Q.THROW, "whoosh-fast-hard", -17], ...row(Q.THROW + 0.09, 0.09, 2, "whoosh-fast-medium", -20),
  ...R.NAME.flatMap((t) => plank(t)),
  ...row(U.IN, 0.05, 3, "pop-medium-in", -18), [U.IN, "impact-light-firm", -16], [U.PRESS, "click-button-firm", -15], [U.PRESS + 0.05, "keyboard-space-firm", -17],
  ...row(U.WORK + 0.12, 0.05, 3, "impact-light-firm", -17), [U.WHEEL, "mechanical-ratchet-heavy", -20, { len: 0.9 }], [U.WHEEL + 0.05, "whoosh-medium-medium", -20], ...row(U.DROP + 0.14, 0.05, 3, "impact-light-firm", -17),
  ...U.TAKE.flatMap((t, i) => [[t, "pop-small-in", -16], [t, "tone-step-" + [1, 3, 5][i], -16]]), [CUE.mem.SEE[0] - 0.05, "foley-paper-touch", -18], [CUE.mem.SEE[1], "mechanical-slider-heavy", -19, { len: 0.45 }], [CUE.mem.SEE[2], "notification-message-in-clear", -18],
  ...row(U.FALL + 0.16, 0.05, 3, "impact-light-firm", -17), ...X.POP.flatMap((t, i) => [[t - 0.05, "pop-large-bubble", -16], [t + 0.42, "impact-medium-firm", -16], [t, "tone-step-" + [1, 3, 5][i], -17]]), [X.CORN, "celebration-popper", -15], ...row(X.CORN + 0.05, 0.08, 9, "pop-small-in", -20),
  [D.IN + 0.1, "whoosh-slow-medium", -18], ...D.LIT.flatMap((t, i) => [[t, "click-toggle-on-firm", -15], [t, "impact-medium-firm", -18], [t, "tone-step-" + (i + 1), -14]]), [D.SAME, "sting-bright-short", -17], [D.BOARD + 0.25, "whoosh-medium-hard", -19], ...hit(D.DRAW, -13, { duck: 2 }), [D.DRAW, "foley-card-touch", -16], [D.DRAW + 0.05, "notification-success-warm", -17],
  [K.UP - 0.05, "transform-stretch", -17], [K.COIN + 0.3, "money-coin-spin", -20], [K.COIN + 0.36, "impact-medium-firm", -18], [K.PULL, "mechanical-latch-heavy", -14], [K.PULL + 0.05, "mechanical-slider-heavy", -16, { len: 0.7 }], ...hit(K.OFF + 0.45, -12), [K.OFF + 0.45, "foley-wood-touch", -13],
  [K.KB + 0.36, "impact-medium-firm", -17], [K.THROW, "whoosh-fast-hard", -18], [K.IN, "pop-medium-in", -16], [K.IN, "tone-step-3", -17], [K.WORK, "mechanical-ratchet-light", -18, { len: 0.4 }], [K.WORK, "tone-step-2", -17], [K.GONE, "faller-1s-soft", -18, { len: 0.5 }], [K.LAND, "impact-light-firm", -16], [K.WHAT - 0.06, "pop-large-bubble", -15], [K.WHAT + 0.95, "notification-failure-pluck", -19],
  [W.IN + 0.12, "whoosh-medium-hard", -18], ...W.OPEN.flatMap((t, i) => [[t, "mechanical-latch-light", -16], [t + 0.05, i === 1 ? "tone-ding-low" : "tone-step-" + (i + 2), -16]]), ...hit(W.THAT, -14), [W.THAT + 0.04, "notification-attention-soft", -17],
  [Y.IN + 0.12, "whoosh-medium-hard", -18], [Y.GPT, "impact-medium-firm", -17], ...hit(Y.HIT, -11, { duck: 1 }), [Y.HIT, "keyboard-letter-firm", -10], [Y.HIT + 0.3, "props-shop-bell", -19],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...BUTTON_SOUNDS,
];
