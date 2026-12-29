// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: five minutes"; // for the file only, no section number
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
  ["a1", "kb", "My Z | gets married | at ten! | Where's | the ring?!", { gap: 0.3, hold: { 5: 0.1 } }],
  ["a2", "robot", "Five minutes!", { gap: 0.4 }],
  ["a3", "maps", "Forty-three.", { gap: 0.6 }],
  ["a4", "robot", "I'm nearly | there!", { gap: 0.6 }],
  ["a5", "kb", "Maps, | how can you | know that?", { gap: 0.6 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.55, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["q1", "me", "Box two: | four | superpowers | you never see.", { gap: 0.8, hold: { 1: 0.45 } }],
  ["d1", "maps", "One, | data: | I see how fast | the phones | on the road | move.", { gap: 1.0 }],
  ["d2", "maps", "Two, | patterns: | this bridge | is slow | every Saturday.", { gap: 0.75, hold: { 1: 0.5 } }],
  ["d3", "kb", "Why?", { gap: 0.55 }],
  ["d4", "maps", "No idea. | It just is.", { gap: 1.05, hold: { 1: 0.55 } }],
  ["p1", "maps", "Three, | prediction: | so, | forty-three | minutes.", { gap: 1.7, hold: { 1: 0.3 } }],
  ["s1", "maps", "Four, | the system: | you're on | a scooter. | Take the | small road.", { gap: 0.95, hold: { 6: 0.15 } }],
  ["h1", "robot", "I'm here!", { gap: 2.0 }],
  ["win", "me", "Ten o'clock. | Forty-three | minutes. | Old AI | wins.", { gap: 0.6, hold: { 3: 0.95 } }],
  ["les", "me", "So ask | of every AI: | what does it | know about | the road?", { gap: 1.35, hold: { 4: 0.15 } }],
  ["v1", "kb", "Control, | do you | take Z?", { gap: 1.35 }],
  ["v2", "kb", "No! | Not both | at once!", { gap: 0.85 }],
  ["r1", "robot", "Five minutes!", { gap: 1.75 }],
  ["next", "me", "Next round: | one rabbit. | And then | somebody claps.", { gap: 1.6, hold: { 3: 0.35 } }], // the last line is always called "next"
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
  hook: { MAPS: J("a3", 0, 0.12), MIN: J("a3", 0, 0.42), ROLL: J("a4", 0, 0.05), KNOCK: J("a5", 1, 0.05), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("q1", 0, -0.42) }, // STANDARD, but GO belongs to the line after me1
  door: { IN: J("q1", 0, -0.42), OPEN: J("q1", 1, 0.2), THRU: J("q1", 2, -0.3), CARDS: J("q1", 2, 0.1), TERM: J("q1", 4, 0.02) },
  data: { ON: J("d1", 1, 0.02), PIN: J("d1", 0, -0.1), RUN: J("d1", 2), FAST: J("d1", 5) },
  patterns: { ON: J("d2", 1, 0.02), LIFT: J("d2", 1, 0.1), GLOW: J("d2", 3), WEEKS: J("d2", 6), LEAN: J("d3", 0, -0.35), WHY: J("d3", 0) },
  cow: { IN: J("d4", 0, -0.62), SEE: J("d4", 0, -0.1), BLINK: J("d4", -1, 0.55), OUT: J("p1", 0, -0.5) },
  predict: { ON: J("p1", 1, 0.02), GO: J("p1", 1, 0.1), FLAG: J("p1", 3, 0.05), END: J("p1", 4, 0.3) },
  system: { ON: J("s1", 2, 0.02), PALE: J("s1", 3, 0.02), LANE: J("s1", 7, 0.02), DIVE: J("s1", 9, 0.05) },
  ride: { GO: J("s1", 10, 0.2), ARCH: J("h1", 0, -0.05), STOP: J("h1", 1, 0.08) },
  ten: { CLOCK: J("win", 0, 0.05), FIVE: J("win", 0, 0.45), RIGHT: J("win", 2, 0.05), FALL: J("win", 3, 0.12), RING: J("win", 3, 0.5) },
  verdict: { IN: J("win", 4, -0.45), WIN: J("win", 4, 0.02), FLIP: J("win", 6, 0.45), OUT: J("les", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  lesson: { IN: J("les", 0, -0.4), LIFT: J("les", 5, -0.1), SEE: J("les", 8), DOWN: J("les", -1, 0.55), OUT: J("v1", 0, -0.45) },
  vow: { IN: J("v1", 0, -0.45), LEAN: J("v1", 1), RING: J("v1", -1, 0.02), CLICK: J("v1", -1, 0.45), BACK: J("v2", 1, 0.05), END: J("r1", 0, -0.35) },
  again: { ARMS: J("r1", 0, 0.02), OUT: J("next", 0, -0.35) },
  hat: { IN: J("next", 0, -0.35), EARS: J("next", 2, 0.05), UP: J("next", 3, 0.05), LOOK: J("next", 6) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, door: D, data: A, patterns: P, cow: K, predict: F, system: S, ride: R, ten: X, verdict: V, lesson: M, vow: W, again: G, hat: Z, button: N } = CUE;
/** the light: 0 = day, 1 = evening. Only the last picture, the party, is in the evening */
export const NIGHT = "#A594BC", DIM = [0.06, 0.1, 0.24];
export function dusk(T) {
  const s = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2; };
  return s(Z.IN - 0.05, Z.IN + 0.6) * (1 - s(N.GO - 0.05, N.GO + 0.45));
}
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "WEDDING", "AT 10:00", J("a1", 4, -0.05), { steps: [[J("a1", 6, -0.05), "WHERE'S THE RING"]] }],
  [J("a2", 0, -0.05), "ROBOT SAYS", "5 MINUTES", J("a2", 0, 0.1)],
  [J("a3", 0, -0.05), "MAPS SAYS", "43", H.MIN],
  [J("a4", 0, -0.05), "NEARLY", "THERE !", J("a4", 2, -0.05)],
  [J("a5", 0, -0.05), "HOW DOES IT", "KNOW ?", J("a5", 4, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("q1", 0, -0.05), "4 POWERS", "YOU NEVER SEE", J("q1", 4, -0.05)],
  [J("d1", 0, -0.05), "DATA", "HOW FAST ?", J("d1", 4, -0.05)],
  [J("d2", 0, -0.05), "PATTERNS", "SLOW BRIDGE", J("d2", 2, -0.05), { steps: [[P.WEEKS - 0.05, "EVERY SATURDAY"]] }],
  [J("d3", 0, -0.05), "WHY ?", "NO IDEA", J("d4", 0, -0.05), { steps: [[J("d4", 2, -0.05), "IT JUST IS"]] }],
  [J("p1", 0, -0.05), "PREDICTION", "43 MINUTES", J("p1", 3, -0.05)],
  [J("s1", 0, -0.05), "THE SYSTEM", "IT'S A SCOOTER", J("s1", 6, -0.05), { steps: [[J("s1", 9, -0.05), "SMALL ROAD"]] }],
  [J("h1", 0, -0.05), "I'M HERE !", "IT'S 10:00", X.CLOCK, { steps: [[X.RIGHT, "43 MINUTES"]] }],
  [J("win", 4, -0.05), "MAPS KNEW IT", "OLD AI WINS", J("win", 6, -0.03)],
  [J("les", 0, -0.05), "ASK YOUR AI", "WHAT DO YOU KNOW", J("les", 5, -0.05)],
  [J("v1", 0, -0.05), "CTRL ...", "DO YOU TAKE Z ?", J("v1", 3, -0.05)],
  [J("v2", 0, -0.05), "CTRL + Z", "UNDO !", W.BACK],
  [J("r1", 0, -0.05), "ROBOT SAYS", "5 MINUTES", J("r1", 0, 0.1)],
  [J("next", 0, -0.05), "NEXT ROUND", "1 RABBIT", J("next", 2, -0.05), { steps: [[J("next", 6, -0.05), "DON'T CLAP"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["5 OR 43 ?", H.MIN, H.MIN, { row: 0, open: 1, becomes: [X.RIGHT, "43"] }], ["WHO WINS ?", V.FLIP, C.UX, { row: 0, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI"] }], ["10:00", X.CLOCK, X.CLOCK, { row: 1, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  [0.05, "sting-playful-short", -20], [J("a1", 0), "keyboard-typing-quick-short", -24, { len: 0.8 }], [J("a2", 0, 0.02), "impact-light-firm", -18], [J("a2", 0, 0.05), "pop-medium-in", -20],
  [H.MAPS - 0.14, "whoosh-fast-hard", -19], ...hit(H.MAPS, -13), [H.MIN - 0.16, "transform-grow", -20], [H.MIN, "impact-heavy-firm", -13], [H.MIN + 0.02, "mechanical-latch-heavy", -18],
  [H.ROLL + 0.05, "mechanical-ratchet-light", -21], [H.ROLL + 0.5, "impact-medium-soft", -21], [J("a4", 2, 0.05), "notification-success-sparkle", -22], ...[0, 0.2, 0.4].map((d, i) => [H.KNOCK + d, "foley-wood-touch", -13 - i]), [H.KNOCK + 0.62, "bass-rumble-short", -20], [H.KNOCK + 0.62, "digital-process-subtle", -22],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
  [D.IN + 0.3, "whoosh-medium-medium", -21], [D.OPEN, "click-snap-firm", -17], [D.OPEN + 0.1, "mechanical-slider-heavy", -16], [D.THRU, "whoosh-slow-hard", -18], ...row(D.CARDS, 0.09, 4, "foley-card-touch", -17, 1), [D.TERM, "appear-flip-quick", -18],
  [A.PIN, "impact-heavy-firm", -16], [A.ON, "click-toggle-on-firm", -16], ...row(A.RUN, 0.24, 6, "data-tick", -22), [A.FAST, "whoosh-fast-soft", -22],
  [P.ON, "click-toggle-on-firm", -16], [P.LIFT, "transform-stretch", -18], ...[0, 0.16, 0.32].map((d, i) => [P.LIFT + 0.25 + d, "foley-glass-touch", -17 + i]), ...tones(P.GLOW, 0.14, [1, 3, 5], -20), [P.LEAN, "whoosh-medium-medium", -19], [P.WHY + 0.02, "impact-medium-firm", -18],
  [K.IN, "whoosh-slow-hard", -16], [K.BLINK, "pop-small-in", -24], [K.OUT, "whoosh-slow-medium", -20],
  [F.ON, "click-toggle-on-firm", -16], ...row(F.GO + 0.05, 0.19, 7, "data-tick", -21), [F.FLAG + 0.22, "data-number-land", -16], [F.FLAG + 0.24, "impact-medium-firm", -18],
  [S.ON, "click-toggle-on-firm", -16], [S.PALE, "appear-dissolve", -19], [S.LANE, "shimmer-short-bright", -18], [S.DIVE, "whoosh-slow-hard", -18],
  [R.GO, "transform-stretch", -18], [R.GO + 0.12, "whoosh-slow-medium", -17], [R.GO + 0.85, "whoosh-fast-medium", -19], [R.ARCH, "whoosh-fast-hard", -16], [R.STOP, "impact-heavy-firm", -14], [R.STOP + 0.04, "celebration-popper", -17], [R.STOP + 0.1, "celebration-confetti", -22],
  [X.CLOCK, "mechanical-latch-heavy", -15], [X.CLOCK + 0.02, "props-shop-bell", -17], [X.FIVE, "impact-medium-firm", -17], [X.RIGHT, "impact-heavy-firm", -15], [X.FALL, "faller-1s-soft", -22, { len: 0.4 }], [X.FALL + 0.36, "impact-heavy-hard", -15],
  [M.IN + 0.2, "whoosh-medium-hard", -19], [M.LIFT, "foley-fabric-slide", -14], [M.LIFT + 0.12, "transform-stretch", -20], ...row(M.LIFT + 0.4, 0.1, 4, "pop-small-in", -20, 1), [M.DOWN, "foley-fabric-slide", -15], [M.DOWN + 0.32, "impact-medium-soft", -16],
  [W.IN + 0.15, "whoosh-medium-hard", -19], [W.LEAN, "transform-stretch", -23], [W.RING, "shimmer-short-bright", -18], [W.CLICK, "click-button-firm", -9], [W.CLICK, "impact-heavy-hard", -14],
  [W.BACK, "reverse-whoosh-long-strong", -13, { len: 1.5 }], [W.BACK, "swish-hard", -15], ...row(W.BACK + 0.15, 0.17, 7, "time-clock", -20, 0, { len: 0.16 }), [W.END, "impact-heavy-firm", -13], [W.END + 0.02, "move-spring", -19],
  [G.ARMS, "pop-medium-in", -19], [Z.IN + 0.1, "whoosh-slow-medium", -18], [Z.EARS, "pop-medium-in", -17], [Z.EARS + 0.3, "pop-medium-bubble", -17], [Z.LOOK + 0.1, "foley-fabric-touch", -16],
];
