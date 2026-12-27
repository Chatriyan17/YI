// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: pitch it"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref";
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], me: ["Chatriyan", REF],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, swiggy: 1, yt: 1, theme: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "gpt", "AI for | groceries!", { gap: 0.45 }],
  ["a2", "swiggy", "That's three words, | not an idea.", { gap: 0.4 }],
  ["a3", "gpt", "The AI | can do this! | The AI | can do that!", { gap: 0.3, hold: { 4: 0.2 } }],
  ["a4", "swiggy", "This? | That? | What?", { gap: 0.35 }],
  ["a5", "gpt", "Everything?", { gap: 0.4 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.6, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["p1", "me", "Pitch it | in three parts. | One: | what's | the service?", { gap: 0.75, hold: { 4: 0.25 } }],
  ["p2", "swiggy", "Twelve things | from a list | into the cart.", { gap: 0.4 }],
  ["h1", "me", "Two: | who does | the work today?", { gap: 0.75 }],
  ["h2", "kb", "The human. | Search, tap. | Search, tap. | Twelve times.", { gap: 0.3, hold: { 1: 0.15, 3: 0.1, 5: 0.15 } }],
  ["w0", "me", "Twenty-four | steps. | Three: | what does | the AI take away?", { gap: 1.5, hold: { 1: 0.75 } }],
  ["w1", "gpt", "One photo | of the list. | It finds | all twelve.", { gap: 0.4, hold: { 4: 0.3 } }],
  ["w2", "me", "And you look | through | the basket. | Two steps.", { gap: 1.0, hold: { 5: 0.7 } }],
  ["win", "me", "Twenty-four | against two. | New AI | wins.", { gap: 0.75, hold: { 2: 0.35 } }],
  ["idea", "swiggy", "Now that's | an idea.", { gap: 1.45 }],
  ["les", "me", "The service. | The work today. | What AI | takes away. | Always | all three.", { gap: 0.85, hold: { 1: 0.1, 4: 0.1, 8: 0.15 } }],
  ["see", "claude", "Then you | see them | everywhere. | Labels. | Refills. | Dinner | for fifteen.", { gap: 0.75, hold: { 4: 0.1, 5: 0.45, 6: 0.45 } }],
  ["all", "gpt", "So the AI | can do | everything!", { gap: 0.9 }],
  ["no", "swiggy", "No. | Three parts.", { gap: 0.4, hold: { 0: 0.15 } }],
  ["next", "me", "Next round: | name one thing | that was | impossible | before AI.", { gap: 1.05 }], // the last line is always called "next"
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
  hook: { HOLD: J("a1", 1), X: J("a2", 1, 0.05), THIS: J("a3", 4, 0.04), THAT: J("a3", 9, 0.04), ASK: [0, 1, 2].map((k) => J("a4", k, 0.04)), ALL: J("a5", 0), SINK: J("a5", -1, 0.12), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("p1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  service: { IN: J("p1", 0, -0.3), PARTS: J("p1", 3, 0.02), ONE: J("p1", 5, 0.08), LIST: J("p2", 0, 0.05), CART: J("p2", 7, 0.02), CLICK: J("p2", -1, 0.12), OUT: J("h1", 0, -0.3) },
  // twelve times search and tap: the first two on the words, then faster and faster until "Twenty-four"
  shelf: { IN: J("h1", 0, -0.3), KB: J("h2", 0), RUN: [[J("h2", 2), J("h2", 3)], [J("h2", 4), J("h2", 5)], ...Array.from({ length: 10 }, (_, i) => { const a = J("h2", 6), b = J("w0", 0, -0.02), f = (u) => a + (b - a) * (0.25 * u + 0.75 * (1 - (1 - u) ** 1.5)); return [f(i / 10), f((i + 0.5) / 10)]; })], CLICK: J("w0", 1, 0.06), OUT: J("w0", 2, -0.3) },
  photo: { IN: J("w0", 2, -0.3), GPT: J("w0", 5), SHOT: J("w1", 1, 0.12), FIND: J("w1", 5, 0.02), LAST: J("w1", -1, 0.55), LOOK: J("w2", 2, -0.1), TAKE: J("w2", 4, 0.1), TWO: J("w2", 6, 0.04), OUT: J("win", 0, -0.3) },
  verdict: { IN: J("win", 0, -0.3), CLICK: J("win", 2, 0.12), WIN: J("win", 3), FLIP: J("win", 5, 0.45), TICK: J("idea", 1, 0.05), OUT: J("les", 0, -0.35) },
  lesson: { IN: J("les", 0, -0.35), DRAW: [J("les", 1, -0.05), J("les", 4, -0.05), J("les", 8, -0.12)], ALL: J("les", 11, 0.02), OUT: J("see", 0, -0.35) },
  rooms: { IN: J("see", 0, -0.35), LAMPS: [J("see", 5, 0.02), J("see", 6, 0.02), J("see", 7, 0.02)], RUNS: J("all", 0), JOKE: J("all", 2), NO: J("no", 0, 0.03), PARTS: [J("no", 1, 0.02), J("no", 1, 0.27), J("no", 2, 0.17)], OFF: [0, 1, 2, 3].map((i) => J("next", 0, -0.75 + 0.42 * i)), CORNER: J("next", 2), ASK: J("next", 7, 0.04) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, service: S, shelf: K, photo: F, lesson: D, rooms: R, verdict: V, button: N } = CUE;
/** The light in the room: 0 = day, 1 = as dark as it gets (the black headline stays readable). Dark on the pitch stage, dark until the bulb comes on,
 *  dark in Claude's rooms. The world, the lamps and the haze behind the progress line all read it. Always slow: nothing here may flash */
export const NIGHT = "#A48873";
const ease = (t, a, b) => { const p = Math.min(1, Math.max(0, (t - a) / (b - a))); return p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2; };
/** how bright the finished lamp shines: it warms up over a good second */
export const LIGHT = (T) => ease(T, V.WIN + 0.05, V.WIN + 1.35);
export function dusk(T) {
  if (T < I.SLAM + 0.3) return 1;
  if (T < D.IN) return ease(T, V.IN, V.IN + 0.8) * (1 - 0.45 * LIGHT(T)) * (1 - ease(T, V.OUT - 0.6, V.OUT + 0.1));
  return ease(T, R.IN - 0.1, R.IN + 0.8) * (1 - ease(T, N.GO - 0.35, N.GO + 0.45));
}
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "AI FOR", "GROCERIES !", H.HOLD - 0.05],
  [J("a2", 0, -0.05), "3 WORDS", "NOT AN IDEA", J("a2", 3, -0.05)],
  [J("a3", 0, -0.05), "THE AI CAN", "DO THIS !", H.THIS - 0.1, { steps: [[H.THAT - 0.1, "DO THAT !"]] }],
  [J("a4", 0, -0.05), "THIS ? THAT ?", "WHAT ?", H.ASK[2] - 0.05],
  [J("a5", 0, -0.05), "EVERYTHING ?", "STILL DARK", H.SINK + 0.05],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("p1", 0, -0.05), "PITCH IT", "IN 3 PARTS", J("p1", 3, -0.05)],
  [J("p1", 5, -0.05), "1 THE SERVICE", "WHAT IS IT ?", J("p1", 6, -0.05), { steps: [[J("p2", 0, -0.05), "12 THINGS"], [J("p2", 5, -0.05), "INTO THE CART"]] }],
  [J("h1", 0, -0.05), "2 BY HAND", "WHO DOES IT ?", J("h1", 1, -0.05), { steps: [[J("h2", 1, -0.05), "YOU"], [K.RUN[0][0] - 0.05, "SEARCH, TAP"], [J("w0", 0, -0.05), "24 STEPS"]] }],
  [J("w0", 2, -0.05), "3 WITH AI", "WHAT GOES ?", J("w0", 5, -0.05), { steps: [[J("w1", 0, -0.05), "1 PHOTO"], [F.FIND - 0.05, "ALL 12 FOUND"]] }],
  [J("w2", 0, -0.05), "YOU CHECK", "THE BASKET", J("w2", 5, -0.05), { steps: [[F.TWO - 0.05, "2 STEPS"]] }],
  [J("win", 0, -0.05), "24 STEPS", "AGAINST 2", J("win", 1, -0.03), { steps: [[J("win", 3, -0.03), "NEW AI WINS"]] }],
  [J("idea", 0, -0.05), "NOW THAT'S", "AN IDEA", J("idea", 2, -0.05)],
  [J("les", 0, -0.05), "EVERY AI IDEA", "1 THE SERVICE", D.DRAW[0], { steps: [[D.DRAW[1], "2 WORK TODAY"], [D.DRAW[2], "3 TAKEN AWAY"], [D.ALL, "ALL 3 PARTS"]] }],
  [J("see", 0, -0.05), "IDEAS ARE", "EVERYWHERE", J("see", 4, -0.05), { steps: [[R.LAMPS[0] - 0.03, "LABELS"], [R.LAMPS[1] - 0.03, "REFILLS"], [R.LAMPS[2] - 0.03, "DINNER FOR 15"]] }],
  [J("all", 0, -0.05), "THE AI CAN DO", "EVERYTHING !", J("all", 5, -0.05)],
  [J("no", 0, -0.05), "NO", "3 PARTS", R.PARTS[0]],
  [J("next", 0, -0.05), "NEXT ROUND", "IMPOSSIBLE ?", J("next", 7, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHAT ?", H.ASK[2], H.ASK[2], { row: 0, open: 1 }], ["1", S.CLICK, S.CLICK, { row: 0 }], ["2", K.CLICK, K.CLICK, { row: 0 }], ["3", F.FIND, F.FIND, { row: 0 }],
  ["24 : 2", V.CLICK, V.CLICK, { row: 1, side: -1 }], ["7 : 6", V.FLIP, V.FLIP + 0.1, { row: 0 }], ["ALWAYS 3", D.ALL, D.ALL, { row: 1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  [0.05, "time-stopwatch", -26, { stop: H.STOP }], [H.HOLD, "foley-glass-touch", -17], [H.HOLD - 0.1, "whoosh-medium-soft", -21], ...hit(H.X, -14), [H.X, "notification-error-clear", -19],
  ...[H.THIS, H.THAT].flatMap((t) => [[t - 0.1, "whoosh-fast-medium", -20], [t + 0.02, "foley-glass-touch", -14], [t + 0.2, "foley-glass-touch", -18]]), ...H.ASK.flatMap((t, i) => [[t, "impact-medium-hard", -17 + i], [t, "pop-medium-in", -19]]),
  [H.SINK - 0.05, "faller-1s-soft", -23], [H.SINK + 0.3, "impact-heavy-firm", -15], [H.SINK + 0.32, "foley-glass-touch", -13], [H.SINK + 0.3, "notification-failure-deflate", -19],
  ...row(S.PARTS, 0.13, 3, "pop-medium-in", -18, 1), [S.ONE - 0.1, "mechanical-slider-heavy", -17], ...hit(S.ONE + 0.32, -14), [S.LIST, "foley-paper-touch", -14], ...row(S.LIST + 0.25, 0.09, 6, "writing-marker-tick", -23), [S.CART - 0.35, "foley-plastic-slide", -18], [S.CART + 0.1, "impact-medium-firm", -17], [S.CLICK, "mechanical-lock-heavy", -11], [S.CLICK, "impact-medium-hard", -15], [S.CLICK + 0.05, "tone-step-1", -16],
  [K.KB, "impact-heavy-firm", -16], ...row(K.KB + 0.15, 0.13, 4, "keyboard-space-firm", -18), ...K.RUN.flatMap(([a, b], i) => [[a, i < 2 ? "swish-medium" : "swipe-fast-soft", -20], [b, "click-tap-firm", -13], [b + 0.2, i % 2 ? "impact-light-firm" : "foley-plastic-touch", -19]]), [K.CLICK - 0.16, "whoosh-fast-hard", -19], [K.CLICK, "mechanical-lock-heavy", -10], ...hit(K.CLICK, -14), [K.CLICK + 0.05, "tone-step-3", -16], [K.CLICK + 0.45, "transform-deflate", -20],
  [F.IN + 0.15, "whoosh-medium-hard", -19], [F.GPT, "impact-heavy-firm", -15], [F.SHOT - 0.35, "digital-scan-subtle", -20], [F.SHOT, "mechanical-shutter-light", -11], [F.SHOT + 0.02, "tone-step-2", -18], ...Array.from({ length: 12 }, (_, i) => [[F.FIND + (i / 11) * (F.LAST - F.FIND - 0.62), "pop-small-in", -19 + i * 0.2], [F.FIND + (i / 11) * (F.LAST - F.FIND - 0.62) + 0.6, "impact-light-firm", -20]]).flat(), [F.LOOK, "foley-plastic-slide", -18], [F.TAKE, "pop-medium-out", -18], [F.TAKE + 0.45, "writing-pen-tick", -17], [F.TWO, "tone-ding-high", -14], [F.TWO, "click-tap-firm", -13], [F.TWO + 0.1, "impact-medium-firm", -18],
  [V.IN + 0.15, "whoosh-medium-hard", -19], [V.CLICK - 0.5, "mechanical-ratchet-light", -17], [V.CLICK, "mechanical-lock-heavy", -9], ...hit(V.CLICK, -14), [V.WIN + 0.05, "digital-power-up", -16], [V.WIN + 0.5, "shimmer-long-soft", -18], [V.TICK, "appear-flip-quick", -16], [V.TICK + 0.12, "notification-success-ding-ding", -15],
  [D.IN + 0.15, "whoosh-medium-hard", -19], ...D.DRAW.flatMap((t, i) => [[t, "writing-marker-draw", -17, { len: 0.7 }], [t + 0.5, "tone-step-" + (i + 1), -17]]), ...hit(D.ALL, -14), [D.ALL + 0.05, "sting-warm-short", -16],
  [R.IN + 0.15, "whoosh-medium-hard", -19], [R.IN + 0.65, "impact-medium-firm", -18], ...R.LAMPS.flatMap((t, i) => [[t, "click-rocker-firm", -13], [t + 0.04, "shimmer-short-soft", -19], [t + 0.04, "tone-step-" + (i + 2), -17]]), [R.LAMPS[0] + 0.45, "writing-pen-tick", -17], [R.LAMPS[1] + 0.12, "transform-fill", -18], ...row(R.LAMPS[2] + 0.15, 0.05, 15, "pop-small-in", -24, 0.2),
  ...row(R.RUNS, 0.24, 3, "impact-medium-firm", -18), [R.JOKE + 0.1, "foley-glass-touch", -15], [R.NO, "notification-error-clear", -17], ...R.PARTS.flatMap((t, i) => [[t, "pop-large-in", -16], [t, "tone-step-" + (i + 1), -16]]), [R.PARTS[2] + 0.55, "notification-failure-wobble", -20],
  ...R.OFF.map((t, i) => [t, "click-rocker-medium", -13 - i]), [R.CORNER, "whoosh-slow-soft", -20], [R.ASK, "notification-attention-soft", -14], [R.ASK, "pop-large-bubble", -17],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
