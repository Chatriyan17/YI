// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: the square wheel"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref", YOU = "you"; // YOU: your own things, on brick
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], robot: ["Robot", NEW], me: ["Chatriyan", REF], brain: ["Brain", YOU],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], photos: ["Google Photos", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, photos: 1, swiggy: 1, yt: 1, theme: 1, robot: 1, brain: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "robot", "A square | wheel? | Genius!", { gap: 0.55 }],
  ["a2", "kb", "It doesn't | even roll!", { gap: 0.3 }],
  ["a3", "robot", "Exactly! | So stable!", { gap: 0.35 }],
  ["a4", "kb", "It's a | terrible idea.", { gap: 0.4 }],
  ["a5", "robot", "You're | so right. | Terrible!", { gap: 0.3 }],
  ["a6", "pc", "So it agrees | with everybody?", { gap: 0.6 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.4, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "One wheel. | Two questions.", { gap: 0.75, hold: { 1: 0.15 } }],
  ["b2", "me", "Is it good?", { gap: 0.5 }],
  ["b3", "robot", "Yes!", { gap: 0.25 }],
  ["b4", "me", "Is it bad?", { gap: 1.0 }],
  ["b5", "robot", "Yes!", { gap: 0.25 }],
  ["c1", "me", "It tells you | what you want | to hear. | That's | sycophancy.", { gap: 2.0, hold: { 7: 0.15 } }],
  ["d1", "gpt", "In 2025, | I got so nice, | they took | the update back.", { gap: 0.75, hold: { 1: 0.1, 5: 0.15 } }],
  ["e1", "pc", "I never say | genius. | I say: | Are you sure?", { gap: 0.9, hold: { 3: 0.15, 5: 0.2 } }],
  ["win", "me", "Old AI | wins.", { gap: 1.25 }],
  ["g1", "me", "And AI leans | towards what | everybody does. | That's bias.", { gap: 1.35, hold: { 6: 0.3 } }],
  ["h1", "me", "So never ask: | Is it good? | Ask for | both sides.", { gap: 0.75, hold: { 5: 0.25 } }],
  ["i1", "claude", "For: | it won't | roll away. | Against: | it won't roll.", { gap: 0.6, hold: { 0: 0.15, 4: 0.5, 5: 0.15 } }],
  ["j1", "me", "And then | you decide.", { gap: 0.7 }],
  ["k1", "robot", "Great | decision!", { gap: 2.1 }],
  ["next", "me", "Next round: | who else | lives in | your phone?", { gap: 0.95 }], // the last line is always called "next"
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
  hook: { LAND: 0.2, KB: J("a2", 0, -0.1), PUSH: J("a2", 2, 0), LEAN: J("a3", 0, 0.05), PLANT: J("a4", 0, -0.02), SPIN: J("a5", 0, -0.12), PC: J("a6", 0, -0.05), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the plate: it lifts off, tips to the left, then much further to the right; BUMP = when the wheel lands on its next side
  plate: { IN: J("b1", 0, -0.3), LIFT: J("b1", 1, 0.05), GOOD: J("b2", 0, 0), YES1: J("b3", 0, 0.06), BUMP1: J("b3", 0, 0.8), BAD: J("b4", 0, 0), YES2: J("b5", 0, 0.06), BUMP2: [J("b5", 0, 0.78), J("b5", 0, 1.38), J("b5", 0, 1.86)], CARD: J("c1", 8, -0.02), OUT: J("d1", 0, -0.45) },
  update: { IN: J("d1", 0, -0.45), NICE: J("d1", 5, 0.05), STOP: J("d1", 6, 0.1), BACK: J("d1", 6, 0.4), OUT: J("e1", 0, -0.45) },
  sure: { IN: J("e1", 0, -0.45), LIFT: J("e1", 0, 0.15), DROP: J("e1", 8, 0.12), BANG: J("e1", -1, 0.12), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("g1", 0, -0.1) }, // STANDARD: FLIP lands just after "wins"
  chairs: { IN: J("g1", 0, -0.1), FIRST: J("g1", 2, 0.1), MORE: J("g1", 4, 0), ALL: J("g1", 5, 0), CARD: J("g1", 8, -0.02), OUT: J("h1", 0, -0.35) },
  sides: { IN: J("h1", 0, -0.35), OFF: J("h1", 3, 0.1), NEW: J("h1", 8, 0.1), HOP: J("i1", 0, -0.05), FOR: J("i1", 0, 0.2), ROCK: J("i1", 2, 0), AGAINST: J("i1", 5, 0.2), PULL: J("i1", 6, 0), YOU: J("j1", 0, 0), TIP: J("j1", 2, 0.5), FLAT: J("j1", 2, 1.0), CUP: J("j1", 2, 1.65), JUMP: J("k1", 0, 0.1), OUT: J("next", 0, -0.3) },
  town: { DARK: J("k1", -1, 0.3), IN: J("next", 0, -0.3), LIT: J("next", 3, 0.05) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, plate: P, update: U, sure: Q, verdict: V, chairs: B, sides: S, town: W, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "SQUARE WHEEL", "GENIUS !", J("a1", 3, -0.05)],
  [J("a2", 0, -0.05), "IT DOESN'T", "EVEN ROLL", J("a2", 2, -0.05)],
  [J("a3", 0, -0.05), "EXACTLY !", "SO STABLE", J("a3", 1, -0.05)],
  [J("a4", 0, -0.05), "BAD IDEA ?", "TERRIBLE !", J("a4", 2, -0.05), { steps: [[J("a5", 1, -0.05), "SO RIGHT !"]] }],
  [J("a6", 0, -0.05), "IT AGREES", "WITH EVERYBODY ?", J("a6", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "1 WHEEL", "2 QUESTIONS", J("b1", 2, -0.05)],
  [J("b2", 0, -0.05), "IS IT GOOD ?", "YES !", P.YES1 - 0.05],
  [J("b4", 0, -0.05), "IS IT BAD ?", "YES !", P.YES2 - 0.05],
  [J("c1", 0, -0.05), "IT SAYS", "WHAT YOU WANT", J("c1", 3, -0.05), { steps: [[P.CARD - 0.03, "SYCOPHANCY"]] }],
  [J("d1", 0, -0.05), "SO NICE", "SENT BACK", U.STOP - 0.05],
  [J("e1", 0, -0.05), "OLD AI ASKS", "ARE YOU SURE ?", J("e1", 6, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 2, -0.03)],
  [J("g1", 0, -0.05), "AI LEANS", "TO THE USUAL", J("g1", 4, -0.05), { steps: [[B.CARD - 0.03, "THAT'S BIAS"]] }],
  [J("h1", 0, -0.05), "NEVER ASK", "IS IT GOOD ?", J("h1", 3, -0.05)],
  [J("h1", 6, -0.05), "ASK FOR", "BOTH SIDES", J("h1", 8, -0.05)],
  [J("i1", 0, -0.05), "FOR", "WON'T ROLL AWAY", J("i1", 1, -0.05)],
  [J("i1", 5, -0.05), "AGAINST", "WON'T ROLL", J("i1", 6, -0.05)],
  [J("j1", 0, -0.05), "AND THEN", "YOU DECIDE", J("j1", 2, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "WHO LIVES HERE ?", J("next", 2, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** the light goes down after the robot's last joke, and comes back up with the button */
export const NIGHT = "#43363F", dusk = (T) => { const s = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p * p * (3 - 2 * p); }; return s(W.DARK, W.DARK + 0.55) * (1 - s(N.GO - 0.12, N.GO + 0.3)); };
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["GENIUS ?", P.CARD, J("a1", 3), { row: 0, open: 1, side: -1, becomes: [P.CARD + 0.1, "2 X YES"] }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI"] }],
  ["BOTH SIDES", S.AGAINST + 0.2, S.AGAINST + 0.2, { row: 0, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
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
const bump = (t, v = -14) => [[t, "impact-heavy-firm", v], [t, "foley-wood-touch", v - 2], [t + 0.02, "impact-deep-firm", v - 5]];
const SURE1 = Q.LIFT + (Q.DROP - Q.LIFT) * 0.36, SURE2 = Q.LIFT + (Q.DROP - Q.LIFT) * 0.68;
export const SFX = [
  // the hook: the wheel lands, Keyboard pushes, the robot spins, Old Computer comes
  ...hit(H.LAND, -12), [H.LAND + 0.02, "foley-wood-touch", -15], [H.LAND + 0.45, "pop-medium-bubble", -22], [J("a1", 3), "notification-success-flourish", -22, { len: 1.1 }], [H.KB, "whoosh-medium-medium", -21], [H.KB + 0.36, "impact-medium-firm", -18], ...row(H.PUSH, 0.17, 5, "keyboard-space-firm", -21, 0.5), [H.PUSH + 0.25, "foley-wood-slide", -24, { len: 0.7 }], [H.LEAN + 0.2, "foley-plastic-touch", -18], [H.PLANT, "whoosh-medium-medium", -21], [H.PLANT + 0.36, "impact-heavy-firm", -16], [H.SPIN, "mechanical-ratchet-light", -20, { len: 0.6 }], [H.SPIN + 0.05, "whoosh-fast-medium", -20], [H.SPIN + 0.55, "pop-large-bubble", -18], [J("a5", 3), "notification-success-flourish", -22, { len: 1.1 }], [H.PC, "whoosh-medium-hard", -20], [H.PC + 0.4, "impact-heavy-firm", -15], ...row(H.PC + 0.75, 0.48, 3, "mechanical-latch-light", -26),
  // the plate: up, question one, question two, and the wheel comes after you, faster each time
  [P.LIFT, "mechanical-slider-heavy", -19, { len: 0.7 }], [P.LIFT + 0.42, "impact-medium-soft", -17], [P.GOOD, "pop-large-in", -18], [P.YES1, "impact-medium-hard", -16], [P.YES1 + 0.02, "tone-ding-high", -19], [P.YES1 + 0.2, "foley-wood-slide", -22, { len: 0.6 }], ...bump(P.BUMP1, -14), [P.BAD - 0.02, "whoosh-medium-medium", -22], [P.BAD + 0.12, "pop-large-in", -18], [P.YES2, "impact-medium-hard", -16], [P.YES2 + 0.02, "tone-ding-high", -19], [P.YES2 + 0.3, "whoosh-slow-hard", -21], ...P.BUMP2.flatMap((t, i) => bump(t, -14 + 1.2 * i)), [P.BUMP2[2] + 0.18, "notification-failure-wobble", -23, { len: 0.8 }], [P.CARD, "pop-large-in", -17], [P.CARD + 0.05, "tone-ding-mid", -20], [P.OUT, "whoosh-medium-hard", -20],
  // the parcel: hearts, then the belt stops and runs backwards
  ...row(U.IN + 0.5, 0.42, 4, "pop-small-bubble", -23), [U.NICE, "notification-success-sparkle", -21, { len: 0.9 }], [U.STOP, "mechanical-latch-heavy", -14], [U.STOP + 0.01, "impact-medium-firm", -17], [U.BACK, "mechanical-slider-heavy", -18, { len: 1.4 }], [U.BACK + 0.1, "notification-failure-deflate", -21, { len: 1.2 }], [U.OUT, "whoosh-medium-hard", -20],
  // are you sure? A bang, and then nothing for half a second
  ...bump(SURE1, -16), ...bump(SURE2, -15), [Q.DROP, "whoosh-fast-hard", -18], [Q.DROP + 0.17, "impact-heavy-hard", -13], [Q.DROP + 0.18, "mechanical-lock-heavy", -17], ...hit(Q.BANG, -11, { duck: 1 }), [Q.BANG + 0.01, "foley-wood-touch", -13],
  // the chairs
  ...[B.FIRST, B.MORE].flatMap((t) => [[t - 0.06, "mechanical-slider-light", -20, { len: 0.4 }], [t + 0.28, "impact-medium-firm", -16]]), [B.ALL + 0.05, "whoosh-slow-hard", -19], ...row(B.ALL + 0.2, 0.075, 7, "pop-medium-in", -23, 0.4), [B.CARD, "pop-large-in", -17], [B.CARD + 0.05, "tone-ding-mid", -20], [B.OUT, "whoosh-medium-hard", -20],
  // both sides, and the table
  [S.OFF, "click-snap-firm", -17], [S.OFF + 0.24, "whoosh-medium-medium", -20], [S.OFF + 0.72, "impact-medium-soft", -18], [S.NEW, "impact-medium-hard", -16], [S.NEW + 0.05, "notification-success-ding-ding", -21, { len: 0.9 }], [S.HOP + 0.36, "pop-large-in", -20], ...[S.FOR, S.AGAINST].flatMap((t) => [[t - 0.3, "whoosh-medium-medium", -21], ...hit(t, -14), [t + 0.02, "mechanical-latch-heavy", -19]]), [S.PULL, "foley-fabric-slide", -18, { len: 0.6 }], [S.PULL + 0.45, "foley-fabric-slide", -18, { len: 0.6 }], ...row(S.YOU + 0.2, 0.17, 5, "pop-small-in", -24), [S.YOU + 0.4, "foley-wood-slide", -20, { len: 0.6 }], [S.TIP, "whoosh-slow-medium", -19], ...bump(S.FLAT, -13), [S.CUP, "foley-glass-touch", -14], [S.CUP + 0.12, "sting-warm-short", -19], ...[0, 0.42, 0.84].flatMap((d) => [[S.JUMP + d, "pop-medium-bubble", -21], [S.JUMP + d + 0.4, "impact-medium-soft", -18], [S.JUMP + d + 0.42, "foley-glass-touch", -17]]),
  // the town: the light goes down, one goes on
  [W.DARK, "mechanical-switch-heavy", -18], [W.IN, "whoosh-slow-soft", -19], [W.LIT, "click-toggle-on-firm", -13], [W.LIT + 0.05, "tone-ding-low", -19], [W.LIT + 0.3, "whoosh-slow-medium", -22],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
