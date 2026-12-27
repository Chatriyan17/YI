// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: one switch"; // for the file only, no section number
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
  ["a1", "kb", "Here's | your outline.", { gap: 0.45 }],
  ["a2", "gpt", "It's | empty.", { gap: 0.45 }],
  ["a3", "kb", "You | fill it in. | That's | called work.", { gap: 0.55, hold: { 3: 0.25 } }],
  ["a4", "gamma", "Or flip | the switch.", { gap: 0.55 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.4, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "One service: | make | the outline. | AI off. | What's left | for you?", { gap: 0.75, hold: { 4: 0.2, 6: 0.25 } }],
  ["b2", "kb", "Think | what goes on | every slide. | Type | every heading. | Decide | the split.", { gap: 0.3 }],
  ["b3", "me", "Three jobs. | AI on.", { gap: 0.45, hold: { 1: 0.6 } }],
  ["b4", "gamma", "Written. | Split. | Eight cards.", { gap: 0.95, hold: { 0: 0.15, 1: 0.1 } }],
  ["b5", "me", "Zero | of three.", { gap: 0.35 }],
  ["c1", "ppt", "But | customising | is mine! | Fonts, | backgrounds, | alignment, | templates!", { gap: 1.15, hold: { 3: 0.2 } }],
  ["c2", "gamma", "\"Make this | a timeline.\" | Done.", { gap: 1.5, hold: { 3: 0.3 } }],
  ["c3", "ppt", "That was | my best | template.", { gap: 0.85 }],
  ["d1", "me", "Off, | you operate | every option. | On, | you say | what you mean.", { gap: 1.25, hold: { 4: 0.25 } }],
  ["d2", "me", "The service | never changed. | Who does | the work did.", { gap: 0.4, hold: { 3: 0.15 } }],
  ["win", "me", "New AI | wins.", { gap: 0.6 }],
  ["e1", "me", "When you design | with AI, | ask one thing: | what's left | for the human?", { gap: 1.6, hold: { 7: 0.15 } }],
  ["e2", "pc", "And if | I hate | the timeline?", { gap: 0.85 }],
  ["next", "me", "Good question. | That's the | next round.", { gap: 0.5 }], // the last line is always called "next"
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
  hook: { ECHO: J("a2", 1, 0.05), PEEK: J("a2", 0, -0.12), FILL: Array.from({ length: 8 }, (_, i) => J("a3", 0, 0.05) + (i / 7) * (J("a3", 6) - J("a3", 0, 0.05))), WORK: J("a3", 6, 0.12), SW: J("a4", 0, 0.1), LEAN: J("a4", 3, 0.05), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  room: { IN: J("b1", 0, -0.3), SIGN: J("b1", 4, 0.05), OFF0: J("b1", 6, 0.05), YOURS: J("b1", 7, -0.05), JOBS: [J("b2", 0, 0.12), J("b2", 6, 0.08), J("b2", 11, 0.08)], RUN: J("b3", 1, 0.1), ON: J("b3", -1, 0.12), WRITE: J("b4", 0), SPLIT: J("b4", 1, 0.05), EIGHT: J("b4", 2), ZERO: J("b5", 0, 0.05) },
  wall: { OFF: J("c1", 0, -0.4), GO: J("c1", 3, -0.05), OPT: [4, 5, 6, 7].map((k) => J("c1", k, 0.04)), RUN: J("c1", -1, 0.12), ON: J("c2", 0, -0.62), TYPE: J("c2", 0, 0.02), SEND: J("c2", 3, 0.42), DONE: J("c2", 4, 0.03), BOX: J("c3", 0, -0.3), IN: J("c3", 1), LID: J("c3", -1, 0.28), OUT: J("d1", 0, -0.35) },
  twin: { IN: J("d1", 0, -0.35), OFF: J("d1", 0, 0.05), ON: J("d1", 5, 0.05), SAY: J("d1", 7), SAME: J("d2", 1, 0.05), WHO: J("d2", 4, -0.02), WORK: J("d2", 7, 0.05), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("e1", 0, -0.1) }, // STANDARD: FLIP lands just after "wins"
  chair: { IN: J("e1", 0, -0.1), ASK: J("e1", 5), LEFT: J("e1", 8, 0.02), HUMAN: J("e1", 12, 0.05), OUT: J("e2", 0, -0.35) },
  undo: { IN: J("e2", 0, -0.35), HATE: J("e2", 3, 0.05), CRACK: J("next", 0, 0.05), KEY: J("next", 4, 0.06), OUT: CTA0 },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, room: R, wall: Q, twin: X, verdict: V, chair: Y, undo: U, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "OUTLINE", "8 EMPTY BOXES", J("a1", 1, 0.1)],
  [J("a2", 0, -0.05), "INSIDE", "NOTHING", J("a2", 1, -0.03)],
  [J("a3", 0, -0.05), "YOUR JOB", "FILL IT IN", J("a3", 1, -0.05)],
  [J("a4", 0, -0.05), "ONE SWITCH", "FLIP IT", J("a4", 3, -0.03)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "1 SERVICE", "THE OUTLINE", J("b1", 3, -0.05)],
  [J("b1", 5, -0.05), "AI: OFF", "WHAT'S LEFT ?", J("b1", 7, -0.05)],
  [R.JOBS[0] - 0.1, "JOBS LEFT", "1", R.JOBS[0], { steps: [[R.JOBS[1], "2"], [R.JOBS[2], "3"]] }],
  [R.ON, "AI: ON", "WRITTEN", R.WRITE, { steps: [[R.SPLIT, "SPLIT"], [R.EIGHT, "8 CARDS"]] }],
  [J("b5", 0, -0.05), "JOBS LEFT", "0 OF 3", J("b5", 0, 0.2)],
  [Q.OFF, "AI: OFF", "ALL BY HAND", J("c1", 1)],
  [Q.ON, "AI: ON", "JUST SAY IT", J("c2", 0)],
  [J("c3", 0, -0.05), "BYE BYE", "BEST TEMPLATE", J("c3", 3, -0.05)],
  [J("d1", 0, -0.05), "OFF", "YOU OPERATE", J("d1", 2, -0.05)],
  [J("d1", 5, -0.05), "ON", "YOU SAY IT", J("d1", 7, -0.05)],
  [J("d2", 0, -0.05), "SAME SERVICE", "NEW WORKER", J("d2", 4, -0.03)],
  [J("win", 0, -0.05), "THIS ROUND", "NEW AI WINS", J("win", 2, -0.03)],
  [J("e1", 0, -0.05), "DESIGNERS", "ASK ONE THING", J("e1", 5, -0.05)],
  [J("e1", 8, -0.05), "WHAT'S LEFT", "FOR THE HUMAN ?", J("e1", 10, -0.05)],
  [J("e2", 0, -0.05), "THE TIMELINE", "I HATE IT", J("e2", 2, -0.03)],
  [J("next", 0, -0.05), "NEXT ROUND", "WHO DECIDES ?", J("next", 4, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["OFF: 3 JOBS", R.JOBS[2], R.JOBS[2], { row: 0, side: -1 }], ["ON: 0 JOBS", R.ZERO, R.ZERO, { row: 1 }], ["SAME SERVICE", X.SAME, X.SAME, { row: 0, side: -1 }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI"] }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
];

/** STANDARD: the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
// helpers: a row of the same sound, a rising scale, a big hit
export const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
export const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
const clack = (t, d = 0) => [[t, "mechanical-latch-heavy", -12 + d], [t, "impact-heavy-hard", -13 + d], [t + 0.01, "keyboard-space-firm", -14 + d]];
/** STANDARD sounds: the doors, the host's titles, the verdict, the button */
const DOOR_SOUNDS = [[H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }], [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18]];
const TITLE_SOUNDS = [[C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17], [C.GO + 0.15, "whoosh-medium-hard", -19]];
const VERDICT_SOUNDS = [[V.IN + 0.15, "whoosh-medium-hard", -19], [V.WIN + 0.06, "impact-medium-firm", -18], [V.FLIP - 0.28, "whoosh-fast-hard", -19], ...hit(V.FLIP, -13, { duck: 2 }), [V.FLIP, "foley-card-touch", -16], [V.FLIP + 0.03, "celebration-popper", -16], [V.FLIP + 0.3, "impact-heavy-firm", -15], [V.FLIP + 0.32, "notification-success-fanfare", -14], [V.FLIP + 0.4, "celebration-confetti", -25]];
const BUTTON_SOUNDS = [[N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
export const SFX = [
  // hook: the boxes hop, a look inside, the tower on your head, the switch
  [0.12, "impact-heavy-firm", -17], ...row(0.3, 0.09, 8, "pop-small-in", -23), [H.PEEK, "impact-medium-firm", -18], ...row(H.ECHO, 0.24, 3, "pop-medium-bubble", -18, -3),
  ...H.FILL.map((t, i) => [t, "impact-medium-firm", -21 + i * 0.6]), ...tones(H.FILL[0], (H.FILL[7] - H.FILL[0]) / 7, [1, 2, 3, 4, 5, 6, 7, 8], -24), [H.WORK, "impact-heavy-firm", -15],
  [H.SW - 0.16, "whoosh-fast-hard", -18], ...hit(H.SW, -12), [H.LEAN, "pop-large-in", -20],
  // the room: a sign, three jobs, the switch, the light, the outline
  [R.SIGN, "impact-medium-hard", -17], [R.OFF0, "mechanical-latch-heavy", -17], ...row(R.OFF0 + 0.05, 0.04, 6, "pop-small-in", -25),
  ...R.JOBS.flatMap((t, i) => [[t, "impact-heavy-hard", -15 + i], [t, "tone-step-" + (3 - i), -21]]), [R.ON - 0.55, "whoosh-medium-hard", -19], ...clack(R.ON), [R.ON + 0.12, "riser-1s-soft", -21, { len: 0.9 }],
  [R.WRITE, "keyboard-typing-quick-short", -19, { len: 0.9 }], [R.WRITE + 0.1, "whoosh-medium-hard", -21], [R.SPLIT, "impact-medium-firm", -18], ...tones(R.EIGHT, 0.06, [1, 2, 3, 4, 5, 6, 7, 8], -21), [R.ZERO + 0.05, "tone-ding-high", -17], [R.ZERO + 0.05, "impact-heavy-firm", -17],
  // PowerPoint's wall, the sentence, the template
  [Q.OFF - 0.14, "whoosh-fast-hard", -18], ...hit(Q.OFF, -13), ...clack(Q.OFF + 0.16, -4), ...Q.OPT.flatMap((t, i) => [[t, "impact-heavy-firm", -17 + i], [t + 0.05, "mechanical-latch-heavy", -21]]),
  [Q.ON - 0.5, "whoosh-medium-hard", -19], ...clack(Q.ON), ...row(Q.ON + 0.34, 0.07, 4, "foley-card-touch", -18), [Q.TYPE, "keyboard-typing-quick-short", -18, { len: 1 }], [Q.SEND, "click-mouse-firm", -16], ...tones(Q.DONE, 0.07, [1, 3, 5, 8], -19), [Q.DONE + 0.3, "tone-ding-high", -18],
  [Q.BOX + 0.1, "impact-heavy-firm", -17], [Q.LID, "foley-card-touch", -15], [Q.LID + 0.16, "impact-light-firm", -18], [Q.LID + 0.5, "pop-medium-bubble", -22],
  // two rooms, one sign
  [X.IN + 0.15, "whoosh-medium-hard", -19], [X.OFF, "mechanical-latch-heavy", -17], ...row(X.ON + 0.1, 0.17, 3, "impact-medium-firm", -18, 1), [X.ON, "mechanical-latch-heavy", -16], [X.SAY, "pop-large-in", -18], [X.SAME, "impact-medium-hard", -15], [X.WHO, "whoosh-medium-hard", -20], [X.WORK, "impact-medium-firm", -18],
  // the chair, the computer, the key
  [Y.IN + 0.15, "whoosh-medium-hard", -20], [Y.LEFT, "mechanical-latch-heavy", -20], [Y.HUMAN, "impact-deep-firm", -18], [Y.HUMAN, "tone-ding-high", -22],
  [U.IN + 0.15, "whoosh-medium-hard", -20], [U.IN + 0.5, "impact-heavy-firm", -17], [U.HATE, "keyboard-space-firm", -16], [U.CRACK, "impact-medium-firm", -18], [U.KEY - 0.1, "whoosh-fast-hard", -18], ...hit(U.KEY, -13),
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
