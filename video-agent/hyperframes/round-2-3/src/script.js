// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Your AI app isn't all AI"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref";
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], me: ["Chatriyan", REF],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, ppt: 1, maps: 1, swiggy: 1, yt: 1, theme: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "gamma", "I'm an | AI app.", { gap: 0.35 }],
  ["a2", "kb", "AI app, | AI buttons, | AI everything.", { gap: 0.3 }],
  ["a3", "pc", "Not everything. | One of those | is mine.", { gap: 0.5, hold: { 1: 0.3 } }],
  ["a4", "gamma", "Which one?", { gap: 0.35 }],
  ["a5", "pc", "Let's | scan them.", { gap: 0.45 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.7, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["q", "me", "One question | at the gate: | who did | the work?", { gap: 0.75, hold: { 4: 0.1 } }],
  ["g1", "gamma", "Generate!", { gap: 0.45 }],
  ["w1", "me", "The AI | wrote it. | AI feature.", { gap: 0.85, hold: { 3: 0.25 } }],
  ["g2", "gamma", "Edit | with AI!", { gap: 0.5 }],
  ["w2", "me", "You ask, | the AI | changes it. | AI feature.", { gap: 0.75, hold: { 1: 0.15, 5: 0.25 } }],
  ["k1", "kb", "See? | All AI.", { gap: 0.4 }],
  ["nx", "me", "Next.", { gap: 0.45 }],
  ["hi", "theme", "Hi.", { gap: 1.7 }],
  ["who", "me", "Who chose | the theme?", { gap: 0.95 }],
  ["i1", "theme", "The human did. | I just paint.", { gap: 0.4, hold: { 2: 0.35 } }],
  ["boy", "pc", "That's | my boy!", { gap: 1.0 }],
  ["two", "me", "Two out | of three.", { gap: 1.7 }],
  ["win", "me", "Old AI | wins.", { gap: 0.5 }],
  ["rd", "me", "Read any app | in three steps: | the service, | the features, | where | the AI works.", { gap: 1.4, hold: { 5: 0.1, 7: 0.15, 9: 0.15 } }],
  ["can", "theme", "Can I still | work here?", { gap: 0.95 }],
  ["lov", "gamma", "Everybody | loves you.", { gap: 0.45 }],
  ["next", "me", "Next round: | one app, | eight services. | Can you | find them?", { gap: 1.0 }], // the last line is always called "next"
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
  hook: { APP: J("a2", 1), BUTTONS: J("a2", 3, -0.05), ALL: J("a2", 5, 0), NOT: J("a3", 0), ONE: J("a3", 2), WHICH: J("a4", 0, 0.02), CAP: J("a5", 0, 0.12), RISE: J("a5", 1), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("q", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  gate: {
    IN: J("q", 0, -0.3), SIGN: J("q", 5, 0.03),
    A: { SAY: J("g1", 0), STOP: J("w1", 0, -0.2), LIGHT: J("w1", 1, -0.05), WRITE: J("w1", 0, -0.05), WROTE: J("w1", 3, 0.2), FLIP: J("w1", 4, 0.03), BULB: J("w1", 5, 0.12), GO: J("g2", 0, -0.2) },
    B: { SAY: J("g2", 0), STOP: J("w2", 0, -0.2), ASK: J("w2", 0, 0.03), LIGHT: J("w2", 3, -0.05), TURN: J("w2", 4, 0.08), FLIP: J("w2", 6, 0.03), BULB: J("w2", 7, 0.12), GO: J("k1", 0, -0.1) },
    SEE: J("k1", 0), NEXT: J("nx", 0), C: { IN: J("nx", -1, 0.15), HI: J("hi", 0), SWATCH: J("who", 1, 0), TAP: J("i1", 1, 0.05), LIGHT: J("i1", 2, 0), FLIP: J("i1", 2, 0.12), ROLL: J("i1", 3), DONE: J("i1", -1, 0.3), BULB: J("i1", -1, 0.5) },
    BOY: J("boy", 0, -0.05), LIFT: J("boy", 1, 0.1), HUG: J("boy", -1, 0.55), TWO: J("two", 0), THREE: J("two", 3), OUT: J("win", 0, -0.35),
  },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("rd", 0, -0.1) }, // STANDARD: FLIP lands just after "wins"
  pass: { IN: J("rd", 0, -0.1), NUMS: [3, 4, 5].map((k) => J("rd", k)), HITS: [J("rd", 7, 0.12), J("rd", 9, 0.12), J("rd", 12, 0.12)], OUT: J("can", 0, -0.35) },
  home: { IN: J("can", 0, -0.35), LOOK: J("can", 0), PAINT: J("lov", 0, 0.05), LOVE: J("lov", 1, 0.1), BACK: J("next", 0, -0.15), ONE: J("next", 2), MARKS: J("next", 4, 0.02), FIND: J("next", 7) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, gate: S, pass: B, home: K, verdict: V, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "AN AI APP", "AI EVERYTHING", J("a2", 4, -0.05)],
  [J("a3", 0, -0.05), "NOT ALL AI", "ONE IS MINE", J("a3", 2, -0.05)],
  [J("a4", 0, -0.05), "WHICH ONE ?", "SCAN THEM", J("a5", 0, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("q", 0, -0.05), "ONE QUESTION", "WHO DID IT ?", J("q", 5, -0.05)],
  [J("g1", 0, -0.05), "GENERATE", "THE AI DID IT", S.A.FLIP],
  [J("g2", 0, -0.05), "EDIT WITH AI", "THE AI DID IT", S.B.FLIP],
  [J("k1", 0, -0.05), "2 OUT OF 2", "ALL AI ?", J("k1", 1, -0.05)],
  [J("nx", 0, -0.05), null], // the entrance of the small one: nothing over it
  [J("who", 0, -0.05), "THEME PICKER", "YOU CHOSE IT", S.C.FLIP],
  [J("boy", 0, -0.05), null], // and nothing over the hug
  [J("two", 0, -0.05), "REALLY AI", "2 OUT OF 3", J("two", 1, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 2, -0.03)],
  [J("rd", 0, -0.05), "READ ANY APP", "1 SERVICE", B.HITS[0], { steps: [[B.HITS[1], "2 FEATURES"], [B.HITS[2], "3 WHERE'S AI"]] }],
  [J("can", 0, -0.05), "NOT AI ?", "STILL LOVED", J("lov", 0, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "8 SERVICES ?", J("next", 4, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, becomes: [V.FLIP + 0.2, "OLD AI"] }],
  ["AI", S.A.BULB, S.A.BULB, { row: 0 }], ["AI", S.B.BULB, S.B.BULB, { row: 0 }], ["YOU", S.C.BULB, S.C.BULB, { row: 0 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  ...hit(H.APP + 0.02, -17), ...[0, 1, 2].map((i) => [H.BUTTONS + 0.13 * i, "props-tape", -21, { len: 0.3 }]), ...[0, 1, 2].map((i) => [H.BUTTONS + 0.13 * i, "impact-medium-firm", -18 + i]), [H.ALL + 0.05, "impact-medium-hard", -16], [H.ALL + 0.17, "pop-medium-in", -18],
  [H.NOT + 0.1, "impact-heavy-firm", -15], [H.NOT + 0.35, "foley-card-touch", -17], ...row(H.ONE, 0.2, 6, "click-tap-firm", -20), ...tones(H.WHICH, 0.14, [1, 3, 5], -18), ...row(H.WHICH, 0.14, 3, "foley-card-slide", -21), [H.CAP, "pop-large-in", -16], [H.RISE - 0.05, "mechanical-slider-heavy", -17], ...hit(H.RISE + 0.42, -13),
  [S.IN + 0.1, "whoosh-medium-hard", -20], [S.SIGN - 0.15, "whoosh-fast-medium", -20], ...hit(S.SIGN, -15), [S.SIGN + 0.1, "sting-minimal-short", -19],
  ...[S.A, S.B].flatMap((b, i) => [[b.SAY - 0.05, "whoosh-medium-medium", -19], [b.STOP, "impact-medium-firm", -17], [b.LIGHT, "digital-scan-clear", -20], [b.FLIP - 0.1, "mechanical-switch-heavy", -17], [b.BULB, "tone-step-" + (i ? 3 : 1), -15], [b.BULB, "click-toggle-on-firm", -16], [b.GO + 0.1, "swish-soft", -22]]),
  [S.A.WRITE, "writing-marker-write", -18, { len: 1.1 }], [S.B.ASK, "notification-message-out-clear", -18], [S.B.TURN, "foley-card-slide", -17], [S.B.TURN + 0.15, "appear-flip-quick", -18],
  ...row(S.SEE + 0.05, 0.09, 8, "keyboard-letter-firm", -20), [S.NEXT, "tone-ding-low", -19], ...[0, 1, 2, 3].map((i) => [S.C.IN + 0.34 + 0.3 * i, "pop-small-bubble", -19 + i]), [S.C.HI - 0.05, "notification-success-bubble", -17], [S.C.HI + 0.45, "move-spring", -21],
  ...row(S.C.SWATCH, 0.09, 3, "pop-medium-in", -19, 1), [S.C.TAP, "click-mouse-firm", -13], [S.C.LIGHT + 0.05, "shimmer-medium-soft", -20], [S.C.FLIP, "mechanical-switch-heavy", -18], [S.C.ROLL, "writing-wipe", -17], [S.C.BULB, "tone-ding-high", -13], [S.C.BULB + 0.03, "shimmer-short-soft", -21],
  [S.BOY + 0.36, "impact-heavy-firm", -15], [S.LIFT, "transform-stretch", -18], [S.LIFT + 0.3, "celebration-applause-small", -23, { len: 1.6 }], [S.HUG, "foley-fabric-touch", -15], [S.HUG + 0.08, "notification-success-warm", -16], [S.TWO, "tone-step-1", -17], [S.TWO + 0.22, "tone-step-3", -17], [S.THREE + 0.1, "tone-ding-high", -16],
  [B.IN + 0.15, "whoosh-medium-hard", -19], ...B.NUMS.map((t, i) => [t + 0.03, "tone-step-" + (i + 1), -21]), ...B.HITS.flatMap((t, i) => [[t - 0.14, "whoosh-fast-medium", -21], ...hit(t, -15 + i), [t + 0.22, "foley-wood-touch", -20]]),
  [K.IN + 0.15, "whoosh-medium-medium", -20], [K.LOOK + 0.25, "pop-small-bubble", -19], [K.PAINT, "writing-wipe", -17], [K.LOVE, "notification-success-sparkle", -17], [K.BACK, "whoosh-slow-medium", -20], [K.ONE, "impact-heavy-firm", -16], ...Array.from({ length: 8 }, (_, i) => [K.MARKS + 0.1 * i, i % 2 ? "pop-medium-in" : "click-toggle-on-firm", -19 + i * 0.4]), [K.FIND, "notification-attention-soft", -18],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
