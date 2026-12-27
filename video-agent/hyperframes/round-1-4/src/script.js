// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: one sentence"; // for the file only, no section number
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
  ["a1", "ppt", "Eight slides | by tomorrow? | Clear your | evening.", { gap: 0.35 }],
  ["a2", "gamma", "Or give me | one sentence.", { gap: 0.7 }],
  ["a3", "ppt", "One sentence | is not a | presentation.", { gap: 0.3 }],
  ["a4", "gamma", "Outline. | Cards. | Layouts. | Images. | Theme. | Done.", { gap: 0.45 }],
  ["a5", "pc", "Wait. | Who gave | those commands?", { gap: 0.75 }],
  ["a6", "gamma", "Nobody.", { gap: 0.4 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.6, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Today we count | what you | have to say.", { gap: 0.75 }],
  ["b2", "ppt", "Seven commands | a slide. | Eight slides. | At least | fifty-six.", { gap: 0.3, hold: { 3: 0.35, 5: 0.35 } }],
  ["b3", "gamma", "Eight cards on | AI in design, | for young | designers. | On it.", { gap: 1.0, hold: { 8: 0.25 } }],
  ["c1", "me", "One sentence. | You say | what you want. | The computer | works out how.", { gap: 1.25, hold: { 1: 0.45, 6: 0.15 } }],
  ["c2", "me", "That's | intent based | interaction.", { gap: 0.45 }],
  ["win", "me", "New AI | wins.", { gap: 0.75 }],
  ["d1", "pc", "Hold on. | Who picked | that colour?", { gap: 1.55 }],
  ["d2", "gamma", "I did.", { gap: 0.3 }],
  ["d3", "pc", "And who | checked?", { gap: 0.4 }],
  ["d4", "me", "That's the catch. | It decides | the steps, | and you can't | see them all.", { gap: 0.8, hold: { 2: 0.5 } }],
  ["d5", "me", "So design | three doors: | understand it, | check it, | change it.", { gap: 0.4, hold: { 3: 0.35, 5: 0.5, 7: 0.5 } }],
  ["d6", "pc", "I always | waited | for you.", { gap: 1.5 }],
  ["next", "me", "Next round: | one day | without AI. | Could you?", { gap: 0.8, hold: { 5: 0.3 } }], // the last line is always called "next"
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
  hook: { STOMP: J("a1", 0, 0.12), MOON: J("a1", 6, -0.1), G: J("a2", 0, -0.55), SAY: J("a2", 3, -0.05), NOT: J("a3", 3, 0.05), OPEN: J("a4", 0, -0.35), PARTS: [0, 1, 2, 3, 4].map((k) => J("a4", k, 0.04)), DONE: J("a4", 5, 0.06), PC: J("a5", 0, 0.06), CHAIR: J("a5", 2, 0), TURN: J("a6", 0, 0.05), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  canyon: { IN: J("b1", 0, -0.3), COUNT: J("b1", 2, 0.05), SAY: J("b1", 7), ONE: J("b2", 0, 0.05), UP: J("b2", 1), ALL: J("b2", 4, 0.05), FULL: J("b2", 8, 0.08), OUT: J("b3", 0, -0.35) },
  ask: { IN: J("b3", 0, -0.35), TYPE: J("b3", 0, 0.1), SENT: J("b3", 8, 0.35), SEND: J("b3", 9, 0.02), FAN: J("b3", 10, 0.05), OUT: J("c1", 0, -0.3) },
  how: { IN: J("c1", 0, -0.3), ONE: J("c1", 1, 0.02), YOU: J("c1", 2, -0.05), WHAT: J("c1", 4, 0.03), GO: J("c1", 7, 0.05), HOW: J("c1", 11, 0.04), TERM: J("c2", 1, 0.02), OUT: J("win", 0, -0.35) },
  box: { IN: J("d1", 0, -0.1), PC: J("d1", 0, 0.12), COLOUR: J("d1", 5, 0), DID: J("d2", 1, 0.02), WHO: J("d3", 2, 0), FOLD: J("d4", 0, -0.2), SLAM: J("d4", 2, 0.12), STEPS: [3.6, 5, 6.2].map((k) => J("d4", k)), PEEK: J("d4", 9, 0), CUT: J("d5", 2, 0.05), DOORS: [4, 6, 8].map((k) => J("d5", k, 0.12)), OUT: J("d6", 0, -0.35) },
  wait: { IN: J("d6", 0, -0.35), CAL: J("next", 0, -0.12), DAY: J("next", 3, 0.05), GONE: J("next", 4, 0.1), YOU: J("next", 6, 0) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("d1", 0, -0.1) }, // STANDARD: FLIP lands just after "wins"
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, canyon: K, ask: A, how: W, box: B, wait: Q, verdict: V, button: N } = CUE;
/** The light in the room: 0 = day, 1 = as dark as it gets (the black headline stays readable). It goes down with the evening and with the
 *  closed box; Gamma and the three doors bring it back. The world and the haze behind the progress line both read it */
export const NIGHT = "#B0937F";
export function dusk(T) {
  const s = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2; };
  if (T < I.SLAM + 0.3) return 0.6 * s(H.MOON, H.MOON + 0.55) * (1 - s(H.G + 0.1, H.G + 1.1));
  return s(B.SLAM - 0.1, B.SLAM + 1.1) * (1 - 0.22 * s(B.DOORS[0], B.DOORS[0] + 0.7) - 0.25 * s(B.DOORS[1], B.DOORS[1] + 0.7) - 0.53 * s(B.DOORS[2] + 0.1, B.DOORS[2] + 1.1));
}
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "8 SLIDES", "BY TOMORROW ?", J("a1", 2, -0.05)],
  [J("a2", 0, -0.05), "OR JUST", "1 SENTENCE", H.SAY],
  [J("a4", 0, -0.05), "IT MAKES", "THE OUTLINE", H.PARTS[0], { steps: [[H.PARTS[1], "THE CARDS"], [H.PARTS[2], "THE LAYOUTS"], [H.PARTS[3], "THE IMAGES"], [H.PARTS[4], "THE THEME"], [H.DONE, "ALL 8 SLIDES"]] }],
  [J("a5", 1, -0.05), "WHO GAVE", "THE COMMANDS ?", J("a5", 3, -0.05), { steps: [[H.TURN, "NOBODY"]] }],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "LET'S COUNT", "WHAT YOU SAY", J("b1", 3, -0.05)],
  [J("b2", 0, -0.05), "COMMANDS", "7", K.ONE + 0.45, { steps: [...[14, 21, 28, 35, 42, 49].map((n, i) => [K.ALL + 0.2 + i * (K.FULL - K.ALL - 0.2) / 6, String(n)]), [K.FULL, "56, AT LEAST"]] }],
  [J("b3", 0, -0.05), "NOW SAY IT", "IN 1 SENTENCE", J("b3", 3), { steps: [[A.FAN + 0.3, "8 CARDS"]] }],
  [J("c1", 0, -0.05), "56 COMMANDS", "OR 1 SENTENCE", W.ONE - 0.05],
  [J("c1", 2, -0.05), "YOU: WHAT", "COMPUTER: HOW", J("c1", 8, -0.05)],
  [J("c2", 1, -0.05), "INTENT BASED", "INTERACTION", J("c2", 3, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "NEW AI WINS", J("win", 2, -0.03)],
  [J("d1", 0, -0.05), "WHO PICKED", "THAT COLOUR ?", J("d1", 4, -0.05), { steps: [[B.DID, "THE AI DID"]] }],
  [J("d3", 0, -0.05), "AND WHO", "CHECKED ?", J("d3", 2, -0.05)],
  [J("d4", 1, -0.05), "THE CATCH", "NO WINDOW", B.PEEK],
  [J("d5", 0, -0.05), "DESIGN", "3 DOORS", J("d5", 2, -0.05)],
  [B.DOORS[0] - 0.2, "3 DOORS", "1 UNDERSTAND", B.DOORS[0] - 0.08, { steps: [[B.DOORS[1] - 0.12, "2 CHECK"], [B.DOORS[2] - 0.12, "3 CHANGE"]] }],
  [J("d6", 0, -0.05), "OLD AI", "WAITS FOR YOU", J("d6", 2, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "1 DAY, NO AI", J("next", 2, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["1 SENTENCE", H.SAY, H.SAY, { row: 0 }], ["56", K.FULL, K.FULL, { row: 0 }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI"] }], ["3 DOORS", B.CUT, B.CUT, { row: 0, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  ...hit(H.STOMP, -14), ...row(H.STOMP + 0.12, 0.05, 6, "foley-card-touch", -25), [H.MOON - 0.1, "whoosh-slow-soft", -20], [H.MOON + 0.35, "sting-warm-short", -21],
  [H.G, "shimmer-medium-soft", -19], [H.G + 0.1, "whoosh-slow-medium", -21], [H.SAY, "pop-medium-bubble", -18], [H.NOT, "impact-heavy-firm", -16],
  [H.OPEN, "swish-medium", -20], ...H.PARTS.flatMap((t, i) => [[t, "pop-medium-in", -17], [t, "tone-step-" + (i + 1), -20]]), [H.DONE - 0.12, "whoosh-fast-medium", -20], [H.DONE + 0.05, "appear-burst", -17], ...row(H.DONE + 0.1, 0.05, 8, "foley-card-touch", -22), [H.DONE + 0.5, "notification-success-soft", -18],
  [H.PC, "impact-medium-firm", -15], [H.CHAIR, "impact-heavy-firm", -16], [H.TURN - 0.02, "mechanical-ratchet-light", -19, { len: 0.6 }], [H.TURN + 0.42, "notification-failure-pluck", -18],
  [K.IN + 0.35, "impact-medium-hard", -16], [K.COUNT, "click-button-firm", -14], [K.SAY, "click-button-firm", -16], [K.ONE, "whoosh-medium-medium", -20], [K.UP + 0.05, "foley-wood-slide", -18, { len: 0.7 }], [K.UP + 0.5, "impact-medium-firm", -16], [K.ALL, "transform-grow", -18, { len: 1.6 }], [K.ALL, "whoosh-slow-hard", -21], ...row(K.ALL + 0.2, (K.FULL - K.ALL - 0.2) / 6, 6, "data-tick", -21, 0.6), ...hit(K.FULL, -12, { duck: 2 }), [K.FULL + 0.02, "cinematic-metal-big", -22, { len: 1.1 }],
  [A.IN + 0.1, "whoosh-slow-soft", -19], [A.TYPE, "keyboard-typing-quick-short", -21, { len: 0.9 }], [A.TYPE + 0.95, "keyboard-typing-quick-short", -21, { len: 0.9 }], [A.TYPE + 1.9, "keyboard-typing-quick-short", -21, { len: Math.max(0.2, Math.min(0.9, A.SENT - A.TYPE - 1.9)) }], [A.SEND, "click-mouse-firm", -13], [A.SEND + 0.06, "notification-message-out-clear", -19], [A.FAN - 0.05, "shimmer-short-bright", -19], ...tones(A.FAN + 0.02, 0.08, [1, 1, 2, 2, 3, 3, 4, 5], -21), ...row(A.FAN + 0.02, 0.08, 8, "foley-card-touch", -19),
  [W.IN + 0.4, "impact-heavy-soft", -17], [W.ONE, "impact-light-firm", -16], [W.ONE + 0.02, "tone-ding-high", -20], [W.WHAT, "pop-large-bubble", -16], [W.GO, "swish-medium", -18], [W.GO + 0.35, "mechanical-ratchet-light", -20, { len: 0.8 }], [W.HOW, "pop-large-in", -17], [W.TERM, "impact-medium-hard", -14], [W.TERM + 0.03, "foley-card-touch", -17],
  [B.PC, "impact-medium-firm", -16], [B.COLOUR, "notification-failure-knock", -19], [B.DID, "pop-medium-bubble", -17], [B.FOLD, "zip-out-hard", -20], ...hit(B.SLAM, -11, { duck: 2 }), [B.SLAM + 0.02, "cinematic-slam-big", -16, { len: 1.3 }], ...B.STEPS.map((t) => [t, "foley-wood-touch", -16]), [B.PEEK, "impact-light-hard", -17], [B.PEEK + 0.38, "impact-light-hard", -18],
  [B.CUT, "writing-marker-draw", -18, { len: 0.7 }], ...B.DOORS.flatMap((t, i) => [[t - 0.08, "mechanical-latch-heavy", -15], [t + 0.02, "whoosh-slow-soft", -20], [t + 0.12, "shimmer-medium-soft", -19 + i], [t + 0.1, "tone-step-" + (1 + 2 * i), -18]]), [B.DOORS[2] + 0.55, "sting-warm-short", -17],
  [Q.IN + 0.4, "impact-heavy-soft", -19], [Q.CAL, "impact-heavy-hard", -14], [Q.CAL + 0.03, "props-page-turn", -17], [Q.DAY, "impact-medium-firm", -17], ...row(Q.GONE, 0.1, 3, "pop-medium-out", -18), [Q.GONE + 0.3, "digital-power-down", -20], [Q.YOU, "notification-failure-pluck", -20],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
