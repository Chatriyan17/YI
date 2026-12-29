// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: one note out of twelve"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref", YOU = "you"; // YOU: your own things, on brick
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], robot: ["Robot", NEW], me: ["Chatriyan", REF], brain: ["Brain", YOU],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], photos: ["Google Photos", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD], clock: ["Alarm Clock", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, photos: 1, swiggy: 1, yt: 1, theme: 1, clock: 1, robot: 1, brain: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "clock", "Ring! | Ring! | Ring!", { gap: 0.32, hold: { 0: 0.05, 1: 0.05 } }],
  ["a2", "kb", "It's Sunday!", { gap: 0.4 }],
  ["a3", "clock", "What's Sunday?", { gap: 0.5 }],
  ["a4", "kb", "Can't you do | anything else?!", { gap: 0.4 }],
  ["a5", "clock", "Ring?", { gap: 0.95, loud: -5 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.75, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["q1", "me", "Twelve superpowers, | twelve keys. | Every product | plays some | of them.", { gap: 0.8, hold: { 1: 0.25, 3: 0.35 } }],
  ["k1", "kb", "Cousin!", { gap: 0.6 }],
  ["c1", "clock", "Automation! | Every day | at seven: | ring!", { gap: 1.05, hold: { 0: 0.25 } }],
  ["n1", "me", "One key. | Eleven | are silent.", { gap: 0.8, hold: { 1: 0.2 } }],
  ["k2", "kb", "So it's | a bad clock.", { gap: 0.75 }],
  ["n2", "me", "No. | Every silent key | is an idea.", { gap: 0.85, hold: { 0: 0.2 } }],
  ["m1", "maps", "Prediction: | there's a jam. | Ring earlier.", { gap: 0.6, hold: { 0: 0.25 } }],
  ["l1", "claude", "Patterns: | you snooze | three times. | Every day.", { gap: 0.65, hold: { 0: 0.15, 4: 0.3 } }],
  ["k3", "kb", "The system: | it's Sunday!", { gap: 0.6 }],
  ["r1", "robot", "All twelve! | At once!", { gap: 1.7 }],
  ["n3", "me", "No. | Only the ones | that take work | off you.", { gap: 1.5, hold: { 0: 0.45 } }],
  ["les", "me", "So hold | these twelve | against | any product. | Where it's silent, | you start | thinking.", { gap: 1.45, hold: { 6: 1.0 } }],
  ["win", "me", "This round | goes to you.", { gap: 0.85 }],
  ["s1", "clock", "Sunday. | Shh.", { gap: 2.7, loud: -4, hold: { 0: 0.4 } }],
  ["next", "me", "Next round: | four keys | together. | And it books | your train.", { gap: 1.45, hold: { 4: 0.5 } }], // the last line is always called "next"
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
  hook: { RINGS: [0, 1, 2].map((k) => J("a1", k, 0.06)), WAKE: J("a1", 0, 0.12), PAGE: J("a2", 1, 0.04), RAISE: J("a3", 0, -0.45), HANG: J("a3", 0, -0.1), TILT: J("a3", 1), HIDE: J("a4", 2, 0.05), SOFT: J("a5", 0, 0.05), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("q1", 0, -0.42) }, // STANDARD, but GO belongs to the line after me1
  keys: { IN: J("q1", 0, -0.3), BACK: J("q1", 1, 0.1), WAVE: J("q1", 2), KB: J("k1", 0, -0.25), HUG: J("k1", 0, 0.42) },
  clock: { IN: J("c1", 0, -0.35), LAND: J("c1", 0, 0.2), RING: J("c1", 5, 0.05), RUN: J("n1", 0, 0.1), SIGN: J("k2", 2, 0.02), SINK: J("k2", 4, 0.1), OUT: J("n2", 0, -0.1), LIFT: J("n2", 2, 0.05), IDEA: J("n2", 6, 0.02) },
  ideas: { MAPS: J("m1", 0, 0.12), JAM: J("m1", 2, 0.02), BACK: J("m1", 4, 0.05), CLAUDE: J("l1", 0, 0.1), SNOOZE: [J("l1", 2), J("l1", 4), J("l1", 5)], KB: J("k3", 1, 0.1), PAGE: J("k3", 3, 0.02), TUNE: J("k3", -1, 0.42) },
  crash: { RUN: J("r1", 0, -0.3), JUMP: J("r1", 2, 0.1), HIT: J("r1", 3, 0.32), LEG: J("n3", 0, 0.25), PULL: J("n3", 1, 0.1), DARK: J("n3", 5), TUNE: J("n3", -1, 0.2) },
  things: { IN: J("n3", -1, 1.2), AT: [J("les", 1, 0.12), J("les", 3, 0.38), J("les", 5, 0.5)], GLIM: J("les", 8, -0.05), THINK: J("les", 11), OUT: J("win", 0, -0.45) },
  verdict: { IN: J("win", 0, -0.45), WIN: J("win", 0, 0.1), FLIP: J("win", 4, 0.4), OUT: J("s1", 0, -1.45) },
  sunday: { IN: J("s1", 0, -1.45), BREATH: J("s1", 0, -0.95), SEE: J("s1", 0, -0.12), TIP: J("s1", 1, 0.1), END: J("next", 0, -0.35) },
  four: { IN: J("next", 0, -0.35), PRESS: J("next", 2, 0.08), CHORD: J("next", 4, 0.12), TRAIN: J("next", 5, -0.2), STOP: J("next", 8, 0.25) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, verdict: V, button: N } = CUE;
const { keys: K, clock: A, ideas: D, crash: R, things: G, sunday: S, four: F } = CUE;
/** the little tune the ideas make: F, D, E, G, one after the other */
export const TUNE = (t, gap = 0.21) => [5, 2, 4, 7].map((k, i) => [k, t + gap * i]);
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "SUNDAY, 7:00", "RING ! RING !", J("a1", 1, -0.05)],
  [J("a2", 0, -0.05), "IT'S SUNDAY !", "LET ME SLEEP", J("a2", 1, -0.15)],
  [J("a3", 0, -0.05), "WHAT'S", "SUNDAY ?", J("a3", 1, -0.05)],
  [J("a4", 0, -0.05), "WHAT ELSE", "CAN YOU DO ?", J("a4", 4, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("q1", 0, -0.05), "12 POWERS", "12 KEYS", J("q1", 2, -0.05)],
  [J("k1", 0, -0.05), "COUSIN !", "YOU HAVE KEYS", J("k1", 0, 0.4)],
  [J("c1", 0, -0.05), "AUTOMATION", "AT 7: RING !", J("c1", 3, -0.05)],
  [J("n1", 0, -0.05), "1 KEY PLAYS", "11 ARE SILENT", J("n1", 2, -0.05)],
  [J("k2", 0, -0.05), "1 OUT OF 12", "A BAD CLOCK ?", J("k2", 2, -0.05)],
  [J("n2", 0, -0.05), "SILENT KEY", "= AN IDEA", J("n2", 5, -0.05)],
  [J("m1", 0, -0.05), "IT SEES A JAM", "RINGS EARLIER", J("m1", 4, -0.05)],
  [J("l1", 0, -0.05), "IT KNOWS YOU", "SNOOZE 3 TIMES", J("l1", 3, -0.05)],
  [J("k3", 0, -0.05), "IT KNOWS", "IT'S SUNDAY", J("k3", 2, -0.05)],
  [J("r1", 0, -0.05), "ALL 12 !", "AT ONCE !", J("r1", 2, -0.05)],
  [J("n3", 0, -0.05), "ONLY WHAT", "SAVES YOU WORK", J("n3", 4, -0.05)],
  [J("les", 0, -0.05), "TRY THE 12", "ON ANYTHING", J("les", 5, -0.05), { steps: [[J("les", 9, -0.05), "SILENT = IDEAS"]] }],
  [J("win", 0, -0.05), "THIS ROUND", "GOES TO YOU", J("win", 2, -0.03)],
  [S.IN + 0.1, "NEXT SUNDAY", "7:00 ...", S.IN + 0.45, { steps: [[J("s1", 1, -0.05), "SHH ..."]] }],
  [J("next", 0, -0.05), "4 KEYS", "BOOK A TRAIN", J("next", 6, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["1 OF 12", A.SIGN, A.LAND, { row: 0 }], ["ANY IDEAS ?", D.TUNE, C.UX, { row: 1, open: 1, side: -1, becomes: [D.PAGE + 0.3, "3 IDEAS"] }], ["YOU WIN", V.FLIP, V.FLIP, { row: 1, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
const NOTES = ["c4", "cs4", "d4", "ds4", "e4", "f4", "fs4", "g4", "gs4", "a4", "as4", "b4"];
/** key k of the piano sounds, the same twelve as the keys in src/props.js */
const note = (k, t, v = -17, o) => [t, "note-" + NOTES[k], v, o], tune = (t, v = -16) => TUNE(t).map(([k, q]) => note(k, q, v));
const ringing = (t, v = -18) => [note(7, t, v, { len: 0.5 }), note(7, t + 0.16, v - 3, { len: 0.4 }), [t, "time-alarm", v - 6, { len: 0.34 }], [t, "impact-medium-firm", v - 3]];
export const SFX = [
  ...H.RINGS.flatMap((t, i) => ringing(t, -17 + (i ? 0 : 1))), [H.WAKE, "pop-large-in", -19], [H.PAGE, "foley-paper-touch", -16], [H.PAGE + 0.02, "impact-light-firm", -19], [H.TILT, "transform-stretch", -23], [H.HIDE, "whoosh-medium-soft", -18], [H.HIDE + 0.3, "impact-medium-soft", -20], note(7, H.SOFT, -26, { len: 0.7 }),
  [K.IN + 0.4, "impact-medium-firm", -18], [K.BACK, "whoosh-slow-medium", -20], ...row(K.WAVE, 0.05, 12, "impact-light-firm", -23), [K.KB, "whoosh-medium-medium", -18], ...row(K.KB + 0.1, 0.1, 6, "keyboard-letter-firm", -20), [K.HUG, "impact-medium-firm", -17],
  [A.LAND - 0.3, "whoosh-fast-medium", -20], ...hit(A.LAND, -14), note(7, A.LAND + 0.02, -15), ...ringing(A.RING, -17), ...row(A.RUN + 0.3, 0.2, 7, "impact-light-soft", -20), ...row(A.RUN + 0.35, 0.4, 4, "appear-poof", -25), [A.SIGN, "foley-wood-touch", -15], [A.SIGN + 0.02, "impact-medium-firm", -18], [A.SINK, "transform-shrink", -20], [A.LIFT, "foley-wood-slide", -18], [A.IDEA, "shimmer-medium-soft", -19], [A.IDEA, "impact-medium-soft", -20],
  ...hit(D.MAPS, -14), note(5, D.MAPS + 0.03, -15), [D.JAM, "foley-wood-slide", -20], [D.JAM + 0.2, "pop-medium-in", -20], [D.BACK, "time-clock-fast", -17, { len: 0.6 }], [D.BACK + 0.15, "transform-shrink", -23], [D.CLAUDE, "impact-heavy-firm", -16], note(2, D.CLAUDE + 0.03, -15), ...D.SNOOZE.flatMap((t) => row(t, 0.17, 3, "click-mouse-firm", -16)), [D.KB, "impact-heavy-firm", -16], note(4, D.KB + 0.03, -15), [D.PAGE, "foley-paper-touch", -16], ...tune(D.TUNE),
  ...row(R.RUN, 0.13, 6, "impact-medium-firm", -21), [R.JUMP, "move-spring", -18], [R.HIT, "impact-heavy-hard", -11, { duck: 2 }], [R.HIT, "cinematic-slam-massive", -14, { len: 1.1, duck: 2 }], ...NOTES.map((_, k) => note(k, R.HIT + 0.01, -17, { len: 0.8 })), [R.HIT + 0.55, "impact-medium-firm", -19], [R.HIT + 0.8, "impact-light-firm", -20], [R.LEG, "click-snap-firm", -17], [R.PULL, "foley-wood-slide", -17], [R.PULL + 0.45, "whoosh-fast-medium", -20], [R.DARK, "digital-power-down", -22], ...tune(R.TUNE),
  [G.IN + 0.1, "whoosh-medium-hard", -19], ...G.AT.flatMap((t, i) => [[t, "impact-medium-firm", -18], [t + 0.03, "tone-step-" + (i + 1), -19]]), [G.GLIM, "shimmer-long-soft", -19], [G.THINK, "shimmer-medium-sparkle", -20],
  [S.IN + 0.1, "whoosh-medium-medium", -20], [S.BREATH, "transform-grow", -22], [S.SEE, "transform-shrink", -22], ...row(S.TIP + 0.25, 0.26, 4, "impact-light-soft", -23),
  [F.IN + 0.1, "whoosh-medium-medium", -20], [F.PRESS, "impact-medium-soft", -19], [F.CHORD, "impact-heavy-firm", -17], ...[0, 4, 7, 10].map((k) => note(k, F.CHORD + 0.01, -17)), [F.TRAIN, "whoosh-slow-hard", -18], [F.STOP, "impact-deep-firm", -16], [F.STOP + 0.02, "impact-heavy-firm", -17], [F.STOP + 0.1, "appear-poof", -17],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
