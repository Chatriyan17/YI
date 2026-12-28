// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: forty onions"; // for the file only, no section number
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
  ["a1", "robot", "Your shopping | is here!", { gap: 0.4 }],
  ["a2", "kb", "Forty onions?!", { gap: 0.45 }],
  ["a3", "robot", "You bought forty | in March. | So I bought | forty more!", { gap: 1.0 }],
  ["a4", "swiggy", "March was | a party.", { gap: 0.4 }],
  ["a5", "robot", "You're welcome!", { gap: 0.55 }],
  ["a6", "pc", "And who | said yes?", { gap: 0.95 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 1.45, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["s1", "me", "Four steps. | The service: | a week of food, | at home.", { gap: 0.7 }],
  ["s2", "kb", "The work: | remember, | search, | tap.", { gap: 0.25 }],
  ["s3", "me", "The AI sees | when the milk | runs out. | It reads | your list. | It finds flour | without gluten.", { gap: 0.85 }],
  ["s4", "robot", "And I buy | everything!", { gap: 0.4 }],
  ["s5", "me", "Not yet. | Step four, | the design: | show why | it's in | the basket.", { gap: 0.3 }],
  ["s6", "me", "If it's wrong: | one tap, | and it's gone.", { gap: 0.45 }],
  ["s7", "pc", "And before | you pay: | Are you sure?", { gap: 0.75, hold: { 3: 0.1 } }],
  ["j1", "gpt", "Nobody likes | that question.", { gap: 0.6 }],
  ["j2", "pc", "Nobody likes | forty onions.", { gap: 0.35 }],
  ["win", "me", "One question, | in the right place. | Old AI | wins.", { gap: 1.0, hold: { 5: 0.3 } }],
  ["l1", "me", "So the AI fills | the basket, | and you | say yes.", { gap: 1.55 }],
  ["l2", "robot", "Onion soup?", { gap: 1.1 }],
  ["next", "me", "Next round: | we open | three heads. | Yours too.", { gap: 0.95 }], // the last line is always called "next"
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
  hook: { ROLL: J("a2", 0, -0.1), COUNT: J("a2", 0, 0.1), CAL: J("a3", 1, 0.05), MORE: J("a3", 9, 0.05), SW: J("a4", 0, 0.1), TURN: J("a4", 2, 0.05), BOW: J("a5", 0), LAST: J("a5", -1, 0.12), PC: J("a6", 0, -0.45), FALL: J("a6", -1, 0.12), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("s1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  kitchen: { IN: J("s1", 0, -0.3), OPEN: J("s1", 2, 0), CARTON: J("s1", 6, 0.05), KB: J("s2", 0, -0.1), JOBS: [2, 3, 4].map((k) => J("s2", k, 0.05)), OUT: J("s3", 0, -0.22) },
  three: { IN: J("s3", 0, -0.22), MILK: J("s3", 2, 0.05), BELL: J("s3", 7, 0.05), LIST: J("s3", 8, -0.1), LIFT: J("s3", 9, 0.05), FLOUR: J("s3", 12, -0.1), FIND: J("s3", 15, 0.05), OUT: J("s4", 0, -0.2) },
  till: { IN: J("s4", 0, -0.2), RUSH: J("s4", 0, 0.15), HOLD: J("s5", 1, 0.05), TAGS: [J("s5", 6, 0.05), J("s5", 8, 0.0), J("s5", 10, 0.05)], TAP: J("s6", 4, 0.05), GONE: J("s6", 7, 0.05), RUN: J("s7", 0, 0.1), SLAM: J("s7", 4, 0.1), GPT: J("j1", 0, -0.35), SIGH: J("j1", 3, 0.05), PC: J("j2", 0, -0.3), NUDGE: J("j2", 2, 0.05), ONE: J("win", 0), OUT: J("win", 6, -0.35) },
  verdict: { IN: J("win", 6, -0.35), WIN: J("win", 6, 0.1), FLIP: J("win", 8, 0.45), OUT: J("l1", 0, -0.1) }, // STANDARD: FLIP lands just after "wins"
  home: { IN: J("l1", 0, -0.1), TAGS: [J("l1", 3, 0.0), J("l1", 4, 0.0), J("l1", 5, 0.0)], YES: J("l1", 8, 0.1), UP: J("l1", 8, 0.35), DOOR: J("l1", 8, 0.5), POT: J("l2", 0, -0.1), OUT: J("next", 0, -0.1) },
  heads: { IN: J("next", 0, -0.1), HEADS: [J("next", 2, 0), J("next", 3, 0), J("next", 4, 0.05)], PULL: J("next", 6, 0) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, kitchen: K, three: A3, till: B, verdict: V, home: M, heads: Q, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "THE AI", "WENT SHOPPING", 0.35],
  [J("a2", 0, -0.05), "ONIONS", "4", H.COUNT, { steps: [[H.COUNT + 0.3, "11"], [H.COUNT + 0.62, "19"], [H.COUNT + 0.95, "28"], [H.COUNT + 1.3, "36"], [H.COUNT + 1.65, "39"]] }],
  [J("a3", 5, -0.05), "MARCH: 40", "NOW: 40 MORE", J("a3", 8, -0.05)],
  [J("a4", 0, -0.05), "MARCH WAS", "A PARTY", J("a4", 2, -0.05)],
  [J("a5", 0, -0.05), "ONIONS", "39", J("a5", 0, 0), { steps: [[H.LAST, "40"]] }],
  [J("a6", 0, -0.05), "WHO", "SAID YES ?", J("a6", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("s1", 0, -0.05), "1 SERVICE", "FOOD AT HOME", J("s1", 4, -0.05)],
  [J("s2", 0, -0.05), "2 THE WORK", "REMEMBER", K.JOBS[0] - 0.05, { steps: [[K.JOBS[1] - 0.05, "SEARCH"], [K.JOBS[2] - 0.05, "TAP"]] }],
  [J("s3", 0, -0.05), "3 WHAT AI", "SEES", A3.MILK - 0.05, { steps: [[A3.LIFT - 0.05, "READS"], [J("s3", 13, -0.05), "FINDS"]] }],
  [J("s4", 0, -0.05), "THE ROBOT", "BUYS IT ALL", J("s4", 2, -0.05)],
  [J("s5", 0, -0.05), "4 DESIGN", "NOT YET", J("s5", 1, -0.05), { steps: [[B.TAGS[0] - 0.05, "SHOW WHY"]] }],
  [J("s6", 0, -0.05), "WRONG ?", "1 TAP", B.TAP - 0.1, { steps: [[B.GONE, "GONE"]] }],
  [J("s7", 0, -0.05), "BEFORE", "YOU PAY", J("s7", 2, -0.05)],
  [B.SLAM - 0.36, null],
  [B.SLAM + 0.05, "ASK ONCE", "BEFORE YOU PAY", B.SLAM + 0.3],
  [J("j1", 0, -0.05), "NOBODY LIKES", "THAT QUESTION", J("j1", 2, -0.05)],
  [J("j2", 0, -0.05), "NOBODY LIKES", "40 ONIONS", J("j2", 2, -0.05)],
  [J("win", 0, -0.05), "1 QUESTION", "0 ONIONS", J("win", 2, -0.05)],
  [J("win", 6, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 8, -0.03)],
  [J("l1", 0, -0.05), "AI FILLS IT", "YOU SAY YES", J("l1", 6, -0.05)],
  [M.UP + 0.02, null],
  [M.UP + 0.36, "AI FILLS IT", "YOU SAY YES", M.UP + 0.44],
  [J("l2", 0, -0.05), "LEFTOVERS ?", "ONION SOUP", J("l2", 1, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "3 HEADS", J("next", 4, -0.05), { steps: [[J("next", 6, -0.05), "YOURS TOO"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["40 ONIONS", H.LAST, H.LAST, { row: 0 }],
  ["WHO SAID YES ?", B.SLAM, J("a6", -1), { row: 1, open: 1, side: -1, becomes: [B.SLAM + 0.15, "ASK ONCE"] }],
  ["SHOW WHY", B.TAGS[0], B.TAGS[0], { row: 0, side: -1 }], ["OLD AI", V.FLIP, V.FLIP + 0.1, { row: 0, side: -1 }],
  ["YOU SAY YES", M.YES, M.YES, { row: 1, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  [0.1, "props-doorbell", -19], [0.35, "foley-wood-slide", -20], [0.5, "impact-light-firm", -21],
  [H.ROLL, "bass-rumble-medium", -19], [H.ROLL + 0.1, "foley-wood-slide", -19], ...Array.from({ length: 15 }, (_, i) => [H.ROLL + 0.25 + 0.13 * i + 0.05 * Math.sin(i * 2.4), i % 3 ? "impact-medium-soft" : "impact-heavy-soft", -19 + (i % 4)]), ...row(H.COUNT, 0.32, 6, "data-tick", -16),
  [H.CAL, "foley-paper-touch", -16], [H.CAL + 0.05, "impact-light-firm", -18], [H.MORE, "pop-large-in", -18], [H.SW, "impact-medium-firm", -17], [H.TURN, "props-page-turn", -13], [H.TURN + 0.3, "celebration-popper", -20], [H.BOW, "mechanical-ratchet-light", -19],
  [H.LAST - 0.5, "faller-1s-soft", -24, { len: 0.5 }], [H.LAST, "impact-heavy-firm", -13], [H.LAST, "impact-medium-hard", -15], [H.LAST + 0.03, "pop-large-bubble", -16], [H.PC, "foley-wood-slide", -17], [H.PC + 0.35, "impact-heavy-firm", -15], ...[0.28, 0.5, 0.68].map((d, i) => [H.FALL + d, "impact-medium-soft", -17 - i]), [H.FALL + 0.75, "foley-wood-slide", -22],
  [K.IN + 0.15, "whoosh-medium-hard", -19], [K.OPEN, "mechanical-latch-heavy", -16], [K.OPEN + 0.05, "whoosh-slow-medium", -20], [K.CARTON, "foley-plastic-touch", -15], [K.CARTON, "impact-light-hard", -17], [K.KB, "keyboard-space-firm", -17], ...K.JOBS.flatMap((t, i) => [[t, "impact-heavy-firm", -15], [t, "click-toggle-on-firm", -16], [t, "tone-step-" + (i + 1), -18]]), ...row(K.JOBS[2] + 0.22, 0.2, 3, "click-toggle-on-firm", -19),
  [A3.IN + 0.15, "whoosh-medium-hard", -19], [A3.MILK, "transform-empty", -19], ...row(A3.BELL, 0.16, 3, "tone-ding-high", -17), [A3.LIST, "whoosh-medium-medium", -19], [A3.LIFT, "digital-scan-subtle", -18], ...row(A3.LIFT + 0.12, 0.13, 5, "pop-small-in", -18), [A3.FLOUR, "whoosh-medium-medium", -19], [A3.FIND, "foley-fabric-slide", -17], [A3.FIND + 0.3, "impact-medium-firm", -16], [A3.FIND + 0.34, "notification-success-warm", -19],
  [B.IN + 0.15, "whoosh-medium-hard", -18], ...row(B.RUSH, 0.13, 6, "impact-light-firm", -20), [B.RUSH, "foley-plastic-slide", -18], [B.HOLD, "mechanical-ratchet-heavy", -16], [B.HOLD, "impact-medium-hard", -16], ...B.TAGS.flatMap((t, i) => [[t - 0.1, "swish-hard", -20], [t, "foley-card-touch", -14], [t, "pop-medium-in", -17], [t + 0.02, i < 2 ? "tone-step-" + (i + 2) : "notification-failure-knock", -17]]),
  [B.TAP, "click-mouse-firm", -12], [B.TAP + 0.06, "mechanical-latch-heavy", -14], [B.TAP + 0.14, "faller-1s-strong", -19], ...row(B.TAP + 0.3, 0.09, 6, "impact-medium-soft", -20, -1), [B.GONE + 0.08, "impact-heavy-hard", -13], [B.GONE + 0.08, "cinematic-metal-big", -19, { len: 0.8 }], [B.GONE + 0.3, "notification-success-warm", -19],
  ...row(B.RUN, 0.13, 5, "impact-light-firm", -21), [B.SLAM - 0.3, "whoosh-medium-hard", -16], ...hit(B.SLAM, -11, { duck: 2 }), [B.SLAM, "cinematic-slam-big", -15, { len: 1.4 }], [B.SLAM + 0.02, "cinematic-metal-big", -17, { len: 1.1 }], [B.SLAM + 0.2, "impact-heavy-firm", -15],
  [B.GPT + 0.3, "impact-medium-firm", -17], [B.SIGH, "transform-deflate", -19], [B.PC + 0.05, "impact-heavy-firm", -15], [B.NUDGE, "impact-medium-soft", -16], [B.NUDGE + 0.1, "foley-wood-slide", -19], [J("j2", -1, 0.55), "impact-light-soft", -17], [B.ONE + 0.1, "whoosh-medium-medium", -20],
  [M.IN + 0.15, "whoosh-medium-hard", -19], ...M.TAGS.flatMap((t, i) => [[t, "foley-card-touch", -15], [t, "tone-step-" + (i + 1), -18]]), [M.YES, "click-mouse-firm", -12], [M.YES, "impact-heavy-hard", -13], [M.YES + 0.03, "notification-success-flourish", -15], [M.UP, "mechanical-slider-heavy", -15], [M.DOOR, "whoosh-slow-soft", -21], [M.DOOR + 0.35, "foley-plastic-slide", -20], [M.POT, "props-shop-bell", -20, { len: 0.9 }], [M.POT + 0.1, "impact-medium-firm", -17], [M.POT + 0.5, "props-drip", -19],
  [Q.IN + 0.15, "whoosh-medium-hard", -19], ...Q.HEADS.flatMap((t, i) => [[t, "impact-heavy-firm", -16], [t, "tone-step-" + (i + 1), -16]]), [Q.PULL, "foley-fabric-slide", -14], [Q.PULL + 0.1, "riser-1s-soft", -21],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
