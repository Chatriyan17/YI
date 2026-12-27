// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: No Way Back"; // for the file only, no section number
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
  ["a1", "pc", "One day. | No AI. | I dare you.", { gap: 0.4, hold: { 1: 0.1, 3: 0.1 } }],
  ["a2", "claude", "What do they | do instead?", { gap: 0.35 }],
  ["a3", "pc", "Open | ten websites. | Read them all. | One by one.", { gap: 0.3, hold: { 2: 0.15, 5: 0.1 } }],
  ["a4", "gpt", "Who would | do that?", { gap: 0.4 }],
  ["a5", "pc", "Everybody. | People always | come back | to me.", { gap: 0.35, hold: { 0: 0.15 } }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.25, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Let's test it. | On you.", { gap: 0.75, hold: { 2: 0.1 } }],
  ["b2", "me", "You pay | with UPI. | Back to | counting coins?", { gap: 0.35, hold: { 3: 0.25 } }],
  ["b3", "pc", "Maybe.", { gap: 0.45 }],
  ["c1", "me", "You book cabs | on your phone. | Back to | waving at autos?", { gap: 0.75, hold: { 5: 0.15 } }],
  ["c2", "pc", "In the rain? | No.", { gap: 0.5, hold: { 2: 0.35 } }],
  ["c3", "me", "Times | you'd go back: | zero.", { gap: 0.4, hold: { 3: 0.1 } }],
  // the arrow gets the most room of all: five ways to operate a computer go by after "decades", and it turns after "2022"
  ["d1", "me", "For decades, | you adjusted | to the computer. | Since 2022, | it adjusts | to you.", { gap: 1.6, hold: { 1: 2.6, 6: 0.45, 8: 1.15 } }],
  ["win", "me", "New AI | wins. | Nobody | goes back to | the harder way.", { gap: 1.5, hold: { 2: 0.3 } }],
  ["e1", "ppt", "That's why | I have | Copilot now.", { gap: 0.6 }],
  ["e2", "pc", "Traitor.", { gap: 0.5 }],
  ["f1", "me", "The tools | will change. | The direction | won't.", { gap: 1.25, hold: { 3: 0.35 } }],
  ["next", "me", "Next round: | what does AI | actually do | for you?", { gap: 0.85, hold: { 1: 0.15 } }], // the last line is always called "next"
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
  hook: { SIGN: 0.4, CL: J("a2", 0, 0.05), BOOKS: Array.from({ length: 10 }, (_, i) => J("a3", 1, 0.1) + (i * (at("a3", -1) + 0.1 - J("a3", 1, 0.1))) / 9), GPT: J("a4", 0), DOOR: J("a5", 0, -0.35), OPEN: J("a5", 1), ME: J("a5", 5), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  test: { IN: J("b1", 0, -0.3), TEST: J("b1", 1), YOU: J("b1", 4, 0.05), PHONE: J("b2", 0, 0.05), PAID: J("b2", 3, 0.1), COINS: J("b2", 4, 0.05), PC: J("b3", 0, -0.2), SLIP: J("b3", -1, 0.05), OUT: J("c1", 0, -0.35) },
  rain: { IN: J("c1", 0, -0.35), PHONE: J("c1", 1, 0.05), CAR: J("c1", 5), AUTO: J("c1", 6), UMB: J("c2", 0), NO: J("c2", 3, 0.05), CAB: J("c3", 0, 0.1), ZERO: J("c3", 4, 0.1), OUT: J("d1", 0, -0.75) },
  arrow: { IN: J("d1", 0, -0.75), LAND: J("d1", 0, 0.05), PARTS: [0, 1, 2, 3, 4].map((i) => J("d1", 1, 0.1 + i * 0.7)), COMP: J("d1", 6), DATE: J("d1", 8, 0.12), GPT: J("d1", 8, 0.5), TURN: J("d1", 9, -0.7), THERE: J("d1", 12, 0.12), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("e1", 0, -0.45) }, // STANDARD: FLIP lands just after "wins"
  traitor: { IN: J("e1", 0, -0.45), HOP: J("e1", 2), BLOCK: J("e1", 4, -0.02), TRAITOR: J("e2", 0), AWAY: J("e2", -1, 0.5), OUT: J("f1", 0, -0.3) },
  tools: { IN: J("f1", 0, -0.3), SWAP: [0, 1, 2, 3].map((i) => J("f1", 0, 0.12) + i * (at("f1", 3) + 0.25 - J("f1", 0, 0.12)) / 3), RAM: J("f1", 6, 0.08), GIFT: J("next", 0, -0.3), LAND: J("next", 1, 0.1), WHAT: J("next", 2), DO: J("next", 6), YOU: J("next", 8, 0.05) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, test: X, rain: R, arrow: W, traitor: K, tools: Q, verdict: V, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "1 DAY", "NO AI", J("a1", 2, -0.05)],
  [J("a2", 0, -0.05), "NO AI", "SO WHAT THEN ?", J("a2", 3, -0.05)],
  [J("a3", 0, -0.05), "WEBSITES", "1", H.BOOKS[0], { steps: H.BOOKS.slice(1).map((t, i) => [t, String(i + 2)]) }],
  [J("a4", 0, -0.05), "WHO WOULD", "DO THAT ?", J("a4", 2, -0.05)],
  [J("a5", 0, -0.05), "EVERYBODY", "COMES BACK ?", J("a5", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "THE TEST", "IS ON YOU", J("b1", 3, -0.05)],
  [J("b2", 0, -0.05), "UPI", "OR COINS ?", J("b2", 4, -0.05)],
  [J("c1", 0, -0.05), "CAB APP", "OR WAVING ?", J("c1", 6, -0.05)],
  [J("c2", 0, -0.05), "IN THE RAIN ?", "NO", R.NO - 0.05],
  [J("c3", 0, -0.05), "YOU'D GO BACK", "0 TIMES", R.ZERO - 0.05],
  [J("d1", 0, -0.05), "YOU LEARNED", "PUNCHED CARDS", W.PARTS[0] - 0.05, { steps: ["COMMANDS", "THE MOUSE", "MENUS", "TOUCH"].map((t, i) => [W.PARTS[i + 1] - 0.05, t]) }],
  [J("d1", 2, -0.05), "YOU ADJUSTED", "TO IT", J("d1", 4, -0.05)],
  [J("d1", 7, -0.05), "SINCE 2022", "IT ADJUSTS", J("d1", 9, -0.05), { steps: [[W.THERE - 0.05, "TO YOU"]] }],
  [J("win", 0, -0.05), "THIS ROUND", "NEW AI WINS", J("win", 2, -0.03), { steps: [[J("win", 4, -0.05), "NO WAY BACK"]] }],
  [J("e1", 0, -0.05), "POWERPOINT", "HAS COPILOT", K.BLOCK - 0.05],
  [J("e2", 0, -0.05), "POWERPOINT", "TRAITOR", J("e2", 0, 0.05)],
  [J("f1", 0, -0.05), "TOOLS", "CHANGE", J("f1", 3, -0.05)],
  [J("f1", 4, -0.05), "THE DIRECTION", "STAYS", J("f1", 6, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "WHAT DOES AI DO ?", J("next", 2, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["GO BACK ?", R.ZERO, X.YOU, { row: 0, open: 1, side: -1, becomes: [R.ZERO + 0.2, "0 OF 2"] }], ["30 NOV 2022", W.DATE, W.DATE, { row: 1, side: -1 }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI"] }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  // the sign slams down, ten books pile up on you, a door opens
  [H.SIGN - 0.12, "whoosh-fast-hard", -19], ...hit(H.SIGN, -13), [H.SIGN + 0.03, "foley-wood-touch", -16], [H.CL - 0.2, "whoosh-medium-medium", -21], [H.CL + 0.05, "impact-medium-firm", -18], [H.CL + 0.1, "shimmer-short-bright", -25],
  ...H.BOOKS.flatMap((t, i) => [[t, "props-book-close", -17 + 0.3 * i], [t, "impact-heavy-firm", -21 + 0.7 * i]]), [H.GPT, "impact-medium-hard", -17], [H.DOOR + 0.1, "whoosh-medium-medium", -20], [H.DOOR + 0.35, "impact-heavy-firm", -16], [H.OPEN, "mechanical-latch-light", -17], [H.OPEN + 0.1, "foley-wood-slide", -19], [H.ME, "transform-stretch", -20],
  // the test, one: PAID, or a hill of coins
  [X.IN + 0.15, "whoosh-medium-hard", -19], [X.TEST, "impact-medium-firm", -18], [X.YOU, "impact-heavy-firm", -15], [X.YOU, "pop-large-in", -18], [X.PHONE - 0.1, "whoosh-fast-medium", -20], [X.PHONE, "impact-medium-hard", -17], [X.PAID, "notification-success-ding-ding", -15], [X.COINS, "money-coins-pour", -15], [X.COINS + 0.45, "impact-heavy-soft", -17], [X.PC + 0.2, "impact-heavy-firm", -17], [X.SLIP, "money-coin-drop", -18], [X.SLIP + 0.12, "transform-deflate", -20],
  // the test, two: rain, an auto, a cab
  [R.IN + 0.15, "whoosh-medium-hard", -19], ...row(R.IN + 0.6, 0.9, 5, "props-drip", -26), [R.PHONE, "impact-medium-hard", -17], [R.CAR, "notification-message-in-clear", -17], [R.AUTO + 0.25, "whoosh-slow-hard", -17], [R.AUTO + 0.75, "foley-plastic-slide", -22], [R.AUTO + 1.3, "whoosh-medium-hard", -18], [R.AUTO + 1.35, "props-splash", -17], [R.UMB, "foley-fabric-slide", -17], [R.UMB + 0.1, "pop-large-in", -18], [R.NO, "impact-heavy-firm", -16], [R.CAB + 0.1, "whoosh-medium-hard", -19], [R.CAB + 0.55, "props-shop-bell", -20], ...hit(R.ZERO, -12), [R.ZERO + 0.02, "props-splash", -17],
  // the arrow
  [W.IN + 0.15, "whoosh-medium-hard", -19], [W.LAND, "cinematic-slam-massive", -13, { len: 1.8 }], ...hit(W.LAND, -12), ...W.PARTS.flatMap((t, i) => [[t, "impact-medium-firm", -15 - i], [t + 0.02, "tone-step-" + (5 - i), -20]]), [W.COMP, "mechanical-latch-heavy", -17],
  [W.DATE - 0.1, "whoosh-fast-hard", -18], ...hit(W.DATE, -11, { duck: 1 }), [W.DATE, "cinematic-metal-big", -17, { len: 1.4 }], [W.GPT, "impact-medium-firm", -17], [W.TURN, "mechanical-ratchet-heavy", -18], [W.TURN + 0.25, "whoosh-slow-hard", -14], [W.TURN + 0.05, "bass-rumble-short", -20], [W.THERE, "cinematic-slam-massive", -11, { len: 1.8, duck: 1 }], [W.THERE, "impact-heavy-hard", -11, { duck: 1 }], [W.THERE + 0.12, "sting-warm-short", -16], [W.THERE + 0.35, "mechanical-slider-heavy", -20],
  // Copilot, and the silence after "Traitor."
  [K.IN + 0.15, "whoosh-medium-hard", -19], [K.HOP, "whoosh-medium-medium", -21], [K.BLOCK, "impact-heavy-firm", -14], [K.BLOCK + 0.04, "notification-success-flourish", -18], [K.AWAY, "mechanical-slider-heavy", -18], [K.AWAY + 0.6, "impact-heavy-soft", -18],
  // the tools change, the arrow doesn't; the present
  [Q.IN + 0.15, "whoosh-medium-hard", -19], ...Q.SWAP.flatMap((t, i) => [[t, "impact-medium-firm", -18], [t, "tone-step-" + (i + 1), -20], [t + 0.05, "swish-medium", -21]]), [Q.RAM - 0.15, "whoosh-fast-hard", -18], [Q.RAM, "cinematic-metal-big", -14, { len: 1.3 }], [Q.RAM, "impact-heavy-hard", -14], [Q.RAM + 0.5, "impact-heavy-soft", -18],
  [Q.GIFT + 0.15, "whoosh-medium-hard", -19], ...hit(Q.LAND, -13), [Q.LAND + 0.05, "shimmer-medium-sparkle", -21], ...row(Q.DO, 0.16, 3, "props-box-open", -21), [Q.YOU, "pop-large-bubble", -18],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
