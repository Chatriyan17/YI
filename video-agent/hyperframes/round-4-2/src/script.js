// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: still tired?"; // for the file only, no section number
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
  ["a1", "gamma", "I did the | thinking. | I did the | typing.", { gap: 0.4 }],
  ["a2", "kb", "Then why | are they | still tired?", { gap: 0.4 }],
  ["a3", "gamma", "No idea. | I feel great.", { gap: 0.35 }],
  ["a4", "pc", "Put it on | the scale.", { gap: 0.5 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 1.05, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Every job | has two weights: | thinking | and doing.", { gap: 0.75, hold: { 4: 0.4, 5: 0.95 } }],
  ["b2", "gamma", "An outline for | eight slides. | I took both.", { gap: 0.7, hold: { 4: 0.1 } }],
  ["b3", "kb", "And who | reads it before | the meeting?", { gap: 0.6 }],
  ["b4", "gamma", "They do.", { gap: 0.35 }],
  ["c1", "me", "That's the | third weight: | checking. | It arrives | the moment | AI takes over.", { gap: 0.5, hold: { 4: 0.45 } }],
  ["c2", "me", "Still much | lighter. | So here, | the AI helped.", { gap: 0.6 }],
  ["d1", "ppt", "My turn. | One heading, | bold. | Two taps.", { gap: 0.7, hold: { 1: 0.1, 4: 0.2 } }],
  ["d2", "gpt", "Or just write: | Please make | the heading | on slide three | bold, | but not | the others.", { gap: 0.6, hold: { 2: 0.2 } }],
  ["d3", "kb", "Twelve words! | And now | they check | the others.", { gap: 0.4, hold: { 1: 0.15 } }],
  ["e1", "me", "The work | didn't go away. | It moved.", { gap: 0.8, hold: { 4: 0.2 } }],
  ["win", "me", "Two taps | beat twelve words. | Old AI | wins.", { gap: 0.4, hold: { 4: 0.3 } }],
  ["hurt", "kb", "My keys | hurt.", { gap: 1.35 }],
  ["w1", "me", "So weigh | every AI idea | after the | checking. | Only lighter | counts.", { gap: 1.0, hold: { 4: 0.25, 7: 0.3 } }],
  ["next", "me", "Next round: | pitch me | an AI idea. | You have | ten seconds.", { gap: 1.0, hold: { 6: 0.2 } }], // the last line is always called "next"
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
  hook: { THINK: J("a1", 3, 0.05), TYPE: J("a1", 7, 0.05), KB: J("a2", 0, 0.08), GREAT: J("a3", 2), PC: J("a4", 0, 0.05), PULL: J("a4", 4, 0.02), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the scale: every moment something lands in a pan or leaves it
  scale: { IN: J("b1", 0, -0.3), PINS: J("b1", 2, 0.1), THINK: J("b1", 5, 0.12), TAPS: Array.from({ length: 12 }, (_, i) => J("b1", 5, 0.55) + 0.07 * i), DOING: J("b1", 7, 0.12),
    GAMMA: J("b2", 0), W1: J("b2", 1, 0.05), W2: J("b2", 3, 0.05), T1: J("b2", 6, 0.05), T2: J("b2", 7, 0.12), PAGES: J("b3", 0), LENS: J("b3", 3), THEY: J("b4", 0),
    FOLD: J("c1", 0), CHECK: J("c1", 4, 0.12), CARD: J("c1", 5), LIGHT: J("c2", 0), HELP: J("c2", 6),
    CLEAR: J("d1", 0, -0.35), PPT: J("d1", 0, 0.12), TAP1: J("d1", 3, 0.15), TAP2: J("d1", 4, 0.15), F1: J("d1", 5, 0.12), F2: J("d1", 6, 0.12),
    GPT: J("d2", 0, 0.08), WORDS: Array.from({ length: 12 }, (_, i) => J("d2", 3 + i, 0.03)), SHOUT: J("d3", 0, 0.05), BANG: J("d3", 5, 0.12), ORBIT: J("e1", 0, -0.35), OUT: J("win", 5, -0.35) },
  verdict: { IN: J("win", 5, -0.35), WIN: J("win", 5, 0.1), FLIP: J("win", 7, 0.45), OUT: J("hurt", 0, -0.45) }, // STANDARD: FLIP lands just after "wins"
  hurt: { IN: J("hurt", 0, -0.45), HURT: J("hurt", 2, 0.05), OUT: J("w1", 0, -0.35) },
  airport: { IN: J("w1", 0, -0.35), ON1: J("w1", 0, 0.15), C1: J("w1", 2, 0.15), BACK: J("w1", 4, 0.3), ON2: J("w1", 6, -0.05), C2: J("w1", 7, 0.15), GO: J("w1", 9, 0.1), OK: J("w1", 10, 0.1), OUT: J("next", 0, -0.35) },
  pitch: { IN: J("next", 0, -0.35), LIGHT: J("next", 2), WALK: J("next", 3), TEN: J("next", 9, 0.05), GULP: J("next", -1, 0.05) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, scale: S, hurt: K, airport: A, pitch: Q, verdict: V, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "AI DID IT ALL", "THINKING", H.THINK - 0.05, { steps: [[H.TYPE - 0.05, "& TYPING"]] }],
  [J("a2", 0, -0.05), "SO WHY ARE YOU", "STILL TIRED ?", J("a2", 4, -0.05)],
  [J("a4", 0, -0.05), "PUT IT ON", "THE SCALE", J("a4", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "EVERY JOB", "2 WEIGHTS", J("b1", 3, -0.05), { steps: [[S.THINK - 0.05, "1 THINKING"], [S.DOING - 0.05, "2 DOING"]] }],
  [J("b2", 0, -0.05), "THE OUTLINE", "AI TOOK BOTH", J("b2", 6, -0.05)],
  [J("b3", 0, -0.05), "WHO READS IT ?", "YOU DO", J("b4", 0, -0.05)],
  [J("c1", 0, -0.05), "3RD WEIGHT", "CHECKING", S.CHECK - 0.07],
  [J("c2", 0, -0.05), "STILL LIGHTER", "AI HELPED", J("c2", 6, -0.05)],
  [J("d1", 0, -0.05), "1 BOLD HEADING", "2 TAPS", J("d1", 5, -0.05)],
  [J("d2", 0, -0.05), "OR JUST WRITE", "1 WORD", S.WORDS[0] - 0.03, { steps: S.WORDS.slice(1).map((t, i) => [t - 0.03, `${i + 2} WORDS`]) }],
  [J("d3", 0, -0.05), "12 WORDS", "+ CHECKING", S.BANG - 0.07],
  [J("e1", 0, -0.05), "THE WORK", "JUST MOVED", J("e1", 6, -0.05)],
  [J("win", 0, -0.05), "2 TAPS", "BEAT 12 WORDS", J("win", 2, -0.05)],
  [J("win", 5, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 7, -0.03)],
  [J("hurt", 0, -0.05), "MY KEYS", "HURT", J("hurt", 2, -0.05)],
  [J("w1", 0, -0.05), "WEIGH AI", "AFTER CHECKING", J("w1", 5, -0.05), { steps: [[J("w1", 8, -0.05), "ONLY LIGHTER"]] }],
  [J("next", 0, -0.05), "PITCH AN AI IDEA", "10 SECONDS", J("next", 9, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["STILL TIRED ?", S.CHECK, J("a2", 4), { row: 1, open: 1, becomes: [S.CHECK + 0.1, "CHECKING"] }], ["THINKING", S.THINK, S.THINK, { row: 0, side: -1 }], ["DOING", S.DOING, S.DOING, { row: 0 }],
  ["2 TAPS", S.F2, S.F2, { row: 0 }], ["12 WORDS", S.WORDS[11], S.WORDS[11], { row: 1 }], ["7 : 5", V.FLIP, V.FLIP + 0.1, { row: 0 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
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
  [0.12, "shimmer-short-soft", -20], [H.THINK, "sting-minimal-short", -19], [H.TYPE - 0.1, "keyboard-typing-quick-short", -19, { len: 0.8 }], [H.KB, "impact-heavy-firm", -16], [H.KB + 0.05, "keyboard-space-firm", -18], [H.GREAT, "whoosh-medium-medium", -20], [H.GREAT + 0.3, "shimmer-short-soft", -19],
  [H.PC, "impact-heavy-firm", -15], [H.PULL, "mechanical-latch-heavy", -13], [H.PULL + 0.1, "mechanical-slider-heavy", -16], ...hit(H.PULL + 0.62, -12), [H.PULL + 0.62, "cinematic-metal-big", -19, { len: 1.4 }],
  [S.PINS, "pop-medium-bubble", -18], ...row(S.PINS + 0.08, 0.07, 6, "pop-small-in", -23), ...hit(S.THINK, -12), [S.THINK, "cinematic-metal-big", -20, { len: 1 }], ...S.TAPS.map((t, i) => [t, "click-tap-firm", -19 + 0.3 * i]), ...hit(S.DOING, -11), [S.DOING, "cinematic-metal-big", -18, { len: 1.2 }],
  [S.GAMMA, "whoosh-medium-hard", -19], [S.W1, "impact-heavy-firm", -16], [S.W2, "impact-heavy-firm", -15], [S.T1, "whoosh-fast-hard", -16], [S.T2, "whoosh-fast-hard", -15], [S.T2 + 0.2, "mechanical-slider-heavy", -19],
  [S.PAGES + 0.05, "keyboard-space-firm", -18], ...row(S.PAGES + 0.2, 0.09, 8, "foley-card-slide", -20), [S.LENS, "pop-large-in", -18], [S.THEY, "impact-medium-firm", -17],
  [S.FOLD, "foley-card-touch", -17], [S.FOLD + 0.35, "whoosh-medium-hard", -18], ...hit(S.CHECK, -12), [S.CHECK, "tone-ding-high", -17], [S.CARD, "sting-bright-short", -17], [S.LIGHT + 0.1, "swish-soft", -18], [S.HELP, "notification-success-warm", -17],
  [S.CLEAR, "whoosh-fast-hard", -17], [S.PPT, "impact-heavy-firm", -14], [S.PPT + 0.25, "pop-large-in", -18], [S.TAP1, "click-mouse-firm", -13], [S.TAP2, "click-mouse-firm", -12], [S.TAP2 + 0.03, "tone-step-3", -18], [S.F1, "swish-soft", -17], [S.F2, "swish-soft", -17],
  [S.GPT, "impact-heavy-firm", -14], ...S.WORDS.flatMap((t, i) => [[t, "impact-medium-firm", -18 + 0.25 * i], [t - 0.1, "keyboard-letter-firm", -19]]), ...row(S.SHOUT, 0.12, 5, "keyboard-space-firm", -18), ...hit(S.BANG, -10), [S.BANG, "cinematic-metal-big", -16, { len: 1.5 }],
  [S.ORBIT + 0.2, "whoosh-slow-hard", -18], [J("e1", 6), "whoosh-medium-hard", -19],
  [K.IN + 0.35, "impact-heavy-firm", -16], ...row(K.HURT + 0.2, 0.3, 2, "swish-soft", -18), [K.HURT + 0.1, "keyboard-letter-firm", -17],
  [A.IN + 0.3, "mechanical-slider-heavy", -19], [A.ON1, "impact-medium-firm", -17], [A.C1, "impact-heavy-firm", -14], [A.C1 + 0.12, "mechanical-latch-heavy", -17], [A.BACK, "whoosh-medium-hard", -18], [A.ON2, "impact-medium-firm", -17], [A.C2, "impact-medium-firm", -16], [A.GO, "whoosh-medium-medium", -18], [A.OK, "notification-success-warm", -14],
  [Q.IN + 0.4, "impact-medium-firm", -18], [Q.LIGHT, "click-toggle-on-firm", -13], ...row(Q.WALK + 0.1, 0.33, 3, "impact-medium-firm", -18), [Q.TEN, "pop-large-in", -16], [Q.TEN + 0.05, "click-toggle-on-firm", -16], [Q.GULP, "pop-medium-bubble", -17],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
