// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: five stars"; // for the file only, no section number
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
  ["a1", "robot", "Your hotel! | Five stars, | sea view!", { gap: 0.35 }],
  ["a2", "maps", "There's | no hotel | here.", { gap: 0.4 }],
  ["a3", "robot", "But it | sounded | so good!", { gap: 0.4 }],
  ["a4", "kb", "You made | it up!", { gap: 1.95 }], // the front falls for a second, then half a second of nothing
  ["a5", "maps", "Then why | was it | so sure?", { gap: 0.45 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.55, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["t1", "me", "Finish this: | Twinkle, | twinkle, | little…", { gap: 0.75, hold: { 1: 0.05 } }],
  ["t2", "kb", "Star! | Guessing | the next word | is my job.", { gap: 1.2, hold: { 0: 0.15 } }], // a whole second for the viewer
  ["t3", "me", "AI does | the same, | only bigger. | It writes | what sounds | right.", { gap: 0.35 }],
  ["u1", "me", "Now you: | The capital | of Australia | is…", { gap: 0.6 }],
  ["u2", "robot", "Sydney!", { gap: 1.2 }], // a whole second for the viewer
  ["u3", "maps", "Canberra. | I looked | it up.", { gap: 0.9 }],
  ["w1", "me", "One sounds right. | One is right. | Old AI | wins.", { gap: 0.4, hold: { 2: 0.15, 5: 0.3 } }],
  ["h1", "me", "Made up, | but said | like a fact: | that's a | hallucination.", { gap: 1.3, hold: { 6: 0.15 } }],
  ["j1", "robot", "But I have | a source!", { gap: 0.75 }],
  ["j2", "kb", "The book | is empty.", { gap: 1.15 }],
  ["s1", "me", "So show where | the answer | comes from. | Make it easy | to check, | and easy | to correct.", { gap: 0.7, hold: { 6: 0.1 } }],
  ["c1", "robot", "This time | I'm sure. | A castle!", { gap: 1.25 }],
  ["c2", "maps", "No.", { gap: 0.55 }],
  ["next", "me", "Next round: | same question, | two different | answers.", { gap: 1.75 }], // the last line is always called "next"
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
  hook: { PIN: J("a2", 0, -0.02), HERE: J("a2", 1, 0), CREAK: J("a3", 1, 0), FALL: J("a3", -1, 0.3), LAND: J("a3", -1, 1.3), KB: J("a4", 0, 0.05), LEAN: J("a5", 0, 0), SURE: J("a5", 5, 0), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("t1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the nursery rhyme, and the road that grows out of it
  rhyme: { IN: J("t1", 0, -0.3), ROWS: [2, 3, 4].map((k) => J("t1", k, 0.05)), GAP: J("t1", 4, 0.35), STAR: J("t2", 0, 0.06), JOB: J("t2", 2, 0), ROAD: J("t3", 0, -0.3), WORDS: [0, 1, 2, 3, 4].map((i) => J("t3", 3, 0.05) + (J("t3", -1, -0.1) - J("t3", 3, 0.05)) * i / 4), OUT: J("u1", 0, -0.35) },
  // two answers: SYDNEY is a board, CANBERRA is a block
  capital: { IN: J("u1", 0, -0.35), ROWS: [2, 4, 6].map((k) => J("u1", k, 0.05)), GAP: J("u1", 6, 0.3), SYD: J("u2", 0, 0.06), SPLIT: J("u3", 0, -0.55), PIN: J("u3", 0, -0.05), STONE: J("u3", 0, 0.15), ROUND: J("w1", 0, -0.2), SIDE: J("w1", 2, 0.3), KNOCK: J("w1", 5, 0.05), OUT: J("w1", 6, -0.35) },
  verdict: { IN: J("w1", 6, -0.35), WIN: J("w1", 6, 0.1), FLIP: J("w1", 8, 0.42), OUT: J("h1", 0, -0.3) }, // STANDARD: FLIP lands just after "wins"
  chest: { IN: J("h1", 0, -0.3), OPEN: J("h1", 1, 0.1), CHAIR: J("h1", 3, 0), CARD: J("h1", 9, 0.08), SHUT: J("j1", 0, -0.35), RUN: J("j1", 0, -0.15), BOOK: J("j1", 4, 0.06), PAGE: J("j1", -1, 0.3), MOTH: J("j1", -1, 0.95), OUT: J("s1", 0, -0.35) },
  lesson: { IN: J("s1", 0, -0.35), ROPE: J("s1", 1, 0), TIED: J("s1", 4, 0), LENS: J("s1", 8, -0.05), CHECK: J("s1", 11, 0), PENCIL: J("s1", 12, 0), CROSS: J("s1", 13, 0.05), WRITE: J("s1", 15, 0), SOLID: J("s1", 15, 0.85), OUT: J("c1", 0, -0.35) },
  castle: { IN: J("c1", 0, -0.35), PULL: J("c1", 4, -0.05), NO: J("c2", 0, 0), FALL: J("c2", 0, 0.5), LAND: J("c2", 0, 1.3), OUT: J("next", 0, -0.3) },
  machine: { IN: J("next", 0, -0.3), ONE: J("next", 0, 0.12), TWO: J("next", 4, -0.12), PAW: J("next", 6, 0) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, rhyme: R, capital: A, verdict: V, chest: K, lesson: S, castle: Z, machine: M, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "FIVE STARS", "SEA VIEW", J("a1", 4, -0.05)],
  [J("a2", 0, -0.05), "ON THE MAP", "NO HOTEL", J("a2", 1, -0.05)],
  [J("a3", 0, -0.05), "SOUNDED", "SO GOOD", J("a3", 3, -0.05)],
  [J("a4", 0, -0.05), "THE HOTEL", "MADE UP", J("a4", 1, -0.05)],
  [J("a5", 0, -0.05), "WHY WAS IT", "SO SURE ?", J("a5", 4, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("t1", 0, -0.05), "FINISH THIS", "YOUR TURN", R.GAP],
  [J("t2", 0, -0.05), "NEXT WORD", "MY JOB", J("t2", 6, -0.05)],
  [J("t3", 0, -0.05), "AI DOES", "THE SAME", J("t3", 2, -0.05)],
  [J("t3", 6, -0.05), "WHAT SOUNDS", "RIGHT GOES IN", J("t3", 9, -0.05)],
  [J("u1", 0, -0.05), "NOW YOU", "THE CAPITAL ?", A.GAP, { steps: [[J("u2", 0, -0.03), "SYDNEY !"]] }],
  [J("u3", 0, -0.05), "LOOKED UP", "CANBERRA", J("u3", 1, -0.05)],
  [J("w1", 0, -0.05), "SOUNDS RIGHT", "IS RIGHT", J("w1", 4, -0.05)],
  [J("w1", 6, -0.05), "THIS ROUND", "OLD AI WINS", J("w1", 8, -0.03)],
  [J("h1", 0, -0.05), "MADE UP", "SAID AS A FACT", J("h1", 3, -0.05), { steps: [[J("h1", 9, -0.03), "HALLUCINATION"]] }],
  [J("j1", 0, -0.05), "MY SOURCE", "A WHOLE BOOK", J("j1", 4, -0.05), { steps: [[J("j2", 3, -0.05), "EMPTY"]] }],
  [J("s1", 0, -0.05), "SHOW WHERE", "IT COMES FROM", J("s1", 5, -0.05)],
  [J("s1", 7, -0.05), "MAKE IT", "EASY TO CHECK", J("s1", 11, -0.05), { steps: [[J("s1", 15, -0.05), "EASY TO FIX"]] }],
  [J("c1", 0, -0.05), "THIS TIME", "REALLY SURE", J("c1", 3, -0.05)],
  [J("c2", 0, -0.05), "THE CASTLE", "NO", J("c2", 0, 0.12)],
  [J("next", 0, -0.05), "NEXT ROUND", "SAME QUESTION", J("next", 2, -0.05), { steps: [[J("next", 4, -0.05), "TWO ANSWERS"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** a veil of sand behind the headline while the robot fills the whole picture */
export const VEIL = () => [[K.OPEN + 0.12, K.CARD + 0.1]];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["HOTEL ?", H.LAND + 0.15, 0.4, { row: 1, open: 1, becomes: [H.LAND + 0.15, "MADE UP"] }], ["CANBERRA", A.STONE + 0.3, A.STONE + 0.3, { row: 0, side: -1 }], ["OLD AI", V.FLIP + 0.2, V.FLIP + 0.2, { row: 1 }],
  ["SOURCE ?", S.TIED, K.BOOK, { row: 0, open: 1, side: -1, becomes: [S.TIED, "SHOW IT"] }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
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
const thud = (t, v = -15) => [[t - 0.1, "whoosh-fast-medium", v - 6], [t, "impact-heavy-firm", v], [t, "foley-wood-touch", v - 1]], creak = (t, v = -19) => [t, "foley-wood-slide", v];
export const SFX = [
  // the hotel
  [0.08, "mechanical-ratchet-light", -21], [0.3, "sting-bright-short", -19], [J("a1", 2, 0.05), "tone-ding-high", -21], [H.PIN - 0.12, "whoosh-fast-hard", -18], ...hit(H.PIN, -13), [H.PIN + 0.1, "foley-paper-slide", -16], [H.HERE + 0.1, "notification-failure-pluck", -20],
  creak(H.CREAK, -18), creak(H.CREAK + 0.55, -16), creak(H.FALL, -14), [H.FALL + 0.15, "faller-1s-strong", -19], [H.LAND - 0.35, "whoosh-slow-hard", -15], [H.LAND, "cinematic-slam-massive", -10, { len: 1.4 }], [H.LAND, "impact-heavy-hard", -9], [H.LAND + 0.01, "foley-wood-touch", -12], [H.LAND + 0.04, "bass-rumble-short", -20],
  ...thud(H.KB, -15), [H.LEAN + 0.05, "whoosh-slow-medium", -20], [H.SURE, "tone-ding-mid", -17], [H.SURE + 0.02, "mechanical-switch-heavy", -18],
  // the rhyme and the road
  ...R.ROWS.flatMap((t, i) => [[t, "impact-heavy-firm", -14 + i * 0.5], [t, "tone-step-" + (i + 1), -19]]), [R.GAP, "pop-medium-in", -18], [R.STAR - 0.16, "zip-in-hard", -16], [R.STAR, "impact-medium-hard", -14], [R.STAR + 0.02, "notification-success-sparkle", -16], ...row(R.JOB, 0.12, 6, "keyboard-letter-firm", -20),
  [R.ROAD + 0.05, "whoosh-slow-medium", -19], ...R.WORDS.flatMap((t, i) => [[t - 0.1, "swish-hard", -20], [t, "impact-medium-firm", -16], [t + 0.01, "foley-wood-touch", -17]]),
  // the capital
  ...A.ROWS.flatMap((t, i) => [[t, "impact-heavy-firm", -14 + i * 0.5], [t, "tone-step-" + (i + 1), -19]]), [A.GAP, "pop-medium-in", -18], [A.SYD - 0.12, "whoosh-fast-hard", -17], ...hit(A.SYD, -13), [A.SYD + 0.05, "shimmer-short-bright", -17],
  [A.SPLIT, "whoosh-medium-medium", -19], [A.PIN - 0.12, "whoosh-fast-hard", -18], ...hit(A.PIN, -14), [A.PIN + 0.08, "foley-paper-slide", -17], [A.STONE, "mechanical-slider-heavy", -15], ...hit(A.STONE + 0.45, -13), [A.ROUND + 0.1, "whoosh-slow-medium", -18], creak(A.SIDE, -18), [A.KNOCK, "impact-heavy-hard", -14], [A.KNOCK + 0.02, "tone-ding-mid", -18],
  // the empty chair, the empty book
  [K.OPEN - 0.05, "click-snap-firm", -16], creak(K.OPEN, -18), [K.OPEN + 0.25, "whoosh-slow-medium", -19], [K.CHAIR + 0.1, "notification-failure-pluck", -20], [K.CARD - 0.1, "whoosh-fast-medium", -19], [K.CARD, "impact-heavy-firm", -14], [K.CARD + 0.02, "sting-bold-short", -18], [K.SHUT, "mechanical-latch-heavy", -14],
  ...row(K.RUN, 0.12, 4, "impact-light-firm", -20), ...hit(K.BOOK, -13), [K.BOOK + 0.05, "shimmer-short-sparkle", -18], [K.PAGE, "props-box-open", -16], ...[0.24, 0.4, 0.56].map((d) => [K.PAGE + d, "props-page-turn", -16]), [K.MOTH, "swish-soft", -18], [K.MOTH + 0.3, "swish-soft", -20], [J("j2", -1, 0.05), "notification-failure-deflate", -18],
  // three things built onto the answer
  [S.IN + 0.1, "whoosh-medium-medium", -20], [S.ROPE, "zip-out-hard", -17], [S.TIED, "impact-heavy-firm", -15], [S.TIED + 0.02, "tone-step-1", -17], [S.LENS + 0.05, "whoosh-medium-medium", -19], [S.LENS + 0.4, "click-clip-firm", -14], [S.CHECK, "tone-step-3", -17], [S.CHECK + 0.02, "foley-glass-touch", -17], [S.PENCIL, "swish-medium", -18], [S.CROSS, "writing-marker-draw", -15], [S.WRITE, "writing-marker-write", -15], [S.WRITE + 0.02, "tone-step-5", -18], ...hit(S.SOLID, -13), [S.SOLID + 0.05, "notification-success-warm", -16],
  // the castle
  [Z.IN + 0.1, "whoosh-medium-medium", -20], [Z.PULL - 0.05, "foley-fabric-slide", -14], [Z.PULL + 0.1, "sting-bright-short", -17], [Z.NO + 0.02, "swish-medium", -18], [Z.NO + 0.2, "swish-medium", -19], creak(Z.FALL - 0.1, -15), [Z.FALL + 0.4, "whoosh-slow-hard", -16], [Z.LAND, "cinematic-slam-big", -11, { len: 1.2 }], [Z.LAND, "impact-heavy-hard", -10], [Z.LAND + 0.01, "foley-wood-touch", -13],
  // the ball machine
  [M.IN + 0.1, "whoosh-medium-hard", -20], [M.ONE - 0.05, "mechanical-switch-heavy", -18], ...[0, 1, 2, 3, 4, 5].map((i) => [M.ONE + 0.22 + 0.17 * i, "foley-plastic-touch", -15]), [M.ONE + 0.22 + 1.02, "pop-large-in", -15], [M.TWO - 0.05, "mechanical-switch-heavy", -18], ...[0, 1, 2, 3, 4, 5].map((i) => [M.TWO + 0.22 + 0.17 * i, "foley-plastic-touch", -15]), [M.TWO + 0.22 + 1.02, "pop-large-in", -14], [M.TWO + 1.3, "notification-attention-clear", -18],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
