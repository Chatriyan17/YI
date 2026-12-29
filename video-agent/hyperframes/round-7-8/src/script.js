// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: faster at what"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref", YOU = "you"; // YOU: your own things, on brick
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], robot: ["Robot", NEW], me: ["Chatriyan", REF], brain: ["Brain", YOU],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], photos: ["Google Photos", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD], clock: ["Alarm Clock", OLD],
  washer: ["Washing Machine", OLD], loco: ["The Rocket", OLD], press: ["Printing Press", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, photos: 1, swiggy: 1, yt: 1, theme: 1, clock: 1, washer: 1, loco: 1, press: 1, robot: 1, brain: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "robot", "A thousand | times FASTER!", { gap: 1.45 }],
  ["a2", "kb", "Sold! | Faster | at what?", { gap: 0.12, hold: { 0: 0.5 } }],
  ["a3", "robot", "At being | fast!", { gap: 0.18 }],
  ["a4", "kb", "It's EMPTY!", { gap: 1.95 }], // the box stops, the lid opens, and there's a moment of nothing
  ["a5", "kb", "What did I | just BUY?!", { gap: 0.4 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.7, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Nothing. | But a | thousand times | faster.", { gap: 0.75, hold: { 0: 0.15 } }],
  ["s1", "robot", "Speed! | Scale! | Superpowers | thirteen and | fourteen!", { gap: 1.35, hold: { 0: 0.12, 1: 0.12 } }],
  ["s2", "me", "No. | How fast, | how many: | those are | numbers. | What it DOES, | that's the | superpower.", { gap: 0.8 }],
  ["d1", "loco", "I'm | the Rocket. | Faster since | 1829!", { gap: 1.25 }],
  ["d2", "press", "Faster since | 1455!", { gap: 0.3 }],
  ["d3", "kb", "Grandma?!", { gap: 0.35 }],
  ["d4", "me", "Every new | machine | was faster. | So what do | you DO? | Forbidden word: | faster.", { gap: 0.75 }],
  ["e1", "loco", "I bring | people home.", { gap: 0.6 }],
  ["e2", "press", "I give them | books.", { gap: 0.85 }],
  ["e3", "robot", "I'm… | quicker?", { gap: 0.95, hold: { 0: 0.45 } }],
  ["e4", "robot", "Speedy? | Zoom?", { gap: 0.55, hold: { 0: 0.3 } }],
  ["win", "me", "Two to | nothing. | Old AI | wins.", { gap: 0.8 }],
  ["g1", "kb", "Control, C. | Don't tell Z.", { gap: 1.5, hold: { 0: 0.5 } }], // CTRL looks round first
  ["g2", "me", "Only faster? | Copied | in a second. | So ask: | faster | at WHAT?", { gap: 0.75 }],
  ["h1", "robot", "A thousand | times… | SLOWER!", { gap: 0.95, hold: { 2: 0.45 } }],
  ["next", "me", "Next round: | your AC | has a | superpower. | It never | told you.", { gap: 1.0 }], // the last line is always called "next"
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
  hook: { ZOOM: 0.3, GONE: 0.8, PROUD: 1.0, SOLD: J("a2", 0, 0.12), LAP: J("a3", 0), DING: J("a3", -1, 0.35), LID: J("a3", -1, 0.62), MOTH: J("a3", -1, 1.0), PEEK: J("a4", 0), TURN: J("a5", 0, 0.1), SHAKE: J("a5", 2), SLIP: J("a5", 4, 0.1), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  sum: { IN: J("b1", 0, -0.3), HITS: [J("b1", 0, 0.05), J("b1", 1, 0.02), J("b1", 3), J("b1", 4, 0.02)], ROLL: J("b1", 4, 0.3), STILL: J("b1", -1, 0.3), AWAY: J("s1", 0, -0.5), OUT: J("s1", 0, -0.35) }, // 1,000, ×, 0, =, and then the other 0
  keys: { IN: J("s1", 0, -0.35), HITS: [J("s1", 0, 0.12), J("s1", 1, 0.12)], TRY: [J("s1", -1, 0.12), J("s1", -1, 0.42)], NO: J("s2", 0, 0.05), TURN: [J("s2", 1), J("s2", 3)], CLIP: [J("s2", 5, 0.05), J("s2", 7, 0.05)], DOES: J("s2", 10, 0.05), FAST: J("s2", 11, 0.1), MANY: J("s2", 13, 0.1), OUT: J("d1", 0, -0.75),
    PLAY: [[0, "c4"], [0.16, "e4"], [0.32, "g4"], [0.48, "b4"], [0.64, "g4"]].map(([d, n]) => [J("s2", 11, 0.1 + d), "note-" + n]).concat([["c4", "e4", "g4"], ["d4", "fs4", "a4"], ["c4", "e4", "g4", "b4"]].flatMap((c, i) => c.map((n) => [J("s2", 13, 0.1 + 0.24 * i), "note-" + n]))) },
  old: { IN: J("d1", 0, -0.75), LOCO: J("d1", 1, 0.1), YEAR: J("d1", 5), PRESS: J("d2", 0, -0.02), SHEET: J("d2", 2), KB: J("d3", 0), TYPE: J("d3", -1, 0.1), WIDE: J("d4", 2), OUT: J("d4", 5, -0.3) },
  quiz: { IN: J("d4", 5, -0.3), SIGN: J("d4", 10, 0.05), HOST: J("d4", 12, 0.12), HOME: J("e1", 0, -0.25), DOOR: J("e1", 1), HUG: J("e1", 3, 0.25), UP1: J("e1", -1, 0.25), BOOK: J("e2", 0), READ: J("e2", 3, 0.12), UP2: J("e2", -1, 0.3), ROB: J("e3", 0, -0.35), DOWN: [J("e3", 1, 0.35), J("e4", 0, 0.38), J("e4", 1, 0.32)], OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 5, 0.42), OUT: J("g1", 0, -0.55) }, // STANDARD: FLIP lands just after "wins"
  copy: { IN: J("g1", 0, -0.55), LEFT: J("g1", 0, -0.12), RIGHT: J("g1", 0, 0.28), CLICK: [0, 0.42, 0.84, 1.26].map((d) => J("g1", 1, 0.08 + d)), WALL: J("g2", 0, -0.2), PICK: J("g2", 2), WRITE: J("g2", 6, -0.1), DONE: J("g2", -1, 0.35), OUT: J("h1", 0, -0.4) },
  slow: { IN: J("h1", 0, -0.4), SLOWER: J("h1", 3), UP: J("next", 0, -0.3), GLOW: J("next", 6, 0.05), HUSH: J("next", 8) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, sum: U, keys: K, old: O, quiz: Q, copy: Y, slow: Z, verdict: V, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "1,000 TIMES", "FASTER", -1],
  [J("a2", 0, -0.05), "SOLD !", "AT WHAT ?", J("a2", 1, -0.05)],
  [J("a3", 0, -0.05), "AT BEING", "FAST", J("a3", 2, -0.05)],
  [H.LID, "INSIDE :", "NOTHING", J("a4", 0, -0.05)],
  [J("a5", 0, -0.05), "WHAT DID I", "JUST BUY ?", J("a5", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "NOTHING", "BUT FASTER", J("b1", 4, -0.05)],
  [J("s1", 0, -0.05), "SPEED", "+ SCALE", J("s1", 1, -0.05), { steps: [[J("s1", 2, -0.05), "SUPERPOWERS ?"]] }],
  [J("s2", 0, -0.05), "HOW FAST ?", "JUST A NUMBER", J("s2", 7, -0.05)],
  [J("s2", 8, -0.05), "WHAT IT DOES", "= SUPERPOWER", J("s2", 13, -0.05)],
  [J("d1", 0, -0.05), "FASTER", "SINCE 1829", J("d1", 5, -0.05), { steps: [[J("d2", 2, -0.05), "SINCE 1455"]] }],
  [J("d3", 0, -0.05), "GRANDMA ?!", "SAME A, B, C", J("d3", -1, 0.1)],
  [J("d4", 5, -0.05), "WHAT DO", "YOU DO ?", J("d4", 9, -0.05)],
  [J("d4", 10, -0.05), "FORBIDDEN", "FASTER", J("d4", 12, -0.03)],
  [J("e1", 0, -0.05), "I BRING", "PEOPLE HOME", J("e1", 2, -0.05)],
  [J("e2", 0, -0.05), "I GIVE THEM", "BOOKS", J("e2", 3, -0.05)],
  [J("e3", 0, -0.05), "I'M ...", "QUICKER ?", J("e3", 1, -0.05), { steps: [[J("e4", 0, -0.05), "SPEEDY ?"], [J("e4", 1, -0.05), "ZOOM ?"]] }],
  [J("win", 0, -0.05), "2 TO 0", "OLD AI WINS", J("win", 5, -0.03)],
  [J("g1", 0, -0.05), "CTRL + C", "DON'T TELL Z", J("g1", 2, -0.05)],
  [J("g2", 0, -0.05), "ONLY FASTER ?", "COPIED", J("g2", 2, -0.05)],
  [J("g2", 6, -0.05), "SO ASK", "AT WHAT ?", J("g2", 9, -0.05)],
  [J("h1", 0, -0.05), "1,000 TIMES", "SLOWER", J("h1", 3, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "YOUR AC", J("next", 2, -0.05), { steps: [[J("next", 6, -0.05), "A SUPERPOWER"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** a veil of sand behind the headline while the wooden frame of the press stands there */
export const VEIL = () => [[O.TYPE - 0.05, O.WIDE + 0.12]];
/** the last picture is quiet: a little evening, so the light under the flap can be seen */
export const NIGHT = "#B79CB4", DIM = [0.3, 0.25, 0.3], dusk = (T) => 0.8 * Math.min(1, Math.max(0, (T - Z.UP) / 0.9)) * (1 - Math.min(1, Math.max(0, (T - N.GO + 0.1) / 0.4)));
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["1,000 × 0", U.ROLL, U.ROLL, { row: 0 }], ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI 2:0"] }], ["SINCE 1455", O.SHEET, O.SHEET, { row: 0 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  [0.02, "bass-rumble-short", -17], [H.ZOOM + 0.1, "whoosh-fast-hard", -10], [H.ZOOM + 0.16, "boom-hit-medium", -13, { len: 1.2 }], [H.GONE + 0.05, "whoosh-slow-soft", -21],
  ...hit(H.SOLD, -15), [H.SOLD, "money-coins-pour", -12], [H.LAP - 0.1, "whoosh-fast-hard", -14], [H.LAP + 0.35, "whoosh-fast-hard", -14], [H.LAP + 0.75, "whoosh-fast-medium", -16], [H.DING, "tone-ding-high", -14], [H.DING, "impact-light-firm", -18], [H.LID, "props-box-open", -14], [H.MOTH + 0.2, "foley-fabric-touch", -24],
  [H.TURN, "whoosh-medium-hard", -17], [H.TURN + 0.3, "impact-medium-firm", -16], ...row(H.SHAKE, 0.24, 3, "foley-wood-touch", -16), [H.SLIP, "foley-paper-slide", -15],
  [U.IN + 0.15, "whoosh-medium-hard", -20], ...U.HITS.flatMap((t, i) => [[t, "cinematic-slam-big", -14 + (i ? -3 : 0), { len: 1.1 }], [t, "impact-heavy-firm", -15]]), [U.ROLL - 0.1, "foley-wood-slide", -17], [U.STILL, "impact-medium-firm", -16], [U.STILL + 0.03, "transform-deflate", -18], [U.AWAY - 0.1, "foley-wood-slide", -18],
  [K.IN + 0.15, "whoosh-medium-hard", -20], ...K.HITS.map((t) => [t, "impact-heavy-hard", -14]), ...K.TRY.map((t) => [t, "foley-wood-touch", -13]), [K.NO, "pop-large-out", -17], ...K.TURN.map((t) => [t, "whoosh-fast-medium", -19]), ...K.CLIP.map((t) => [t, "mechanical-latch-heavy", -15]), [K.DOES, "note-g4", -13], ...K.PLAY.map(([t, n]) => [t, n, -15]),
  [O.IN + 0.05, "transform-deflate", -14], [O.LOCO - 0.1, "note-e5", -14], [O.LOCO - 0.1, "note-g5", -14], ...row(O.IN + 0.45, 0.42, 4, "impact-medium-soft", -17), [O.YEAR, "impact-heavy-firm", -16], ...hit(O.PRESS, -12), [O.PRESS + 0.25, "mechanical-latch-heavy", -17], [O.SHEET, "foley-paper-slide", -14], [O.KB, "impact-medium-hard", -17], ...row(O.TYPE + 0.15, 0.2, 3, "foley-wood-touch", -16),
  [Q.IN + 0.15, "whoosh-medium-hard", -20], ...row(Q.IN + 0.5, 0.1, 3, "impact-heavy-firm", -17), [Q.SIGN, "impact-medium-hard", -16], [Q.HOST, "digital-denied", -12], [Q.HOME + 0.1, "foley-wood-slide", -20], [Q.DOOR, "mechanical-latch-heavy", -17], [Q.HUG, "pop-large-bubble", -16], [Q.UP1, "mechanical-slider-heavy", -16], [Q.UP1 + 0.3, "tone-ding-high", -14], [Q.BOOK + 0.1, "whoosh-medium-medium", -18], [Q.READ, "impact-medium-firm", -16], [Q.READ + 0.25, "foley-paper-slide", -18], [Q.UP2, "mechanical-slider-heavy", -16], [Q.UP2 + 0.3, "tone-ding-high", -13],
  ...Q.DOWN.flatMap((t, i) => [[t, "digital-denied", -11], [t + 0.08, "transform-deflate", -16], [t + 0.3, "impact-heavy-firm", -17 + i]]),
  [Y.IN + 0.15, "whoosh-medium-hard", -20], [Y.LEFT, "pop-small-in", -21], [Y.RIGHT, "pop-small-in", -21], ...Y.CLICK.flatMap((t, i) => [[t, "keyboard-space-firm", -12], [t + 0.04, i < 3 ? "pop-medium-in" : "impact-heavy-hard", -15]]), [Y.WALL, "whoosh-medium-medium", -20], [Y.PICK, "foley-wood-slide", -17], ...row(Y.WRITE + 0.1, 0.42, 4, "foley-paper-slide", -20), [Y.DONE, "tone-ding-high", -15],
  [Z.IN + 0.15, "whoosh-slow-soft", -22], [Z.SLOWER, "transform-deflate", -15], [Z.UP + 0.1, "whoosh-slow-soft", -23], [Z.GLOW, "tone-ding-mid", -22],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
