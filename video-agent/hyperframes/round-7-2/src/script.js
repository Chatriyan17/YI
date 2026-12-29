// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// THE LINES, HEADS, FLAGS AND SOUNDS BELOW ARE AN EXAMPLE. The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: Pizza box"; // for the file only, no section number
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
  ["a1", "robot", "Soup is here!", { gap: 0.55 }],
  ["a2", "kb", "In a | pizza box?!", { gap: 0.5 }],
  ["a3", "robot", "It's flat! | It's fast!", { gap: 0.55 }],
  ["a4", "kb", "Not on | my keys!", { gap: 0.4 }],
  ["a5", "pc", "Good soup. | Wrong box. | Why?", { gap: 1.25, hold: { 1: 0.15, 3: 0.75 } }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.4, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Twelve superpowers, | three boxes. | Five | understand you. | Four understand | the system. | Three do | the work.", { gap: 0.75, hold: { 1: 0.25, 3: 0.2, 6: 0.3, 10: 0.3 } }],
  ["k1", "kb", "I have | a microphone!", { gap: 0.5 }],
  ["f1", "me", "That's a feature. | Understanding | your voice: | that's | a capability.", { gap: 1.05, hold: { 2: 0.3 } }],
  ["o1", "me", "One soup, | not spicy. | Only | box three.", { gap: 0.95, hold: { 3: 0.2 } }],
  ["r2", "robot", "Soup! | Soup! | Soup!", { gap: 0.5, hold: { 0: 0.12, 1: 0.12 } }],
  ["o2", "me", "Nobody listened. | Only | box one.", { gap: 0.9, hold: { 1: 0.25 } }],
  ["g1", "gpt", "Not spicy. | I understand.", { gap: 0.55 }],
  ["k2", "kb", "And the soup?", { gap: 0.35 }],
  ["g2", "gpt", "I understand | you're hungry.", { gap: 0.35 }],
  ["o3", "me", "One and three: | right soup, | pizza box.", { gap: 1.2, hold: { 2: 0.35, 4: 0.55 } }],
  ["p2", "pc", "Soup goes | in a bowl. | That's | the system.", { gap: 1.3, hold: { 4: 0.35 } }],
  ["win", "me", "All three: | dinner! | No box | wins alone. | It's a draw.", { gap: 0.65, hold: { 1: 0.75, 2: 0.4, 6: 0.25 } }],
  ["l1", "me", "So ask: | does it | understand me? | Does it fit? | Does it do | the work?", { gap: 1.15 }],
  ["r3", "robot", "Dessert!", { gap: 0.55 }],
  ["next", "me", "Next round: | ask for a thing | you can't name.", { gap: 1.55 }], // the last line is always called "next"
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
  hook: { SHOUT: J("a1", 0), BACK: J("a2", 0, -0.12), PLOP: J("a2", 0, 0.2), SPIN: J("a3", 0, -0.15), WAVE: J("a4", 0, -0.1), KEYS: J("a4", -1, 0.35), SPOON: J("a5", 0, -0.75), LIKE: J("a5", 0, 0.05), KNOCK: J("a5", 2, 0.05), DROP: J("a5", 3, 0.35), WHY: J("a5", 4), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.42) }, // STANDARD, but GO belongs to the line after me1
  cards: { IN: J("b1", 0, -0.42), TURN: J("b1", 1, -0.05), FALL: [J("b1", 4, -0.05), J("b1", 7, -0.05), J("b1", 11, -0.05)], END: J("k1", 0, -0.2) },
  mic: { IN: J("k1", 0, -0.35), THROW: J("k1", 3, 0.35), SPIT: J("k1", 3, 0.95), LAND: J("f1", 2, 0.12), CARD: J("f1", 3, 0.02), TERM: J("f1", 8, 0.02), OUT: J("o1", 0, -0.35) },
  three: { SLIP: J("o1", 0, -0.2), OPEN: J("o1", 4, 0.1), HIT: [J("r2", 0, 0.12), J("r2", 1, 0.12), J("r2", 2, 0.12)], SMOKE: J("r2", -1, 0.1), SHUT: J("o2", 2, 0.05) },
  one: { IN: J("o2", 2, -0.1), OPEN: J("o2", 3, 0), SLIP: J("o2", 4, 0.1), BELL: J("g1", 0, -0.12), GOT: J("g1", 3, 0.05), SPOON: J("k2", 0, 0), FEEL: J("g2", 1, 0.05), COLD: J("g2", -1, 0) },
  both: { IN: J("o3", 0, -0.4), RUN: J("o3", 0, 0), POUR: J("o3", 3, 0.02), BOX: J("o3", 5, 0), GO: J("o3", 6, 0.1) },
  two: { IN: J("p2", 0, -0.62), OPEN: J("p2", 0, -0.35), BOWL: J("p2", 4, 0.02), SYS: J("p2", 6, 0) },
  all: { IN: J("win", 0, -0.42), RUN: J("win", 0, -0.1), LAND: J("win", 1, 0.55), POUR: J("win", 2, -0.35), DINNER: J("win", 2, 0.1), ALONE: J("win", 3, 0) },
  verdict: { IN: J("win", 7, -0.35), WIN: J("win", 7, 0.1), FLIP: J("win", 9, 0.45), ALL: J("win", 9, 0.5), OUT: J("l1", 0, -0.35) }, // STANDARD: FLIP lands just after "draw"
  ask: { IN: J("l1", 0, -0.4), Q: [J("l1", 2, -0.05), J("l1", 6, -0.05), J("l1", 9, -0.05)], TICK: [J("l1", 5, 0.2), J("l1", 8, 0.18), J("l1", 13, 0.2)] },
  sweet: { SHUT: J("r3", 0, -0.42), HERE: J("r3", 0, 0.05), DRIP: J("r3", -1, 0.35), OUT: J("next", 0, -0.3) },
  tap: { IN: J("next", 0, -0.3), DROP: J("next", -1, 0.08) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, cards: B, mic: M, three: R, one: U, both: P, two: S2, all: A, verdict: V, ask: Q, sweet: D, tap: W, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "SOUP !", "IN A PIZZA BOX", J("a2", 2, -0.05)],
  [J("a3", 0, -0.05), "IT'S FLAT", "IT'S FAST", J("a3", 2, -0.05)],
  [J("a4", 0, -0.05), "NOT ON", "MY KEYS !", J("a4", 2, -0.05)],
  [J("a5", 0, -0.05), "GOOD SOUP", "WRONG BOX", J("a5", 2, -0.05), { steps: [[J("a5", 4, -0.05), "WHY ?"]] }],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "12 POWERS", "3 BOXES", J("b1", 2, -0.05), { steps: [[B.FALL[0], "5: IT GETS YOU"], [B.FALL[1], "4: THE SYSTEM"], [B.FALL[2], "3: THE WORK"]] }],
  [J("k1", 0, -0.05), "I HAVE", "A MICROPHONE", J("k1", 2, -0.05)],
  [J("f1", 0, -0.05), "A MICROPHONE", "= FEATURE", J("f1", 2, -0.05)],
  [J("f1", 3, -0.05), "IT GETS YOU", "= CAPABILITY", J("f1", 6, -0.05)],
  [J("o1", 0, -0.05), "1 SOUP", "NOT SPICY", J("o1", 2, -0.05), { steps: [[J("o1", 4, -0.05), "ONLY BOX 3"]] }],
  [J("r2", 0, -0.05), "SOUP FOR", "EVERYBODY !", R.HIT[1]],
  [R.SMOKE, "TOO SPICY", "0 DINNERS", R.SMOKE + 0.4],
  [J("o2", 0, -0.05), "IT NEVER", "LISTENED", J("o2", 1, -0.05), { steps: [[J("o2", 2, -0.05), "ONLY BOX 1"]] }],
  [J("g1", 0, -0.05), "NOT SPICY", "UNDERSTOOD", J("g1", 2, -0.05)],
  [J("k2", 0, -0.05), "AND THE", "SOUP ?", J("k2", 2, -0.05)],
  [J("g2", 0, -0.05), "IT GETS YOU", "0 DINNERS", U.COLD + 0.1],
  [J("o3", 0, -0.05), "BOX 1 + 3", "RIGHT SOUP", J("o3", 3, -0.05), { steps: [[P.BOX, "PIZZA BOX !"]] }],
  [J("p2", 0, -0.05), "SOUP GOES", "IN A BOWL", J("p2", 2, -0.05), { steps: [[S2.SYS, "THE SYSTEM"]] }],
  [J("win", 0, -0.05), "ALL 3", "DINNER !", J("win", 2, -0.05)],
  [J("win", 3, -0.05), "NO BOX", "WINS ALONE", J("win", 5, -0.05), { steps: [[J("win", 9, -0.03), "IT'S A DRAW"]] }],
  [J("l1", 0, -0.05), "SO ASK", "3 QUESTIONS", J("l1", 1, -0.05)],
  [J("r3", 0, -0.05), "DESSERT !", "IN A LETTER", D.DRIP],
  [J("next", 0, -0.05), "NEXT ROUND", "WITHOUT A NAME", J("next", 7, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHY ?", P.GO, H.WHY, { row: 1, open: 1, side: -1, becomes: [P.GO + 0.2, "BOX 2 SHUT"] }], ["CAPABILITY", M.TERM, M.TERM, { row: 0 }], ["DRAW", V.FLIP, V.FLIP, { row: 0 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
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
const land = (t, v = -16) => [[t, "impact-heavy-firm", v], [t + 0.01, "foley-wood-touch", v - 3]], open = (t) => [[t - 0.02, "props-box-open", -17], ...land(t + 0.36, -14)];
export const SFX = [
  [0.1, "transform-fill", -22], ...row(0.3, 0.33, 3, "impact-medium-firm", -21), [H.SHOUT, "pop-large-in", -18], [H.BACK, "move-spring", -20], [H.PLOP, "props-splash", -14], [H.PLOP, "pop-large-bubble", -18],
  [H.SPIN, "whoosh-slow-hard", -19], [H.SPIN + 0.75, "whoosh-slow-medium", -20], [H.SPIN + 0.3, "props-drip", -20], [H.WAVE, "transform-fill", -15], [H.WAVE + 0.62, "props-splash", -11], ...row(H.KEYS, 0.09, 8, "pop-medium-bubble", -20),
  [H.SPOON + 0.3, "impact-light-firm", -20], [H.LIKE, "tone-ding-mid", -19], [H.KNOCK, "foley-wood-touch", -13], [H.KNOCK + 0.17, "foley-wood-touch", -14], [H.DROP, "props-splash", -10], [H.DROP, "impact-heavy-firm", -14], [H.WHY + 0.05, "notification-failure-wobble", -20],
  ...row(B.TURN, 0.05, 12, "foley-card-touch", -21), ...B.FALL.flatMap((t, g) => [...row(t + 0.24, 0.07, [5, 4, 3][g], "impact-medium-firm", -19), ...row(t + 0.26, 0.07, [5, 4, 3][g], "foley-card-slide", -21), [t + 0.7, "tone-step-" + (g + 1), -18]]),
  ...row(M.IN + 0.1, 0.16, 5, "keyboard-letter-firm", -21), [M.THROW - 0.25, "whoosh-medium-hard", -18], [M.THROW + 0.1, "impact-heavy-firm", -16], ...row(M.THROW + 0.2, 0.09, 3, "foley-wood-touch", -19), [M.SPIT, "move-spring", -15], [M.LAND, "impact-heavy-hard", -14], [M.LAND + 0.02, "foley-wood-touch", -17], [M.CARD, "shimmer-medium-sparkle", -18], [M.TERM, "impact-heavy-firm", -15], [M.TERM + 0.04, "sting-bright-short", -18],
  [R.SLIP, "mechanical-slider-light", -19], [R.OPEN - 0.1, "tone-ding-mid", -20], ...open(R.OPEN), ...R.HIT.flatMap((t, i) => [[t - 0.3, "whoosh-fast-medium", -20], [t, "props-splash", -11], [t, "impact-medium-hard", -17 + i]]), [R.SMOKE, "appear-poof", -17], ...land(R.SHUT + 0.3, -13),
  ...open(U.OPEN), [U.SLIP - 0.35, "mechanical-slider-light", -20], [U.BELL, "props-shop-bell", -15], [U.GOT, "mechanical-ratchet-light", -18], [U.GOT + 0.05, "tone-ding-high", -20], [U.SPOON, "impact-medium-firm", -18], [U.FEEL, "mechanical-ratchet-light", -18], [U.FEEL + 0.05, "notification-success-soft", -21],
  ...open(P.IN + 0.2), [P.RUN, "mechanical-slider-light", -18], [P.POUR, "transform-fill", -16], [P.BOX, "foley-paper-slide", -16], [P.BOX + 0.2, "impact-heavy-firm", -16], [P.GO + 0.15, "props-splash", -13], [P.GO + 0.5, "pop-large-bubble", -18],
  ...open(S2.OPEN), [S2.BOWL - 0.1, "foley-wood-slide", -17], [S2.BOWL + 0.35, "impact-heavy-hard", -14], [S2.SYS, "tone-ding-mid", -18], ...tones(S2.SYS + 0.05, 0.12, [1, 3, 5], -20),
  [A.RUN, "mechanical-slider-light", -18], [A.LAND, "impact-heavy-hard", -13], [A.POUR, "transform-fill", -13], ...hit(A.DINNER, -14), [A.DINNER + 0.04, "notification-success-fanfare", -16],
  ...Q.Q.map((t, i) => [t + 0.05, "impact-medium-firm", -17 + i]), ...Q.TICK.flatMap((t, i) => [[t, "writing-marker-tick", -16], [t + 0.02, "tone-step-" + (i * 2 + 1), -18]]),
  ...land(D.SHUT + 0.3, -12), ...row(D.HERE - 0.1, 0.18, 4, "impact-medium-firm", -21), [D.HERE + 0.1, "foley-paper-touch", -16], [D.DRIP, "props-drip", -14], [D.DRIP + 0.5, "props-drip", -16],
  [W.IN + 0.25, "whoosh-medium-medium", -20], [W.IN + 0.45, "transform-stretch", -20], [W.DROP, "props-splash", -13], [W.DROP, "impact-deep-firm", -16],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS.filter(([, id]) => !/celebration|fanfare/.test(id)), ...BUTTON_SOUNDS,
];
