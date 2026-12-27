// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: five answers"; // for the file only, no section number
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
  ["g1", "gamma", "One sentence in. | Eight slides out. | Magic.", { gap: 0.35, hold: { 2: 0.1, 5: 0.35 } }],
  ["p1", "ppt", "What did | you actually do?", { gap: 0.4 }],
  // five answers, each planted as a sign on something huge under a cloth
  ["g2", "gamma", "I made it | from nothing.", { gap: 0.45 }],
  ["c1", "gpt", "No. | You saved them | the effort.", { gap: 0.42 }],
  ["cl1", "claude", "You took | the decisions.", { gap: 0.42 }],
  ["k1", "kb", "You closed | the skill gap.", { gap: 0.42 }],
  ["p2", "ppt", "You gave them | a head start.", { gap: 0.42 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.75, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  // watch it work
  ["b0", "me", "Five answers. | Let's watch | who's right.", { gap: 0.75 }],
  ["g3", "gamma", "First, | an outline. | You can edit it.", { gap: 0.5, hold: { 2: 0.45 } }],
  ["g4", "gamma", "Pick a theme. | Bubblegum? | Done.", { gap: 0.62, hold: { 2: 0.1, 3: 0.2 } }],
  ["g5", "gamma", "Say: | make it | a diagram.", { gap: 0.75 }],
  ["g6", "gamma", "Don't like it? | Go back.", { gap: 0.95 }],
  // back at the cloth
  ["k2", "kb", "So who's right?", { gap: 0.85 }],
  ["all", "me", "All of you.", { gap: 0.6 }],
  ["el", "me", "Five answers, | one elephant. | Each of you | touched one side.", { gap: 0.95, hold: { 3: 1.25 } }],
  ["p3", "ppt", "I got the tail, | didn't I.", { gap: 0.6 }],
  ["win", "me", "It's a draw.", { gap: 1.45 }],
  ["w1", "me", "Nobody could | name the | whole thing. | Designers need | better words.", { gap: 1.0, hold: { 5: 0.15 } }],
  ["next", "me", "Next round: | three words | that explain | every app.", { gap: 0.7 }], // the last line is always called "next"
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
  hook: { EAT: J("g1", 2, 0.12), DEAL: J("g1", 3, 0.02), MAGIC: J("g1", 6, 0.04), P: J("p1", 0, 0.05), LOOK: J("p1", 2), STOP: J("stop", 0) },
  // the moment each sign goes in: just after the last word of the line
  touch: { GO: J("g2", 0, -0.42), GAMMA: J("g2", 0, 0.05), GPT: J("c1", 0, 0.05), CLAUDE: J("cl1", 0, 0.05), KB: J("k1", 0, 0.05), PPT: J("p2", 0, 0.05), SIGN: ["g2", "c1", "cl1", "k1", "p2"].map((k) => J(k, -1, 0.02)), WIDE: J("p2", -1, 0.22) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b0", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  proof: { IN: J("b0", 0, -0.3), WHO: J("b0", 4), ROWS: J("g3", 0, 0.1), GRAB: J("g3", 3), EDIT: J("g3", 5, 0.3), PICK: J("g4", 0, -0.3), CLICK: J("g4", 3, 0.22), TURN: J("g4", 4, 0.02), SAY: J("g5", 0, -0.35), SEND: J("g5", -1, 0.12), CARD: J("g5", -1, 0.3), BACK: J("g6", 0, 0.05), PUSH: J("g6", 4, 0.06), OUT: J("k2", 0, -0.45) },
  reveal: { IN: J("k2", 0, -0.45), WHO: J("k2", 1), COIN: J("all", 0, 0.08), CHECK: [0, 1, 2, 3, 4].map((i) => J("all", 2, 0.1 + 0.13 * i)), PULL: J("el", 3, 0.12), HELLO: J("el", 3, 1.0), SIDES: [0, 1, 2, 3, 4].map((i) => J("el", 4, 0.05 + 0.24 * i)), TAIL: J("p3", 0, -0.35), LOOK: J("p3", 3, 0.1), TAP: J("p3", -1, 0.62), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.28), OUT: J("w1", 0, -0.35) }, // FLIP lands just after "draw"
  words: { IN: J("w1", 0, -0.35), FALL: [0, 1, 2, 3, 4].map((i) => J("w1", 2, 0.16 * i)), BETTER: J("w1", 7), PLATES: [J("next", 2, 0.08), J("next", 3, 0.1), J("next", 5, 0.05)], LIGHT: J("next", 5, 0.5), OUT: CTA0 - 0.02 },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, touch: O, intro: I, titles: C, proof: P, reveal: R, verdict: V, words: W, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "1 SENTENCE", "8 SLIDES", J("g1", 3, -0.05)],
  [J("p1", 0, -0.05), "WHAT DID", "AI DO ?", J("p1", 3, -0.05)],
  [O.GO + 0.1, "1 ANSWER", "FROM NOTHING", J("g2", 3, -0.05)],
  [O.GPT - 0.1, "2 ANSWERS", "LESS EFFORT", J("c1", 5, -0.05)],
  [O.CLAUDE - 0.1, "3 ANSWERS", "DECISIONS", J("cl1", 3, -0.05)],
  [O.KB - 0.1, "4 ANSWERS", "SKILL GAP", J("k1", 3, -0.05)],
  [O.PPT - 0.1, "5 ANSWERS", "HEAD START", J("p2", 4, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b0", 0, -0.05), "5 ANSWERS", "WHO'S RIGHT ?", P.WHO - 0.05],
  [J("g3", 0, -0.05), "THE OUTLINE", "YOU CAN EDIT IT", J("g3", 3, -0.05)],
  [P.PICK, "1 CLICK", "8 NEW SLIDES", P.CLICK - 0.05],
  [P.SAY + 0.1, "1 SENTENCE", "1 NEW CARD", J("g5", -1, -0.35)],
  [J("g6", 0, -0.05), "DON'T LIKE IT ?", "GO BACK", P.PUSH - 0.1],
  [J("k2", 0, -0.05), "SO WHO'S", "RIGHT ?", J("k2", 2, -0.05)],
  [J("all", 0, -0.05), "WHO'S RIGHT ?", "ALL 5", R.CHECK[4]],
  [J("el", 0, -0.05), "5 ANSWERS", "1 ELEPHANT", R.PULL],
  [J("p3", 0, -0.05), "I GOT", "THE TAIL", J("p3", 3, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "IT'S A DRAW", J("win", 2, -0.03)],
  [J("w1", 0, -0.05), "5 ANSWERS", "NO NAME FOR IT", J("w1", 2, -0.05)],
  [J("w1", 6, -0.05), "WE NEED", "BETTER WORDS", J("w1", 8, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "3 WORDS", J("next", 2, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHAT IS IT ?", R.PULL, O.GO, { row: 0, open: 1, becomes: [R.PULL + 0.3, "ELEPHANT"] }], ["PROOF", P.ROWS, P.ROWS, { row: 1 }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "A DRAW"] }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
];

/** STANDARD: the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
// helpers: a row of the same sound, a rising scale, a big hit
export const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
export const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
/** STANDARD sounds: the doors, the host's titles, the verdict, the button */
const DOOR_SOUNDS = [[H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }], [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18]];
const TITLE_SOUNDS = [[C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17], [C.GO + 0.15, "whoosh-medium-hard", -19]];
const VERDICT_SOUNDS = [[V.IN + 0.15, "whoosh-medium-hard", -19], [V.FLIP, "impact-heavy-firm", -15, { duck: 2 }], [V.FLIP, "foley-card-touch", -16], [V.FLIP + 0.03, "notification-failure-wobble", -19]];
const BUTTON_SOUNDS = [[N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
export const SFX = [
  // one sentence in, eight slides out
  [0.1, "foley-paper-slide", -22], [H.EAT - 0.2, "whoosh-fast-medium", -20], [H.EAT, "pop-large-bubble", -15], [H.EAT + 0.12, "digital-process-subtle", -24, { len: 0.4 }], ...row(H.DEAL, 0.085, 8, "foley-card-touch", -20, 0.4), ...tones(H.DEAL, 0.17, [1, 2, 3, 5], -22), [H.MAGIC, "shimmer-medium-sparkle", -20], [H.MAGIC, "pop-medium-in", -18],
  [H.P - 0.12, "whoosh-fast-hard", -20], [H.P, "impact-heavy-firm", -14], [H.LOOK, "foley-wood-slide", -23],
  // five answers, five signs
  [O.GO + 0.15, "whoosh-slow-hard", -18], [O.GPT - 0.2, "whoosh-medium-hard", -19], [O.CLAUDE - 0.2, "whoosh-medium-hard", -19], [O.KB - 0.2, "whoosh-medium-hard", -19], [O.PPT - 0.2, "whoosh-medium-hard", -19], ...O.SIGN.flatMap((t, i) => [[t, "impact-heavy-firm", -14 + 0.4 * i], [t + 0.02, "foley-wood-touch", -16], [t + 0.06, "foley-fabric-touch", -20], [t + 0.03, "tone-step-" + (i + 1), -20]]), [O.WIDE + 0.1, "whoosh-slow-medium", -20],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS,
  // the proof
  ...row(P.IN + 0.5, 0.08, 5, "impact-light-firm", -21), [P.ROWS - 0.4, "whoosh-medium-hard", -20], [P.ROWS - 0.05, "impact-medium-firm", -18], ...row(P.ROWS + 0.12, 0.09, 8, "writing-pen-tick", -21), [P.GRAB, "click-mouse-firm", -17], [P.EDIT - 0.2, "keyboard-typing-quick-short", -20, { len: 0.42 }], [P.EDIT + 0.28, "click-snap-firm", -18],
  [P.PICK + 0.05, "whoosh-medium-medium", -20], ...row(P.PICK + 0.2, 0.05, 8, "foley-card-touch", -23), [P.CLICK, "click-mouse-firm", -14], [P.TURN, "swipe-medium-firm", -16], [P.TURN + 0.3, "notification-success-bubble", -17], [P.TURN + 0.32, "impact-medium-soft", -18],
  [P.SAY + 0.05, "whoosh-medium-medium", -20], [P.SAY + 0.5, "keyboard-typing-quick-short", -20, { len: 0.7 }], [P.SEND, "click-mouse-firm", -15], [P.CARD, "foley-card-slide", -17], [P.CARD + 0.2, "pop-large-in", -18], [P.CARD + 0.24, "tone-ding-high", -21], [P.BACK, "pop-medium-in", -19], [P.PUSH, "keyboard-return-firm", -13], [P.PUSH + 0.06, "foley-card-slide", -17], [P.PUSH + 0.3, "impact-medium-firm", -18],
  // the elephant
  [R.IN + 0.15, "whoosh-slow-hard", -18], ...row(R.IN + 0.45, 0.16, 3, "foley-wood-touch", -21), ...hit(R.COIN, -12, { duck: 2 }), [R.COIN, "money-coin-drop", -17], ...R.CHECK.flatMap((t, i) => [[t, "pop-medium-in", -19], [t, "tone-step-" + (i + 1), -18]]),
  [R.PULL - 0.75, "riser-1s-soft", -21, { stop: 0.8 }], [R.PULL, "foley-fabric-slide", -12], [R.PULL + 0.02, "whoosh-slow-hard", -14], [R.PULL + 0.5, "impact-heavy-hard", -14], [R.PULL + 0.52, "sting-playful-long", -14, { len: 2 }], [R.HELLO, "shimmer-medium-bright", -22], ...R.SIDES.flatMap((t, i) => [[t, "pop-small-bubble", -19], [t, "tone-step-" + (5 - i), -21]]),
  [R.TAIL + 0.15, "whoosh-medium-hard", -19], [R.LOOK, "whoosh-slow-soft", -22], [R.TAP - 0.1, "swish-hard", -19], [R.TAP, "impact-light-hard", -16], [R.TAP + 0.03, "notification-failure-pluck", -18],
  ...VERDICT_SOUNDS,
  // too many words, then three
  [W.IN + 0.15, "whoosh-medium-hard", -19], ...W.FALL.flatMap((t) => [[t, "swish-soft", -24], [t + 0.42, "impact-medium-firm", -18], [t + 0.44, "foley-wood-touch", -19]]), [W.BETTER, "whoosh-medium-soft", -21], ...W.PLATES.flatMap((t, i) => [[t, "impact-heavy-firm", -15 + i], [t + 0.02, "tone-step-" + [1, 3, 5][i], -18]]), [W.LIGHT, "shimmer-short-bright", -20], [W.LIGHT, "digital-power-up", -21, { len: 0.7 }],
  ...BUTTON_SOUNDS,
];
