// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// THE LINES, HEADS, FLAGS AND SOUNDS BELOW ARE AN EXAMPLE. The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "One app. Eight services. Find them."; // for the file only, no section number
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
  ["a1", "claude", "Gamma makes | a presentation. | How many | services is that?", { gap: 0.35 }],
  ["a2", "gpt", "One.", { gap: 0.35 }],
  ["a3", "maps", "One? | Zoom in.", { gap: 0.55 }],
  ["a4", "gpt", "Fine. | An outline, | then the slides. | Three.", { gap: 0.6 }],
  ["a5", "maps", "Zoom in | more.", { gap: 0.45 }],
  ["a6", "gpt", "How deep | does this go?", { gap: 0.6 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.3, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Same app. | Who finds | more services?", { gap: 0.75 }],
  ["b2", "gpt", "Three. | Final answer.", { gap: 0.4 }],
  ["b3", "maps", "Now the streets. | Suggest | a prompt. | Number | of slides. | Language. | Theme. | One card | into a timeline.", { gap: 0.5, hold: { 2: 0.45, 5: 0.3, 8: 0.35, 9: 0.45, 10: 0.45 } }],
  ["b4", "me", "Eight.", { gap: 1.0, loud: 1 }],
  ["b5", "gpt", "Those | tiny things | are services?", { gap: 1.0 }],
  ["b6", "me", "Very small ones. | Somebody wants | each one done.", { gap: 0.55 }],
  ["b7", "me", "And every | small service | is a place | where AI | can help.", { gap: 0.8 }],
  ["win", "me", "Old AI | wins.", { gap: 1.0 }],
  ["c1", "maps", "Zooming in | since 2005.", { gap: 1.55 }],
  ["c2", "me", "Your turn. | Open | Google Photos. | How many | can you find?", { gap: 0.85 }],
  ["next", "me", "Next round: | we unplug | the AI.", { gap: 0.7 }], // the last line is always called "next"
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
  hook: { ASK: J("a1", 4), ONE: J("a2", 0, 0.08), PIN: J("a3", 0, 0.05), DIVE: J("a3", 2, 0.05), FINE: J("a4", 0), CITY: [J("a4", 2, 0.12), J("a4", 5, 0.12)], THREE: J("a4", 6, 0.05), MORE: J("a5", 0), DEEP: J("a5", 2, 0.05), HOW: J("a6", 0), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  map: { IN: J("b1", 0, -0.3), WHO: J("b1", 2), FLAGS: [0.05, 0.22, 0.39].map((d) => J("b2", 0, d)), FINAL: J("b2", 1), NOW: J("b3", 0), DIVE: J("b3", 1), GO: [J("b3", 1), J("b3", 6, -0.3), J("b3", 9, -0.35), J("b3", 10, -0.35), J("b3", 11, -0.35)], PINS: [J("b3", 5, 0.12), J("b3", 8, 0.12), J("b3", 9, 0.28), J("b3", 10, 0.18), J("b3", 15, 0.12)], UP: J("b4", 0, -0.72), EIGHT: J("b4", 0, 0.12), DOWN: J("b5", 0, -0.6), TINY: J("b5", 1), CLOSE: J("b6", 0, -0.35), DOOR: J("b6", 2), WANT: J("b6", 3), DONE: J("b6", 7, 0.05), DUSK: J("b7", 0, -0.7), LAMPS: [0, 1, 2, 3, 4].map((i) => J("b7", 2, 0.42 * i)), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("c1", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  year: { IN: J("c1", 0, -0.35), LEAN: J("c1", 2, -0.05), OUT: J("c2", 0, -0.35) },
  photos: { IN: J("c2", 0, -0.35), OPEN: J("c2", 2), TAP: J("c2", 4, 0.1), MANY: J("c2", 5), OUT: J("next", 0, -0.35) },
  plug: { IN: J("next", 0, -0.35), PULL: J("next", 3), OUT: CTA0 },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, map: M, verdict: V, year: Y, photos: F, plug: U, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "HOW MANY", "SERVICES ?", H.ASK + 0.35],
  [H.ONE - 0.1, "SERVICES", "1", H.ONE],
  [H.PIN - 0.05, "ZOOM IN", "LIKE A MAP", H.DIVE],
  [H.FINE - 0.05, "SERVICES", "1", H.FINE + 0.05, { steps: [[H.CITY[0], "2"], [H.CITY[1], "3"]] }],
  [H.MORE - 0.05, "ZOOM IN", "MORE", H.DEEP],
  [H.HOW - 0.05, "HOW DEEP", "DOES IT GO ?", J("a6", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "SAME APP", "WHO SEES MORE?", M.WHO - 0.05],
  [J("b2", 0, -0.05), "CHATGPT", "3 SERVICES", M.FLAGS[2]],
  [J("b3", 0, -0.05), "THE STREETS", "3", M.DIVE, { steps: M.PINS.map((t, i) => [t, String(i + 4)]) }],
  [J("b4", 0, -0.05), "GOOGLE MAPS", "8 SERVICES", M.EIGHT],
  [J("b5", 0, -0.05), "TINY THINGS", "SERVICES ?", J("b5", 3, -0.05)],
  [J("b6", 0, -0.05), "VERY SMALL", "BUT WANTED", M.WANT - 0.05],
  [J("b7", 0, -0.05), "EACH ONE", "AI CAN HELP", J("b7", 7, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 2, -0.03)],
  [J("c1", 0, -0.05), "ZOOMING IN", "SINCE 2005", Y.LEAN],
  [J("c2", 0, -0.05), "YOUR TURN", "GOOGLE PHOTOS", J("c2", 3, -0.05)],
  [F.MANY - 0.05, "HOW MANY", "CAN YOU FIND ?", J("c2", 7, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "UNPLUG THE AI", J("next", 3, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["1", H.ONE, H.ONE, { row: 0 }], ["3", H.CITY[1], H.CITY[1], { row: 1 }], ["8", M.EIGHT, M.EIGHT, { row: 0 }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI"] }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  // the country: a flag on it, the pin slams down next to it, and everybody falls
  [0.12, "move-bounce", -24], [H.ASK, "pop-medium-in", -20], [H.ONE - 0.2, "swish-medium", -21], ...hit(H.ONE, -14), [H.PIN - 0.12, "whoosh-fast-hard", -18], ...hit(H.PIN, -13), [H.PIN + 0.05, "foley-wood-touch", -18],
  [H.DIVE - 0.05, "reverse-whoosh-short-strong", -18], [H.DIVE + 0.3, "whoosh-slow-hard", -15], ...hit(H.DIVE + 0.75, -15), [H.DIVE + 0.8, "foley-plastic-touch", -20],
  ...H.CITY.flatMap((t, i) => [...row(t - 0.28, 0.05, 6, "pop-small-in", -25, 0.6), [t, "impact-heavy-firm", -16], [t, "tone-step-" + (i + 2), -18]]), [H.THREE, "foley-fabric-touch", -19],
  [H.DEEP - 0.1, "whoosh-slow-hard", -16], [H.DEEP + 0.25, "faller-2s-soft", -21, { stop: 1 }],
  // the duel, and three flags
  [M.IN + 0.15, "whoosh-medium-hard", -19], ...M.FLAGS.flatMap((t, i) => [[t, "impact-medium-hard", -16], [t, "tone-step-" + (i + 1), -19]]), [M.FINAL, "impact-heavy-firm", -17], [M.FINAL + 0.3, "notification-success-flourish", -20],
  // the streets
  [M.DIVE - 0.05, "reverse-whoosh-short-strong", -18], [M.DIVE + 0.3, "whoosh-slow-hard", -15], ...hit(M.DIVE + 0.8, -16), ...M.GO.slice(1).map((t) => [t + 0.05, "swipe-medium-soft", -21]), ...M.PINS.flatMap((t, i) => [[t - 0.36, "pop-large-bubble", -20], [t, "impact-medium-hard", -15], [t, "tone-step-" + (i + 1), -17]]),
  [M.PINS[1] - 0.2, "foley-card-slide", -21], [M.PINS[3] + 0.15, "appear-flip-quick", -20], ...row(M.PINS[4] - 0.3, 0.07, 4, "pop-small-bubble", -22, 1),
  [M.UP, "move-zoom-out", -17], [M.UP + 0.1, "whoosh-medium-hard", -18], ...hit(M.EIGHT, -13), ...row(M.EIGHT + 0.12, 0.07, 8, "data-tick", -20, 0.7), [M.EIGHT + 0.65, "tone-ding-high", -19],
  // one tiny house
  [M.DOWN, "whoosh-medium-hard", -19], [M.DOWN + 0.55, "impact-heavy-firm", -17], [M.CLOSE, "move-zoom-in", -19], [M.DOOR, "mechanical-latch-light", -17], [M.DOOR + 0.06, "props-box-open", -20], [M.WANT, "move-bounce", -21], [M.DONE, "props-shop-bell", -19], [M.DONE + 0.02, "celebration-popper", -21],
  // evening, and the lamps
  [M.DUSK, "whoosh-slow-soft", -20], ...M.LAMPS.flatMap((t, i) => [[t, "click-toggle-on-firm", -17], [t + 0.02, "tone-step-" + (i + 1), -17]]), [M.LAMPS[4] + 0.1, "shimmer-medium-soft", -21],
  // the year, the album, the plug
  [Y.IN + 0.15, "whoosh-medium-hard", -19], ...row(Y.IN + 0.4, 0.08, 4, "impact-medium-firm", -18, 0.7), [Y.LEAN + 0.12, "impact-heavy-soft", -17], [Y.LEAN + 0.4, "foley-wood-slide", -21],
  [F.IN + 0.15, "whoosh-medium-hard", -19], [F.IN + 0.45, "impact-heavy-firm", -16], [F.TAP, "click-tap-firm", -16], ...row(F.TAP + 0.05, 0.06, 6, "foley-card-touch", -21), ...row(F.MANY + 0.1, 0.14, 6, "pop-medium-in", -18, 0.4),
  [U.IN + 0.15, "whoosh-medium-hard", -19], [U.IN + 0.45, "impact-heavy-hard", -15], [U.IN + 0.45, "mechanical-latch-heavy", -17], [U.PULL, "foley-wood-slide", -18], ...row(U.PULL + 0.1, 0.22, 3, "digital-glitch-subtle", -21),
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
