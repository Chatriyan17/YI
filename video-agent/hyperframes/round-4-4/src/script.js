// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: never before"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref";
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], me: ["Chatriyan", REF],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, swiggy: 1, yt: 1, theme: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "pc", "Name one thing | that was | impossible | before you.", { gap: 0.4 }],
  ["a2", "gamma", "Presentations!", { gap: 0.45 }],
  ["a3", "ppt", "Since 1987.", { gap: 0.55, hold: { 0: 0.12 } }],
  ["a4", "gpt", "Groceries!", { gap: 0.85 }],
  ["a5", "swiggy", "Ever heard | of a shop?", { gap: 0.5 }],
  ["a6", "pc", "So you only | make old things | better?", { gap: 0.75, hold: { 5: 0.15 } }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.75, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["s1", "me", "I have one. | A lot of | my viewers | speak Telugu, | but can't | read it.", { gap: 0.8, hold: { 2: 0.3, 9: 0.35 } }],
  ["s2", "me", "I wanted | captions | they can read: | Telugu words | in English | letters.", { gap: 0.6 }],
  ["s3", "pc", "I have | no button | for that.", { gap: 0.75, hold: { 1: 0.1, 3: 0.15 } }],
  ["s4", "me", "Tools I found: | zero.", { gap: 0.3, hold: { 2: 0.35 } }],
  ["s5", "me", "Then I gave | my captions | to Gemini. | And there | it was.", { gap: 1.0, hold: { 6: 2.0 } }],
  ["s6", "gpt", "Gemini?!", { gap: 0.85 }],
  ["win", "me", "That was | impossible | before AI. | New AI wins. | Seven all.", { gap: 1.35, hold: { 4: 0.75, 7: 0.3 } }],
  ["fine", "pc", "Fine. | One.", { gap: 1.0, hold: { 0: 0.7 } }],
  ["k1", "me", "So there are | two kinds. | AI makes it | better. | Or AI makes it | possible.", { gap: 0.8, hold: { 4: 0.2, 8: 0.35 } }],
  ["k2", "me", "The first is | a safe start. | The second | is where | new products | come from.", { gap: 0.75, hold: { 5: 0.4 } }],
  ["next", "me", "Next round: | how do you | design one? | Four steps.", { gap: 0.85, hold: { 1: 0.1 } }], // the last line is always called "next"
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
  hook: { GO: J("a2", 0, -0.2), CLOTH: J("a2", 0, 0.12), LIGHT: J("a3", 0, -0.12), P: J("a3", 1, 0.05), WALK: J("a4", 0, -0.42), CART: J("a4", 0, 0.12), LIGHT2: J("a5", 0, -0.1), S: J("a5", 0, 0.1), TAP: J("a5", 4, 0.1), FLY: J("a6", 0, -0.3), DOWN: J("a6", 3), STAND: J("a6", 6, 0.12), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("s1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  phone: { IN: J("s1", 0, -0.3), COIN: J("s1", 0, 0.18), DIVE: J("s1", 2, 0.3), CROWD: J("s1", 4), SPEAK: J("s1", 8), CANT: J("s1", 10), WHAT: J("s1", 11, 0.1), CARD: J("s1", 10, 0.05), OUTCARD: J("s2", 0), SLOT: J("s2", 3), ABC: [J("s2", 8), J("s2", 9, 0.05), J("s2", 10, 0.05)], OUT: J("s3", 0, -0.35) },
  drawers: { IN: J("s3", 0, -0.35), PULL: [J("s3", 0, 0.12), J("s3", 2, 0.05), J("s3", 3, 0.2), J("s3", 5, 0.1)], MOTH: J("s4", 0, 0.05), ZERO: J("s4", 3, 0.08), OUT: J("s5", 0, -0.4) },
  gem: { IN: J("s5", 0, -0.4), STAR: J("s5", 1, 0.05), PUSH: J("s5", 4, 0), FLOW: J("s5", 6, 0.3), LAND: J("s5", 7, -0.1), WAS: J("s5", 10, 0.05), GPT: J("s6", 0, -0.55), HM: J("s6", 0, 0.02), LEAN: J("s6", -1, 0.12), OUT: J("win", 0, -0.35) },
  stand: { IN: J("win", 0, -0.35), PUT: J("win", 2, 0.15), GLOW: J("win", 4, 0.1), OUT: J("win", 5, -0.4) },
  verdict: { IN: J("win", 5, -0.4), WIN: J("win", 5, 0.1), FLIP: J("win", 7, 0.42), ALL: J("win", 9, 0.12), OUT: J("fine", 0, -0.45) }, // STANDARD: FLIP lands just after "wins"
  fine: { IN: J("fine", 0, -0.45), WIPE: J("fine", 0, 0.1), ONE: J("fine", 1, 0.1), OUT: J("k1", 0, -0.35) },
  halls: { IN: J("k1", 0, -0.35), TWO: J("k1", 3), BETTER: J("k1", 8, 0.05), POSS: J("k1", 13, 0.05), RAIL: J("k2", 1), SAFE: J("k2", 5, 0.05), GO2: J("k2", 6, -0.1), PLATE: J("k2", 11, 0.1), OUT: J("next", 0, -0.35) },
  steps: { IN: J("next", 0, -0.35), UP: [J("next", 2, 0.02), J("next", 5, 0.02), J("next", 7, 0.02), J("next", 8, 0.12)] },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, phone: P, drawers: D, gem: G, stand: S, verdict: V, fine: F, halls: K, steps: Q, button: N } = CUE;
/** The light: 0 = day, 1 = night in the museum. It's night until the host says stop, and again from the star to the last "One."; day breaks with the two
 *  halls. The world, the haze behind the progress line and the colour of the headline (tools/build.mjs) read it. */
export const NIGHT = "#43363F";
export function dusk(T) {
  const s = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2; };
  if (T < I.OPEN - 0.3) return 1 - s(I.SLAM + 0.2, I.SLAM + 0.5);
  return s(D.OUT - 0.1, D.OUT + 0.4) * (1 - s(F.OUT - 0.05, F.OUT + 0.45)) + s(K.OUT - 0.05, K.OUT + 0.4) * (1 - 0.12 * s(Q.UP[1], Q.UP[1] + 0.4) - 0.88 * s(Q.UP[3], Q.UP[3] + 0.45));
}
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "IMPOSSIBLE", "BEFORE AI ?", J("a1", 5, -0.05)],
  [J("a2", 0, -0.05), "SLIDES ?", "SINCE 1987", J("a3", 0, -0.05)],
  [J("a4", 0, -0.05), "GROCERIES ?", "SHOPS EXIST", J("a5", 4, -0.05)],
  [J("a6", 0, -0.05), "ONLY OLD", "THINGS, BETTER ?", J("a6", 5, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("s1", 3, -0.05), "SPEAK IT ?", "YES", P.SPEAK, { steps: [[J("s1", 11, -0.05), "BUT CAN'T READ IT"]] }],
  [J("s2", 0, -0.05), "SAME WORDS", "ABC LETTERS", J("s2", 9, -0.05)],
  [J("s3", 0, -0.05), "TOOLS FOR IT", "NO BUTTON", J("s3", 2, -0.05), { steps: [[D.ZERO, "0"]] }],
  [J("s5", 0, -0.05), "THEN: AI", "DONE", J("s5", 8, -0.05)],
  [J("s6", 0, -0.05), "GEMINI ?!", "...", J("s6", -1, 0.35)],
  [J("win", 0, -0.05), "IMPOSSIBLE", "BEFORE AI", J("win", 3, -0.05)],
  [J("win", 5, -0.05), "THIS ROUND", "NEW AI WINS", J("win", 7, -0.03), { steps: [[J("win", 8, -0.03), "7 : 7"]] }],
  [J("fine", 0, -0.05), "FINE", "ONE", J("fine", 1, -0.03)],
  [J("k1", 0, -0.05), "2 KINDS", "BETTER", J("k1", 8, -0.05), { steps: [[J("k1", 13, -0.05), "POSSIBLE"]] }],
  [J("k2", 0, -0.05), "BETTER", "A SAFE START", J("k2", 4, -0.05)],
  [J("k2", 6, -0.05), "POSSIBLE", "NEW PRODUCTS", J("k2", 10, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "4 STEPS", J("next", 7, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["OLD THINGS", H.P, H.P, { row: 0 }],
  ["TOOLS: 0", D.ZERO, D.ZERO, { row: 1, side: -1 }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 0, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI"] }],
  ["2 KINDS", K.POSS, K.POSS, { row: 1, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
];

/** STANDARD: the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
// helpers: a row of the same sound, a rising scale, a big hit
export const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
export const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
/** STANDARD sounds: the doors, the host's titles, the verdict, the button */
const DOOR_SOUNDS = [[H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }], [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18]];
const TITLE_SOUNDS = [[C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17], [C.GO + 0.15, "whoosh-medium-hard", -19]];
const VERDICT_SOUNDS = [[V.IN + 0.15, "whoosh-medium-hard", -19], [V.WIN + 0.06, "impact-medium-firm", -18], [V.FLIP - 0.28, "whoosh-fast-hard", -19], ...hit(V.FLIP, -13, { duck: 2 }), [V.FLIP, "foley-card-touch", -16], [V.FLIP + 0.03, "celebration-popper", -16], [V.FLIP + 0.3, "impact-heavy-firm", -15], [V.FLIP + 0.32, "notification-success-fanfare", -14], [V.FLIP + 0.4, "celebration-confetti", -25]];
const BUTTON_SOUNDS = [[N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
export const SFX = [
  [0.12, "money-coin-spin", -24, { len: 0.7 }], [H.GO + 0.05, "whoosh-medium-hard", -21], [H.CLOTH, "whoosh-fast-hard", -18], [H.CLOTH + 0.1, "sting-bright-short", -20],
  [H.LIGHT, "mechanical-latch-heavy", -15], ...hit(H.P, -14), [H.WALK + 0.1, "whoosh-medium-hard", -21], [H.CART, "impact-medium-firm", -16], ...row(H.CART + 0.06, 0.07, 4, "impact-light-firm", -24),
  [H.LIGHT2, "mechanical-latch-heavy", -15], [H.S, "impact-heavy-firm", -15], ...row(H.TAP, 0.16, 2, "tone-ding-high", -21), [H.FLY + 0.1, "whoosh-medium-hard", -21], [H.DOWN, "riser-1s-soft", -21, { len: 1.2 }], [H.STAND, "mechanical-latch-heavy", -13], [H.STAND, "cinematic-drum-big", -16, { len: 1.3 }], [H.STAND + 0.02, "impact-medium-firm", -20],
  [P.COIN, "impact-medium-hard", -16], [P.DIVE + 0.3, "pop-large-in", -17], ...row(P.CROWD, 0.09, 4, "pop-medium-in", -22), ...row(P.SPEAK, 0.22, 2, "impact-light-firm", -21), ...row(P.WHAT, 0.07, 4, "pop-small-in", -20), [P.CARD + 0.05, "whoosh-fast-hard", -20], [P.CARD + 0.25, "impact-medium-firm", -18], [P.OUTCARD + 0.05, "whoosh-medium-hard", -21], [P.SLOT, "pop-large-in", -18], ...P.ABC.flatMap((t, i) => [[t, "keyboard-space-firm", -15], [t, "tone-step-" + (i + 1), -20]]),
  [D.IN + 0.3, "impact-heavy-firm", -17], ...D.PULL.flatMap((t, i) => [[t, "mechanical-latch-heavy", -15], [t + 0.02, "whoosh-fast-hard", -22]]), [D.MOTH, "foley-card-touch", -20], ...hit(D.ZERO, -12, { duck: 2 }),
  [G.STAR, "sting-bright-short", -17], [G.PUSH, "impact-medium-firm", -18], ...tones(G.FLOW + 0.35, 0.36, [1, 2, 3, 4, 5], -20), [G.FLOW, "whoosh-medium-hard", -21], ...row(G.LAND - 1.1, 0.1, 14, "foley-card-touch", -24), [G.WAS, "impact-medium-firm", -16], [G.WAS + 0.02, "notification-success-fanfare", -18], [G.GPT, "impact-medium-firm", -17], [G.HM + 0.02, "mechanical-latch-heavy", -17],
  [S.PUT, "impact-medium-hard", -15], [S.PUT, "impact-heavy-firm", -17], [S.GLOW, "sting-bold-short", -18], [V.ALL, "impact-heavy-firm", -17],
  ...row(F.WIPE, 0.28, 3, "foley-card-touch", -16), [F.ONE, "tone-ding-high", -19],
  [K.IN + 0.3, "impact-medium-firm", -18], [K.BETTER, "tone-step-2", -18], [K.BETTER, "impact-medium-hard", -18], [K.POSS - 0.4, "whoosh-medium-hard", -19], [K.POSS, "tone-step-5", -17], [K.POSS, "impact-heavy-firm", -16], [K.RAIL, "pop-medium-in", -20], [K.SAFE, "impact-light-firm", -17], [K.GO2 + 0.1, "whoosh-medium-hard", -20], ...hit(K.PLATE, -14),
  ...Q.UP.flatMap((t, i) => [[t, "impact-heavy-firm", -15 + i], [t, "tone-step-" + (i + 1), -18], [t - 0.02, "cinematic-drum-big", -20 + i, { len: 0.9 }]]),
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
