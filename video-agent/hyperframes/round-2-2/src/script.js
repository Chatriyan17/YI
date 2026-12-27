// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: nobody wants the app"; // for the file only, no section number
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
  ["a1", "swiggy", "You're hungry. | So you | want me.", { gap: 0.3 }],
  ["a2", "kb", "No. | They want | biryani.", { gap: 0.25, hold: { 0: 0.1 } }],
  ["a3", "maps", "You're lost. | So you | want me.", { gap: 0.6 }],
  ["a4", "kb", "No. | They want | to get home.", { gap: 0.25, hold: { 0: 0.1 } }],
  ["a5", "gamma", "Slides | due tomorrow. | You want me!", { gap: 0.55 }],
  ["a6", "swiggy", "So nobody | wants us?", { gap: 0.75 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.25, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Let's test it. | A friend | brings you | biryani.", { gap: 0.7 }],
  ["b2", "swiggy", "But I have | live tracking!", { gap: 0.5 }],
  ["b3", "me", "Still hungry? | No. | Did you miss | the app? | No.", { gap: 0.55, hold: { 1: 0.35, 2: 0.25, 7: 0.4 } }],
  ["c1", "me", "Food reaching you | is the service. | Swiggy | is the product. | Live tracking | is a feature.", { gap: 1.0, hold: { 5: 0.2, 9: 0.2 } }],
  ["d1", "maps", "They don't | want me. | They want | to arrive.", { gap: 1.5, hold: { 3: 0.15 } }],
  ["win", "me", "Exactly. | Nobody wins. | Dinner wins.", { gap: 0.95, hold: { 0: 0.15, 2: 0.4 } }],
  ["d2", "swiggy", "We lost | to biryani?", { gap: 1.2, hold: { 1: 0.12 } }],
  ["e1", "me", "So start with | the service: | I want this, | so give me this.", { gap: 1.45, hold: { 4: 0.1, 7: 0.15 } }],
  ["e2", "me", "The product | can change. | The service | stays.", { gap: 0.6, hold: { 3: 0.35 } }],
  ["next", "me", "Next round: | which part | of an AI app | is really AI?", { gap: 1.0 }], // the last line is always called "next"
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
  hook: { BAG: 0.42, BIRYANI: J("a2", 3, 0.04), KB: J("a2", 0, 0.02), PIN: J("a3", 0, 0.02), HOUSE: J("a4", 5, 0.04), DUE: J("a5", 1, 0.05), G: J("a5", 0, -0.05), SLIDE: J("a5", 4, 0.02), LOOK: J("a6", 0, -0.35), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  test: { IN: J("b1", 0, -0.3), WALK: J("b1", 4), PLATE: J("b1", 7, 0.1), MAP: J("b2", 2), EAT: J("b2", 3, 0.1), HUNGRY: J("b3", 1, 0.05), NO1: J("b3", 2, 0.05), MISS: J("b3", 7, 0.05), NO2: J("b3", 8, 0.05), OUT: J("c1", 0, -0.55) },
  steps: { IN: J("c1", 0, -0.55), FOOD: J("c1", 1), SERVICE: J("c1", 5, 0.06), SWIGGY: J("c1", 6, 0.05), PRODUCT: J("c1", 9, 0.06), LIVE: J("c1", 11, 0.05), FEATURE: J("c1", 14, 0.06), TERM: J("c1", -1, 0.12), OUT: J("d1", 0, -0.3) },
  home: { IN: J("d1", 0, -0.3), STOPS: [J("d1", 1), J("d1", 3)], IN_DOOR: J("d1", 7, 0.05), LIGHT: J("d1", -1, 0.12), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), NOBODY: J("win", 2, 0.1), FLIP: J("win", 3, 0.2), CUP: J("win", 4, 0.32), ASK: J("d2", 3, 0.1), CLAP: J("d2", -1, 0.62), OUT: J("e1", 0, -0.2) }, // FLIP = the biryani lands on the first step
  counter: { IN: J("e1", 0, -0.2), BELL: J("e1", 7, 0.05), GIVE: J("e1", 11, 0.05), SWAPS: [J("e2", 1, 0.1), J("e2", 3, 0.12)], STAYS: J("e2", 6, 0.05), OUT: J("next", 0, -0.35) },
  tags: { IN: J("next", 0, -0.35), TAGS: [2, 3, 6, 7].map((k) => J("next", k, 0.04)), GATE: J("next", 9, 0) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, test: X, steps: P, home: M, verdict: V, counter: K, tags: G, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "HUNGRY ?", "YOU WANT ME", J("a1", 2, -0.05)],
  [J("a2", 0, -0.05), "NO.", "BIRYANI", J("a2", 3, -0.05)],
  [J("a3", 0, -0.05), "LOST ?", "YOU WANT ME", J("a3", 2, -0.05)],
  [J("a4", 0, -0.05), "NO.", "GET ME HOME", J("a4", 3, -0.05)],
  [J("a5", 0, -0.05), "DEADLINE ?", "YOU WANT ME !", J("a5", 3, -0.05)],
  [J("a6", 0, -0.05), "SO NOBODY", "WANTS US ?", J("a6", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "A FRIEND", "BRINGS DINNER", J("b1", 5, -0.05)],
  [J("b2", 0, -0.05), "BUT I HAVE", "LIVE TRACKING", J("b2", 3, -0.05)],
  [J("b3", 0, -0.05), "HUNGRY ?", "NO", X.NO1 - 0.05],
  [J("b3", 3, -0.05), "MISSED THE APP ?", "NO", X.NO2 - 0.05],
  [J("c1", 0, -0.05), "SERVICE", "FOOD GETS TO YOU", J("c1", 1, -0.05)],
  [J("c1", 6, -0.05), "PRODUCT", "SWIGGY", P.PRODUCT - 0.3],
  [J("c1", 10, -0.05), "FEATURE", "LIVE TRACKING", P.FEATURE - 0.3],
  [J("d1", 0, -0.05), "THEY WANT", "TO ARRIVE", J("d1", 7, -0.05)],
  [J("win", 0, -0.05), "NOBODY WINS", "DINNER WINS", V.FLIP],
  [J("d2", 0, -0.05), "WE LOST", "TO BIRYANI ?", J("d2", 2, -0.05)],
  [J("e1", 0, -0.05), "I WANT THIS", "GIVE ME THIS", J("e1", 9, -0.05)],
  [J("e2", 0, -0.05), "THE PRODUCT", "CAN CHANGE", J("e2", 2, -0.05)],
  [J("e2", 4, -0.05), "THE SERVICE", "STAYS", J("e2", 6, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "WHAT'S REALLY AI ?", J("next", 8, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["SO WHO ?", V.FLIP, H.LOOK, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "DINNER"] }], ["TEST", X.NO1, X.IN, { row: 0 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
];

/** STANDARD: the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
// helpers: a row of the same sound, a rising scale, a big hit
export const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
export const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
/** STANDARD sounds: the doors, the host's titles, the button */
const DOOR_SOUNDS = [[H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }], [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18]];
const TITLE_SOUNDS = [[C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17], [C.GO + 0.15, "whoosh-medium-hard", -19]];
const BUTTON_SOUNDS = [[N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
export const SFX = [
  // the hook: the bag lands, the lid flies, the pin slams, the calendar drops, the slide lands
  [H.BAG, "foley-paper-touch", -15], [H.BAG, "impact-medium-firm", -18], [H.KB, "impact-medium-firm", -17], [H.KB + 0.1, "keyboard-typing-quick-short", -23, { len: 0.6 }], [H.BIRYANI - 0.14, "whoosh-fast-hard", -19], [H.BIRYANI, "foley-glass-touch", -17], [H.BIRYANI + 0.04, "shimmer-short-bright", -19], [H.BIRYANI + 0.02, "tone-ding-high", -20],
  ...hit(H.PIN, -14), [H.PIN + 0.12, "foley-card-slide", -20], [J("a3", 1), "move-spin", -25, { len: 0.8 }], [H.HOUSE, "pop-large-bubble", -17], [H.HOUSE + 0.05, "props-doorbell", -23, { len: 1 }],
  [H.G, "whoosh-medium-hard", -20], [H.DUE, "impact-heavy-firm", -15], [H.DUE + 0.05, "time-alarm", -24, { len: 0.7 }], [H.SLIDE, "foley-card-touch", -15], [H.SLIDE + 0.02, "pop-large-in", -18], [H.LOOK, "whoosh-slow-soft", -22], ...[0, 1, 2].map((i) => [H.LOOK + 0.12 + 0.1 * i, "pop-medium-in", -20]), [J("a6", -1, 0.12), "notification-failure-fall", -22],
  // the test: the friend walks in, the plate lands, the map rolls down, you eat, two counters
  ...[0, 1, 2].map((i) => [X.WALK - 0.2 + 0.3 * i, "impact-light-hard", -17]), ...hit(X.PLATE, -14), [X.PLATE, "foley-glass-touch", -18], [X.PLATE + 0.05, "shimmer-short-soft", -21], [X.MAP, "foley-fabric-slide", -15], [X.MAP + 0.35, "impact-medium-firm", -17], ...row(X.MAP + 0.6, 0.45, 2, "digital-blip-clear", -23), ...row(X.EAT, 0.24, 4, "pop-medium-bubble", -18, 1),
  [X.HUNGRY - 0.3, "zip-in-hard", -20], [X.HUNGRY, "impact-heavy-firm", -16], [X.NO1, "data-number-land", -14], [X.NO1, "tone-step-3", -18], [X.MISS, "impact-heavy-firm", -15], [X.NO2, "data-number-land", -13], [X.NO2, "tone-step-5", -17], [X.NO2 + 0.15, "notification-failure-wobble", -23],
  // the steps
  ...hit(P.SERVICE, -12, { duck: 1 }), [P.SERVICE, "tone-step-1", -18], [P.SWIGGY, "impact-medium-firm", -17], ...hit(P.PRODUCT, -14), [P.PRODUCT, "tone-step-3", -18], [P.LIVE, "pop-large-in", -18], [P.FEATURE, "impact-heavy-firm", -13], [P.FEATURE, "tone-step-5", -18], [P.TERM, "foley-card-slide", -17], [P.TERM + 0.1, "notification-success-sparkle", -21],
  // home
  ...M.STOPS.flatMap((t) => [[t, "impact-medium-firm", -17], [t + 0.12, "impact-light-hard", -20]]), [M.IN_DOOR, "swish-hard", -18], [M.IN_DOOR + 0.22, "mechanical-latch-heavy", -16], [M.LIGHT, "click-toggle-on-firm", -14], [M.LIGHT + 0.03, "notification-success-warm", -19],
  // dinner wins
  [V.IN + 0.15, "whoosh-medium-hard", -19], [V.NOBODY, "notification-failure-thud", -19], [V.NOBODY, "foley-card-touch", -15], [V.FLIP - 0.3, "whoosh-fast-hard", -17], ...hit(V.FLIP, -10, { duck: 2 }), [V.FLIP, "foley-glass-touch", -17], [V.FLIP + 0.04, "celebration-popper", -16], [V.CUP, "impact-heavy-firm", -13], [V.CUP + 0.02, "notification-success-fanfare", -14], [V.CUP + 0.1, "celebration-confetti", -25], [V.ASK + 0.42, "notification-failure-pluck", -17], [V.CLAP, "celebration-applause-small", -21, { len: 1.1 }],
  // the counter
  [K.IN + 0.2, "whoosh-medium-hard", -20], [K.BELL, "props-shop-bell", -14], [K.GIVE - 0.3, "whoosh-fast-medium", -19], [K.GIVE, "impact-medium-firm", -16], ...K.SWAPS.flatMap((t, i) => [[t - 0.28, "whoosh-fast-medium", -20], [t, "impact-heavy-firm", -15], [t, "tone-step-" + (i * 2 + 2), -19]]), [K.STAYS, "tone-ding-mid", -17], [K.STAYS, "impact-deep-firm", -17],
  // next round
  [G.IN + 0.2, "whoosh-medium-hard", -20], ...G.TAGS.flatMap((t, i) => [[t, "click-snap-firm", -15], [t, "tone-step-" + (i + 1), -21]]), [G.GATE, "digital-scan-clear", -17], [G.GATE - 0.05, "impact-medium-firm", -18],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...BUTTON_SOUNDS,
];
