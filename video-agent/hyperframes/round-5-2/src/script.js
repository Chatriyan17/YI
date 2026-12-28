// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: the wrong python"; // for the file only, no section number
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
  ["a1", "robot", "Eight slides | about Python. | Done!", { gap: 0.3 }],
  ["a2", "kb", "That's a snake! | They write code.", { gap: 0.5, hold: { 2: 0.3 } }],
  ["a3", "robot", "Oh. | All eight | again?", { gap: 0.5, hold: { 0: 0.45 } }],
  ["a4", "gamma", "With me, | you see | the outline | first.", { gap: 0.75 }],
  ["a5", "pc", "Nice words. | Prove it.", { gap: 0.4, hold: { 1: 0.25 } }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.55, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["s1", "me", "Four steps. | One, | the service: | a talk | for your team.", { gap: 0.75, hold: { 1: 0.15, 4: 0.2 } }],
  ["s2", "me", "Two, | the work: | think it up, | then build it.", { gap: 0.8, hold: { 2: 0.15, 5: 0.2 } }],
  ["s3", "gamma", "Three: | one sentence, | and I | do both.", { gap: 0.8, hold: { 2: 0.45 } }],
  ["c1", "kb", "And then | they check | eight slides.", { gap: 0.7 }],
  ["c2", "gamma", "No. | First | they check | eight lines.", { gap: 0.5, hold: { 0: 0.15 } }],
  ["c3", "kb", "Line one: | What pythons eat.", { gap: 0.65, hold: { 1: 0.25 } }],
  ["c4", "me", "One line | to fix, | not eight slides. | That's | the trick.", { gap: 0.95, hold: { 3: 0.35, 6: 0.4 } }],
  ["s4", "me", "Four: | you watch | every slide | arrive.", { gap: 0.6, hold: { 0: 0.15 } }],
  ["g4", "gamma", "And change it, | with me | or by hand.", { gap: 0.95, hold: { 2: 0.1, 4: 0.3 } }],
  ["win", "me", "All four. | New AI | wins.", { gap: 0.95, hold: { 1: 0.55 } }],
  ["l", "me", "So show people | the plan | before the AI | does the work.", { gap: 1.45, hold: { 4: 0.35 } }],
  ["r", "robot", "I have a plan! | More snakes!", { gap: 0.95, hold: { 3: 0.3 } }],
  ["next", "me", "Next round: | the robot | goes shopping. | Alone.", { gap: 1.0, hold: { 5: 0.7 } }], // the last line is always called "next"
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
  // the slides are perfect, only the python is the wrong one
  hook: { DOWN: J("a2", 0, -0.45), KB: J("a2", 0, -0.04), TONGUE: J("a2", 2, 0.35), OH: J("a3", 0), SWEEP: J("a3", 1, -0.1), HEAP: J("a3", 1, 0.6), GAMMA: J("a4", 0, -0.5), SHEET: J("a4", 5, 0), PC: J("a5", 0, -0.1), LAMPS: J("a5", 2, 0), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("s1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the exam: four lamps, one after the other. OUT comes when all four have had their moment
  exam: { IN: J("s1", 0, -0.3), LIT: [J("s1", 2, 0.05), J("s2", 0, 0.05), J("s3", 0, 0.05), J("s4", 0, 0.05)], ALL: J("win", 0, 0), OUT: J("win", 2, -0.38) },
  one: { TEAM: J("s1", 4, 0), TALK: J("s1", 6, 0.02), GONE: J("s2", 0, -0.32) },
  two: { THINK: J("s2", 3, 0.05), BUILD: J("s2", 7, 0.05), LIFT: J("s2", -1, 0.15) },
  three: { BOX: J("s3", 0, -0.35), TYPE: J("s3", 1, -0.1), SEND: J("s3", 3, 0), SINK: J("s3", 5, 0.05) },
  check: { SLABS: J("c1", 0, -0.35), PUSH: J("c1", 4, 0.05), SHEET: J("c2", 0, 0.12), BACK: J("c2", 1, 0.1), LINES: J("c2", 4, -0.15), LENS: J("c3", 0, -0.2), LINE: J("c3", 1, 0.1), WRIGGLE: J("c3", 2, 0.05), PEEK: J("c3", 3, 0.1), TAP: J("c4", 0, 0.12), FALL: J("c4", 4, 0.05), LEAVE: J("c4", 3, 0.05), GONE: J("s4", 0, -0.35) },
  four: { DEAL: Array.from({ length: 8 }, (_, i) => J("s4", 1, 0.1) + 0.235 * i), COLOUR: J("g4", 4, 0.1), HAND: J("g4", 7, 0.08) },
  verdict: { IN: J("win", 2, -0.38), WIN: J("win", 2, 0.1), FLIP: J("win", 4, 0.45), OUT: J("l", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  site: { IN: J("l", 0, -0.35), PLAN: J("l", 0, 0.05), TICK: J("l", 4, 0.08), CRANE: J("l", 5, 0), FLOORS: [J("l", 6, 0.05), J("l", 7, 0.25), J("l", 9, 0.1), J("l", 10, 0.2)], ROOF: J("l", -1, 0.25), ROBOT: J("r", 0, -0.35), SHOW: J("r", 3, 0.05), SNAKES: J("r", 5, 0.05), OUT: J("next", 0, -0.35) },
  shop: { IN: J("next", 0, -0.35), GRAB: J("next", 3, 0), GO: J("next", 4, 0.05), ALONE: J("next", 6, 0) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
/** the light goes down when the exam begins, and every lamp brings a quarter of it back */
export const NIGHT = "#A892B0";
export const dusk = (T) => {
  const { hook: h, titles: t, exam: x, intro: i } = CUE, up = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p * p * (3 - 2 * p); };
  if (T < i.OPEN - 0.3) return 0.8 * up(h.LAMPS - 0.1, h.LAMPS + 0.8);
  return 0.86 * up(t.GO - 0.1, t.GO + 0.6) * (1 - x.LIT.reduce((v, l, k) => v + [0.2, 0.2, 0.25, 0.35][k] * up(l, l + 0.7), 0));
};
const { hook: H, intro: I, titles: C, exam: X, one: S1, two: S2, three: S3, check: K, four: S4, verdict: V, site: B, shop: M, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "8 SLIDES", "ABOUT PYTHON", J("a1", 2, -0.05)],
  [J("a2", 0, -0.05), "A SNAKE ?!", "THEY CODE", J("a2", 4, -0.05)],
  [J("a3", 0, -0.05), "ALL EIGHT", "AGAIN ?", J("a3", 3, -0.05)],
  [J("a4", 0, -0.05), "FIRST", "THE OUTLINE", J("a4", 4, -0.05)],
  [J("a5", 0, -0.05), "NICE WORDS", "PROVE IT", J("a5", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("s1", 0, -0.05), "4 STEPS", "1 SERVICE", J("s1", 2, -0.05)],
  [J("s2", 0, -0.05), "2 WORK", "THINK IT UP", J("s2", 3, -0.05), { steps: [[J("s2", 7, -0.05), "BUILD IT"]] }],
  [J("s3", 0, -0.05), "3 AI", "1 SENTENCE", J("s3", 1, -0.05)],
  [J("c1", 0, -0.05), "BUT THEN", "CHECK 8 SLIDES", J("c1", 3, -0.05)],
  [J("c2", 0, -0.05), "NO. FIRST", "CHECK 8 LINES", J("c2", 3, -0.05)],
  [J("c3", 0, -0.05), "LINE 1", "WRONG PYTHON", J("c3", 3, -0.05)],
  [J("c4", 0, -0.05), "1 LINE", "NOT 8 SLIDES", J("c4", 4, -0.05)],
  [J("s4", 0, -0.05), "4 DESIGN", "SEE IT COME", J("s4", 2, -0.05)],
  [J("g4", 0, -0.05), "CHANGE IT", "WITH AI", J("g4", 3, -0.05), { steps: [[J("g4", 6, -0.05), "BY HAND"]] }],
  [J("win", 0, -0.05), "ALL FOUR", "NEW AI WINS", J("win", 4, -0.03)],
  [J("l", 0, -0.05), "SHOW PEOPLE", "THE PLAN FIRST", J("l", 3, -0.05)],
  [J("r", 0, -0.05), "MY PLAN", "MORE SNAKES", J("r", 4, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "ROBOT SHOPS", J("next", 3, -0.05), { steps: [[J("next", 6, -0.05), "ALONE"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["PROOF ?", V.FLIP, J("a5", 2), { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "PASSED"] }],
  ["SERVICE", X.LIT[0], X.LIT[0], { row: 0 }], ["WORK", X.LIT[1], X.LIT[1], { row: 1 }], ["AI", X.LIT[2], X.LIT[2], { row: 0 }], ["1 LINE", K.TAP, K.TAP, { row: 1 }], ["DESIGN", X.LIT[3], X.LIT[3], { row: 0 }],
  ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
const lamp = (t, i) => [[t, "click-toggle-on-firm", -14], [t + 0.03, "tone-step-" + (i + 1), -15], [t, "shimmer-short-soft", -23]];
export const SFX = [
  [0.02, "transform-stretch", -20], [0.5, "impact-light-firm", -22], [J("a1", 4), "tone-ding-high", -18],
  [H.DOWN, "whoosh-medium-hard", -18], ...hit(H.KB, -14), [H.KB + 0.02, "keyboard-space-firm", -17], [H.TONGUE, "transform-stretch", -18], ...row(H.TONGUE + 0.05, 0.07, 4, "impact-light-firm", -23), [H.OH, "pop-medium-bubble", -18],
  [H.SWEEP - 0.05, "whoosh-fast-hard", -16], ...row(H.SWEEP + 0.12, 0.05, 8, "foley-card-touch", -18), ...hit(H.HEAP, -12), ...row(H.HEAP + 0.06, 0.07, 4, "impact-heavy-firm", -17, -1), [H.HEAP + 0.45, "mechanical-latch-heavy", -21],
  [H.GAMMA + 0.05, "whoosh-medium-medium", -18], [H.SHEET, "foley-paper-touch", -14], [H.SHEET, "notification-success-warm", -21], ...hit(H.PC, -15), ...[0, 1, 2, 3].map((i) => [H.LAMPS + 0.1 * i, "impact-heavy-firm", -17 + i]), [H.LAMPS, "mechanical-slider-heavy", -20, { len: 0.6 }],
  ...X.LIT.flatMap(lamp),
  ...row(S1.TEAM, 0.06, 5, "pop-small-in", -20), [S1.TALK, "impact-heavy-firm", -16], [S1.GONE, "whoosh-medium-medium", -20],
  ...row(S2.THINK, 0.08, 4, "impact-heavy-firm", -16), [S2.THINK, "tone-step-1", -20], ...row(S2.BUILD, 0.07, 6, "impact-heavy-hard", -17, 0.5), [S2.BUILD + 0.42, "cinematic-drum-big", -15, { len: 1 }], [S2.LIFT, "transform-stretch", -19], [S2.LIFT + 0.42, "impact-heavy-hard", -13],
  [S3.BOX, "pop-large-in", -17], [S3.TYPE, "keyboard-typing-quick-short", -19, { len: 0.9 }], [S3.SEND, "click-mouse-firm", -14], [S3.SINK, "mechanical-slider-heavy", -15, { len: 0.7 }], ...hit(S3.SINK + 0.55, -15),
  ...row(K.SLABS + 0.2, 0.07, 8, "impact-heavy-firm", -17), [K.PUSH, "mechanical-slider-heavy", -16, { len: 0.5 }], [K.PUSH + 0.05, "impact-medium-hard", -16], [K.SHEET - 0.15, "whoosh-fast-hard", -18], ...hit(K.SHEET, -13), [K.SHEET, "foley-paper-touch", -14], ...row(K.LINES, 0.05, 8, "pop-small-in", -21),
  [K.LENS, "whoosh-medium-medium", -20], [K.LINE, "tone-ding-high", -20], [K.WRIGGLE, "transform-stretch", -18], [K.PEEK, "pop-medium-bubble", -17], [K.TAP, "click-mouse-firm", -10], ...hit(K.TAP + 0.03, -13, { duck: 1 }), [K.TAP + 0.12, "notification-success-warm", -15], [K.LEAVE, "whoosh-medium-hard", -19], ...row(K.FALL, 0.09, 8, "impact-heavy-firm", -16, 0.4), [K.FALL + 0.72, "cinematic-drum-big", -15, { len: 1 }],
  ...S4.DEAL.flatMap((t, i) => [[t - 0.12, "whoosh-fast-hard", -25], [t, "foley-card-touch", -14], [t, "tone-step-" + [1, 2, 3, 4, 5, 3, 4, 5][i], -21]]), [S4.COLOUR, "shimmer-short-soft", -15], [S4.COLOUR, "tone-step-4", -18], [S4.HAND, "click-tap-firm", -13], [S4.HAND + 0.05, "impact-medium-firm", -16],
  ...row(X.ALL + 0.05, 0.07, 4, "tone-step-5", -19),
  [B.IN + 0.12, "whoosh-medium-hard", -19], [B.PLAN, "foley-paper-touch", -16], [B.TICK, "click-tap-firm", -12], [B.TICK, "tone-step-3", -15], [B.CRANE, "mechanical-slider-heavy", -17, { len: 0.8 }], ...B.FLOORS.flatMap((t, i) => [[t, "impact-heavy-hard", -15], [t, "tone-step-" + (i + 1), -18]]), ...hit(B.ROOF, -14), [B.ROOF + 0.05, "notification-success-warm", -17],
  ...row(B.ROBOT + 0.05, 0.16, 3, "impact-light-firm", -17), [B.SHOW, "foley-paper-touch", -14], [B.SNAKES, "sting-playful-short", -15], [B.SNAKES + 0.05, "transform-stretch", -20],
  [M.IN + 0.12, "whoosh-medium-hard", -19], [M.GRAB, "cinematic-metal-big", -18, { len: 0.8 }], [M.GRAB, "impact-medium-hard", -17], ...row(M.GO + 0.15, 0.42, 6, "transform-stretch", -21, -0.7, { len: 0.2, rate: 1.7 }),
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
