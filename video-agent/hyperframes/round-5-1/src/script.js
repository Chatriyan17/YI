// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: four steps"; // for the file only, no section number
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
  ["a1", "gpt", "Put AI | in the | electricity bill. | Ten seconds!", { gap: 0.4 }],
  ["a2", "gamma", "A chatbot!", { gap: 0.45 }],
  ["a3", "kb", "A robot!", { gap: 0.45 }],
  ["a4", "gpt", "A robot | with a | chatbot!", { gap: 0.4 }],
  ["a5", "pc", "Random. | All of it.", { gap: 1.35, hold: { 0: 0.15 } }],
  ["a6", "claude", "So what | comes first?", { gap: 0.4 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.55, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["s1", "me", "Four steps. | One: | take a | service. | You want | the bill paid.", { gap: 0.8, hold: { 1: 0.35, 5: 0.4 } }],
  ["s2", "me", "Two: | find | the work.", { gap: 0.95 }],
  ["w", "kb", "Remember | the date. | Type in | the number.", { gap: 0.4, hold: { 2: 0.5 } }],
  ["s3", "me", "Three: | decide where | AI makes | it better.", { gap: 0.85 }],
  ["t", "claude", "It remembers | the date. | It reads | the bill. | You check it.", { gap: 0.4, hold: { 3: 0.45, 7: 0.45 } }],
  ["k", "me", "Lighter, | even with | the checking? | Keep it.", { gap: 0.75, hold: { 4: 0.45 } }],
  ["s4", "me", "Four: | design it, | so people | can find it, | use it | and trust it.", { gap: 0.7, hold: { 2: 0.2, 7: 0.3, 9: 0.3 } }],
  ["fw", "me", "That's | the framework.", { gap: 0.8 }],
  ["r1", "pc", "We found | the work.", { gap: 0.95 }],
  ["r2", "claude", "We took | it away.", { gap: 0.3 }],
  ["r3", "me", "And you | design it. | This round | goes to you.", { gap: 0.45, hold: { 3: 0.45 } }],
  ["g", "gamma", "And my | chatbot?", { gap: 1.45 }],
  ["l", "me", "Always | start with | the service. | Never | with the AI.", { gap: 1.05, hold: { 4: 0.35 } }],
  ["next", "me", "Next round: | Gamma goes | through | all four. | Will it pass?", { gap: 1.1, hold: { 6: 0.65 } }], // the last line is always called "next"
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
  // ten seconds: every shout throws one more thing at the bill; then it all comes down
  hook: { START: 0.15, CHAT: J("a2", 1, 0.12), KB: J("a3", 0, -0.05), BOT: J("a3", 1, 0.12), BOTH: J("a4", 3, 0.12), DROP: J("a5", 0, -0.75), PC: J("a5", 0, 0.05), CLAUDE: J("a6", 0, -0.1), PICK: J("a6", 2, 0.05), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("s1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the staircase stays from here to the end. UP = when each step has risen to its full height
  stairs: { IN: J("s1", 0, -0.3), UP: [J("s1", 2, 0.3), J("s2", 0, 0.3), J("s3", 0, 0.3), J("s4", 0, 0.3)] },
  one: { FOLD: J("s1", 6, 0), CATCH: J("s1", 10, 0.1) },
  two: { KB: J("s2", 2, 0.05), DATE: J("w", 2, 0.12), TYPE: J("w", 6, 0.12) },
  three: { CLAUDE: J("s3", 3, 0.08), DATE: J("t", 0, 0.05), RING: J("t", 3, 0.1), READ: J("t", 4, 0.05), SCAN: J("t", 5, 0.1), CHECK: J("t", 9, 0.14) },
  weigh: { IN: J("k", 0, -0.55), LOAD: J("k", 0, 0.1), CHECK: J("k", 4, 0.1), KEEP: J("k", 5, 0.12), OUT: J("s4", 0, -0.45) },
  four: { PUT: [J("s4", 6, 0.1), J("s4", 8, 0.1), J("s4", 11, 0.1)] },
  all: { IN: J("fw", 0, -0.35), CARD: J("fw", 2, 0.05), PC: J("r1", 0, -0.45), BOARD: J("r1", 0, -0.35), KICK: J("r2", 1, 0.1), YOU: J("r3", 1, 0.05), FLY: J("r3", 4, -0.25), CUP: J("r3", 8, 0.28), OUT: J("g", 0, -0.55) },
  chat: { IN: J("g", 0, -0.55), HAND: J("g", 0, 0), TRY: J("l", 0, -0.55), ONE: J("l", 4, 0.05), NEVER: J("l", 5, 0.05), TWO: J("l", 7, 0.05), THREE: J("l", -1, 0.35) },
  gate: { IN: J("next", 0, -0.4), GAMMA: J("next", 2, 0.05), LIT: [0, 1, 2, 3].map((i) => J("next", 5, 0) + 0.27 * i), ASK: J("next", 7) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, stairs: S, one: A1, two: A2, three: A3, weigh: W, four: A4, all: F, chat: G, gate: Q, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "ADD AI", "10 SECONDS", J("a1", 6, -0.05)],
  [J("a2", 0, -0.05), "ADD AI", "A CHATBOT", J("a2", 1, -0.05), { steps: [[J("a3", 1, -0.05), "A ROBOT"], [J("a4", 3, -0.05), "ROBOT + CHAT"]] }],
  [J("a5", 0, -0.05), "ALL OF IT", "RANDOM", J("a5", 1, -0.05)],
  [J("a6", 0, -0.05), "WHAT COMES", "FIRST ?", J("a6", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("s1", 0, -0.05), "4 STEPS", "1 SERVICE", J("s1", 5, -0.05)],
  [J("s2", 0, -0.05), "4 STEPS", "2 WORK", J("s2", 3, -0.05)],
  [J("s3", 0, -0.05), "4 STEPS", "3 AI", J("s3", 3, -0.05)],
  [J("t", 8, -0.05), "YOU", "CHECK IT", J("t", 9, -0.05)],
  [J("k", 0, -0.05), "LIGHTER ?", "+ CHECKING", J("k", 1, -0.05), { steps: [[W.KEEP - 0.08, "KEEP IT"]] }],
  [J("s4", 0, -0.05), "4 DESIGN", "SO PEOPLE", J("s4", 3, -0.05), { steps: [[A4.PUT[0] - 0.12, "FIND IT"], [A4.PUT[1] - 0.12, "USE IT"], [A4.PUT[2] - 0.12, "TRUST IT"]] }],
  [J("fw", 0, -0.05), "4 STEPS", "THE FRAMEWORK", J("fw", 1, -0.05)],
  [J("r1", 0, -0.05), "OLD AI", "FOUND IT", J("r1", 1, -0.05)],
  [J("r2", 0, -0.05), "NEW AI", "TOOK IT AWAY", J("r2", 1, -0.05)],
  [J("r3", 0, -0.05), "YOU", "DESIGN IT", J("r3", 2, -0.05), { steps: [[F.CUP - 0.05, "WIN"]] }],
  [J("g", 0, -0.05), "BUT MY", "CHATBOT ?", J("g", 2, -0.05)],
  [J("l", 0, -0.05), "START WITH", "THE SERVICE", J("l", 3, -0.05)],
  [J("l", 5, -0.05), "NEVER", "WITH THE AI", J("l", 6, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "GAMMA: 4 STEPS", J("next", 2, -0.05), { steps: [[J("next", 7, -0.05), "WILL IT PASS ?"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["FIRST ?", S.UP[0], J("a6", 2), { row: 1, open: 1, side: -1, becomes: [S.UP[0] + 0.1, "SERVICE"] }],
  ["WORK", S.UP[1], S.UP[1], { row: 0 }], ["AI", S.UP[2], S.UP[2], { row: 1 }], ["DESIGN", S.UP[3], S.UP[3], { row: 0 }],
  ["YOU", F.CUP, F.CUP, { row: 1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
const thud = (t, v = -12) => [...hit(t, v, { duck: 1 }), [t, "impact-heavy-firm", v - 2], [t - 0.42, "mechanical-slider-heavy", -21, { len: 0.42 }]];
export const SFX = [
  ...Array.from({ length: 6 }, (_, i) => [0.35 + i * 0.5, "click-tap-firm", -23]), [H.START + 0.3, "pop-medium-bubble", -20], [J("a1", 7), "tone-ding-high", -19],
  [H.CHAT - 0.1, "whoosh-fast-hard", -20], [H.CHAT, "impact-heavy-firm", -15], [H.CHAT + 0.03, "pop-large-in", -17], [H.KB, "keyboard-space-firm", -18], [H.BOT - 0.1, "whoosh-fast-hard", -20], [H.BOT, "impact-heavy-hard", -14], [H.BOT, "cinematic-metal-big", -21, { len: 0.8 }], [H.BOTH - 0.1, "whoosh-fast-hard", -19], ...hit(H.BOTH, -12), [H.BOTH + 0.03, "pop-large-in", -17], ...row(H.BOTH + 0.4, 0.22, 3, "click-toggle-on-firm", -20),
  [H.DROP, "foley-paper-touch", -15], [H.DROP + 0.02, "whoosh-medium-hard", -18], ...hit(H.DROP + 0.34, -12), [H.DROP + 0.42, "impact-heavy-firm", -16], [H.DROP + 0.62, "cinematic-metal-big", -21, { len: 0.8 }], [H.PC, "impact-heavy-firm", -16], [H.CLAUDE + 0.05, "impact-medium-firm", -18], [H.PICK, "money-coin-spin", -22], [H.PICK, "pop-small-in", -20],
  ...S.UP.flatMap((t, i) => [...thud(t, -13 + 0.4 * i), [t + 0.05, "tone-step-" + (i + 1), -16]]),
  [A1.FOLD, "foley-paper-touch", -15], [A1.FOLD + 0.1, "whoosh-medium-medium", -19], [A1.CATCH, "pop-medium-in", -16], [A1.CATCH, "notification-success-warm", -19],
  [A2.KB, "keyboard-space-firm", -17], ...[A2.DATE, A2.TYPE].flatMap((t, i) => [[t - 0.12, "whoosh-fast-hard", -19], ...hit(t, -13 + i), [t, "cinematic-metal-big", -19, { len: 0.9 }]]),
  [A3.CLAUDE, "impact-medium-firm", -17], [A3.DATE, "whoosh-medium-medium", -18], [A3.RING - 0.12, "transform-stretch", -21], ...row(A3.RING, 0.16, 3, "tone-ding-high", -17), [A3.READ, "whoosh-medium-medium", -18], [A3.SCAN, "shimmer-short-soft", -18], [A3.CHECK, "impact-light-firm", -15], [A3.CHECK, "pop-small-in", -17],
  [W.IN + 0.15, "whoosh-medium-hard", -19], [W.LOAD, "impact-heavy-hard", -14], [W.LOAD, "cinematic-metal-big", -20, { len: 0.9 }], [W.CHECK, "impact-light-firm", -15], [W.CHECK + 0.05, "tone-step-3", -19], ...hit(W.KEEP, -13), [W.KEEP + 0.05, "notification-success-warm", -17],
  ...A4.PUT.flatMap((t, i) => [[t - 0.16, "whoosh-fast-hard", -21], [t, "click-toggle-on-firm", -14], [t, "impact-medium-firm", -17], [t + 0.03, "tone-step-" + [1, 3, 5][i], -16]]),
  [F.IN + 0.1, "whoosh-medium-hard", -18], ...hit(F.CARD, -14), [F.CARD + 0.05, "sting-bright-short", -16], [F.PC, "impact-heavy-firm", -16], [F.BOARD + 0.2, "whoosh-medium-medium", -20], [F.KICK, "impact-medium-hard", -16], ...row(F.KICK + 0.5, 0.17, 2, "impact-heavy-firm", -16), [F.YOU, "impact-medium-firm", -18], [F.FLY, "riser-1s-soft", -20, { stop: F.CUP - F.FLY }], ...row(F.FLY + 0.35, 0.3, 2, "whoosh-fast-hard", -19), ...hit(F.CUP, -11, { duck: 2 }), [F.CUP + 0.03, "celebration-popper", -15], [F.CUP + 0.08, "notification-success-fanfare", -14], [F.CUP + 0.15, "celebration-confetti", -24],
  [G.IN + 0.1, "whoosh-medium-hard", -19], [G.HAND, "pop-medium-bubble", -17], [G.TRY - 0.1, "whoosh-fast-hard", -19], [G.TRY + 0.28, "impact-heavy-firm", -14], [G.TRY + 0.42, "transform-stretch", -20], [G.TRY + 0.95, "impact-medium-firm", -17], ...[G.ONE, G.TWO, G.THREE].flatMap((t, i) => [[t, "impact-medium-hard", -16], [t, "tone-step-" + (i + 1), -17]]),
  [Q.IN + 0.1, "whoosh-medium-hard", -19], [Q.GAMMA, "impact-medium-firm", -17], ...Q.LIT.flatMap((t, i) => [[t, "click-toggle-on-firm", -15], [t, "tone-step-" + (i + 1), -14]]), [Q.ASK + 0.1, "notification-attention-soft", -17],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...BUTTON_SOUNDS,
];
