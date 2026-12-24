// The one table behind everything that is not a picture: who says what, and what makes a sound.
// Moments are script seconds: the picture's own clock. The voices lead, so tools/voices.mjs works out where
// each moment falls in the film (src/timing.js), and pictures, captions and sounds all move together.
import { MAP } from "./timing.js";
const END = 65;

export const toFilm = (t) => map(t, 0, 1);
export const toScript = (t) => map(t, 1, 0);
/** In whole frames. */
export const DURATION = Math.round(toFilm(END) * 30) / 30;
function map(t, a, b) {
  for (let i = 1; i < MAP.length; i += 1) if (t <= MAP[i][a]) { const p = MAP[i - 1], q = MAP[i]; return p[b] + ((q[b] - p[b]) * (t - p[a])) / (q[a] - p[a] || 1); }
  const l = MAP[MAP.length - 1]; return l[b] + (t - l[a]);
}

const OLD = "old", NEW = "new", REF = "ref";
export const WHO = { gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], maps: ["Google Maps", OLD], kb: ["Keyboard", OLD], yt: ["YouTube", OLD], me: ["Chatriyan", REF] };

/** how much faster each voice plays than it was recorded */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, maps: 1.1, kb: 1.04, yt: 1 };

/**
 * Every spoken line, in order: [who, words, options]. In the words, "/" breaks a caption in two lines and "|" starts the next caption.
 *   on    [[word, moment], ...]  this word lands on this moment of the picture (2.5 = halfway through the third word)
 *   from  moment                 the line starts here
 *   gap   seconds                shortest pause before the line (0.15); [shortest, longest] also hurries the picture up
 *   hold  { word: seconds }      the pause after this word (all other pauses are cut to 0.15)
 *   loud  dB                     louder or softer than the rest
 *   card  false                  no caption: the picture says it
 * A silence is [null, moment, seconds]: at least this long between the last word and this moment.
 */
export const LINES = [
  ["gpt", "I'm the superpower / of 2022.", { at: 0.3, on: [[2.45, 1.42]] }],
  ["claude", "And I showed up / right after.", { gap: 0.1, on: [[2, 3.44]] }],
  ["maps", "Superpower? I predicted / your traffic in 2018.", { on: [[0, 5.26]], hold: { 0: 0.22 } }],
  ["kb", "I was guessing / your next word.", { on: [[0, 8.42], [5, 9.62]] }],
  ["yt", "I picked / your next video.", { on: [[1, 10.74]] }],
  ["maps", "We were AI first.", { on: [[3.97, 14.12]] }],
  ["kb", "So why do people / love you?", { from: 15.2 }],
  ["me", "Stop.", { on: [[0, 18.14]], loud: 2, card: false }],
  ["me", "I'm Chatriyan, and both / teams are right.", { on: [[1, 20.48]] }],
  ["me", "AI wasn't born / in 2022.", { from: 22.8, on: [[4, 23.9]], gap: 0.3 }],
  ["me", "They were AI, working / in the background.", { on: [[2, 24.92]], gap: 0.2 }],
  ["me", "But nobody ever / talked to them.", { on: [[1, 27.64]], gap: 0.4, loud: -1.5 }],
  [null, 28.9, 0.4],
  ["me", "Today's measure: / what you must learn first.", { on: [[1, 31.42], [6.97, 32.62]] }],
  ["kb", "Learn our menus, / buttons, commands | and the right order.", { on: [[2, 33.42], [3, 33.98], [4, 34.54], [8, 35.1]], hold: { 4: 0.06 } }],
  ["me", "That's four things / to learn.", { on: [[1, 36.55]], gap: [0.2, 0.45] }],
  ["gpt", "Just talk to me / like a friend.", { from: 38.24, gap: [0.2, 0.5] }],
  ["me", "Zero.", { on: [[0, 41.45]], loud: 2 }],
  ["me", "You already know / how to talk.", { on: [[5, 43.12]], gap: 0.4 }],
  ["me", "That's what changed / in 2022: communication.", { on: [[5, 43.93]], gap: 0.3, hold: { 4: 0.12 } }],
  ["me", "Round 1.1 goes / to New AI.", { on: [[5, 46.76], [5.97, 47.1]], gap: 0.6 }],
  ["gpt", "Told you. / Superpower.", { gap: 0.12, hold: { 1: 0.12 } }],
  ["claude", "Superpowers. / Plural.", { on: [[0.99, 50.05]], gap: 0.12, hold: { 0: 0.4 } }],
  [null, 51.0, 0.12],
  ["me", "Designing / that conversation | is now a / designer's job.", { from: 51.2, gap: 0.3 }],
  ["kb", "Your parents / needed lessons | just to open / WhatsApp.", { from: 54.16 }],
  ["me", "Next round: why nobody / taught them voice notes.", { from: 57.5, gap: [0.3, 0.6] }],
  [null, 60.4, 0.05],
];
/** where the picture is still enough to wait for the voices, or to hurry up */
export const WAIT = [[6.8, 7.6], [23.7, 24.36], [28.1, 28.75], [31.6, 32.28], [32.8, 33.06], [34.6, 34.76], [35.62, 36.2], [37, 37.8], [41.9, 43], [43.47, 43.5], [45.25, 45.7], [50.6, 50.95], [56.95, 57.38], [59, 60.2]];

/**
 * What makes a sound: [the moment on screen, the sound, how loud (LUFS of its loudest 150 ms), options].
 * The build lines each sound's own sync point up with the moment, one frame after the picture.
 * options: len = seconds to keep (it then fades), stop = cut dead on the moment, rate = speed,
 *   plus = film seconds after the moment (for things that move while the picture waits), duck = dB it drops under a voice (8).
 * Sounds: SFX Kit by Wyzowl, CC0 (see assets/sfx/CREDITS.md).
 */
const keys = (t0, step, word, loud, o) => [...word].map((c, i) => [t0 + i * step, c === " " ? "keyboard-space-firm" : i % 2 ? "keyboard-letter-medium" : "keyboard-letter-firm", loud - (i % 2), o]);
/** the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
export const SFX = [
  // 01 the cursor blinks, the light finds the year, ChatGPT bursts straight through it
  [0, "digital-blip-subtle", -21], [0.31, "digital-blip-subtle", -23], [0.62, "swish-hard", -23], [1.42, "riser-1s-strong", -19, { stop: 1 }],
  [1.42, "cinematic-slam-big", -15], [1.42, "impact-heavy-hard", -13], [1.44, "appear-burst", -18], [1.78, "whoosh-medium-medium", -21], [2.05, "pop-large-in", -18],
  [2.12, "impact-medium-firm", -20], [2.38, "impact-medium-hard", -18],
  [3.39, "whoosh-slow-soft", -25], [3.42, "foley-plastic-touch", -18], [3.47, "pop-medium-out", -21], [3.52, "writing-pen-write", -27, { len: 0.9 }], [4.95, "whoosh-medium-hard", -19],
  // 02 Google Maps lands and the lights come on; years rewind; city, keyboard, player
  [5, "impact-deep-hard", -15], [5, "impact-heavy-hard", -14], [5.03, "mechanical-switch-heavy", -18], [5.04, "appear-burst", -23],
  [5.6, "mechanical-ratchet-heavy", -20], [6.2, "mechanical-latch-heavy", -18, { duck: 13 }], [6.42, "whoosh-slow-medium", -24],
  [6.22, "impact-light-firm", -25], [6.3, "impact-light-firm", -26], [6.38, "impact-light-firm", -25], [6.46, "impact-light-firm", -27], [6.54, "impact-light-firm", -26],
  [6.7, "impact-medium-firm", -20], [7.25, "whoosh-slow-soft", -26], [7.66, "tone-ding-mid", -21],
  [8.06, "whoosh-medium-hard", -19], [8.36, "mechanical-shutter-heavy", -19],
  ...keys(8.45, 0.12, "See you t", -20, { duck: 11 }), [9.54, "pop-small-in", -24], [9.6, "pop-small-in", -24], [9.66, "pop-small-in", -24], [9.82, "click-tap-firm", -17], [9.9, "swish-soft", -23],
  [10.4, "whoosh-medium-hard", -18], [10.74, "pop-large-in", -16], [10.74, "impact-medium-soft", -19],
  [11.3, "whoosh-slow-hard", -23], [11.36, "money-notes", -22], [11.72, "swish-medium", -25], [11.88, "swish-soft", -25], [11.96, "money-notes", -21, { rate: 1.12 }], [12.5, "money-notes", -23, { len: 0.4 }],
  [12.02, "reverse-whoosh-long-soft", -24], [12.08, "swish-medium", -23], [12.24, "swish-soft", -25], [12.4, "swish-hard", -23], [12.5, "whoosh-slow-hard", -21], [12.56, "swish-soft", -24], [12.72, "swish-medium", -22], [12.86, "swish-hard", -21],
  // 03 everyone arrives in character, VS lands, the shouting gets faster and louder, then stops dead
  [13.16, "mechanical-ratchet-light", -25], [13.2, "pop-medium-in", -20], [13.36, "pop-large-bubble", -20], [13.5, "whoosh-medium-soft", -25], [13.75, "impact-medium-firm", -20], [14.05, "whoosh-fast-hard", -19],
  [14.12, "cinematic-metal-big", -13, { duck: 1 }], [14.12, "impact-heavy-hard", -13, { duck: 1 }],
  [14.75, "pop-large-in", -22], [15.09, "pop-medium-bubble", -22], [15.41, "pop-large-in", -21], [15.72, "pop-medium-bubble", -21], [16.01, "pop-large-in", -20], [16.29, "pop-medium-bubble", -20],
  [16.55, "pop-large-in", -19], [16.79, "pop-medium-bubble", -19], [17.02, "pop-large-in", -18], [17.23, "pop-medium-bubble", -18], [17.43, "pop-large-in", -17], [17.61, "pop-medium-bubble", -17], [17.92, "riser-2s-strong", -19, { stop: 1 }],
  // 04 STOP. Lights out. A spot, a coin toss, the referee
  [18.12, "cinematic-slam-massive", -13, { len: 0.95, duck: 4 }], [18.12, "impact-heavy-hard", -12, { duck: 4 }], [18.14, "digital-power-down", -21, { len: 0.8 }],
  [19.1, "mechanical-switch-heavy", -14], [19.16, "move-spin", -23, { len: 0.95 }], [20.1, "impact-medium-hard", -18], [20.1, "foley-glass-touch", -20],
  [20.44, "whoosh-slow-medium", -24], [20.46, "sting-minimal-short", -17], [21.12, "pop-small-in", -27], [21.2, "pop-small-in", -27], [21.28, "pop-small-in", -27], [21.36, "pop-small-in", -27], [21.44, "pop-small-in", -27],
  // 05 the phone opens and the AI inside powers up; three jobs ping; an empty bubble waits
  [23.26, "whoosh-medium-medium", -21], [23.9, "pop-large-bubble", -18], [24.36, "digital-power-up", -20], [24.88, "whoosh-slow-medium", -24], [24.92, "shimmer-medium-soft", -25], [25.4, "digital-process-subtle", -30],
  [25.74, "tone-step-1", -22], [26.1, "tone-step-3", -22], [26.46, "tone-step-5", -22], [27.22, "whoosh-medium-soft", -23], [27.54, "mechanical-latch-heavy", -17], [27.64, "pop-large-bubble", -16],
  [28.8, "whoosh-fast-hard", -18], [28.9, "impact-heavy-firm", -16], [29.08, "impact-heavy-firm", -15], [29.26, "impact-heavy-hard", -14], [29.26, "boom-hit-medium", -18],
  [29.9, "whoosh-medium-soft", -23], [30.2, "cinematic-drum-big", -15], [30.2, "impact-heavy-hard", -14],
  // 06 the experiment: four lessons land one note higher each time, the 4 falls, a friend talks, it all comes to zero
  [31.36, "whoosh-fast-medium", -22], [31.42, "mechanical-latch-heavy", -16], [32.56, "whoosh-fast-medium", -22], [32.62, "impact-heavy-firm", -14, { duck: 1 }], [32.62, "impact-medium-hard", -17, { duck: 1 }], [32.7, "mechanical-ratchet-light", -26],
  [32.8, "digital-blip-clear", -25], [33.24, "digital-blip-clear", -23],
  [33.42, "impact-heavy-firm", -17], [33.44, "tone-step-1", -19], [33.68, "appear-flip-quick", -25],
  [33.98, "impact-heavy-firm", -16], [34, "tone-step-2", -18], [34.33, "click-button-firm", -21],
  [34.54, "impact-heavy-firm", -15], [34.56, "tone-step-3", -17], [34.54, "keyboard-typing-quick-short", -25, { len: 0.38, plus: 0.16 }],
  [35.1, "impact-heavy-hard", -14], [35.12, "tone-step-4", -16], [35.3, "data-tick", -23], [35.42, "data-tick", -23], [35.54, "data-tick", -23],
  [36.46, "whoosh-fast-hard", -18], [36.55, "cinematic-drum-massive", -14, { len: 1.5, duck: 6 }], [36.55, "impact-heavy-hard", -12, { duck: 6 }],
  [38.02, "whoosh-medium-medium", -21], [38.12, "impact-heavy-hard", -14], [38.12, "pop-large-in", -16], [38.5, "whoosh-medium-soft", -22],
  [38.72, "appear-flip-quick", -24], [38.78, "appear-flip-quick", -23], [38.84, "appear-flip-quick", -22], [38.92, "pop-medium-in", -18], [39.04, "keyboard-typing-quick-short", -20],
  [39.82, "notification-message-out-clear", -17], [39.96, "notification-message-in-clear", -19],
  [40, "appear-burst", -15], [40.02, "appear-dissolve", -21], [40.11, "tone-step-4", -20], [40.22, "tone-step-3", -20], [40.33, "tone-step-2", -20], [40.44, "tone-step-1", -20], [40.46, "data-number-land", -17], [40.7, "whoosh-slow-medium", -23],
  [41.45, "reverse-whoosh-medium-strong", -19, { stop: 1 }], [41.45, "sting-bright-short", -14, { duck: 11 }], [41.45, "boom-hit-medium", -15], [41.45, "pop-large-in", -16, { duck: 11 }],
  [43.06, "transform-morph", -21, { duck: 12 }], [43.42, "pop-large-bubble", -18, { duck: 13 }], [43.47, "pop-small-in", -21, { plus: 0.16 }], [43.47, "pop-small-in", -21, { plus: 0.34, rate: 1.08 }], [43.47, "pop-small-in", -21, { plus: 0.52, rate: 1.16 }], [43.8, "whoosh-medium-hard", -17],
  // 07 communication; the card flips; the trophy lands; one S too many
  ...keys(43.92, 0.058, "COMMUNICATION.", -21, { duck: 12 }), [44.72, "impact-deep-firm", -15, { duck: 1 }], [44.72, "impact-medium-hard", -17, { duck: 1 }], [46.03, "whoosh-medium-hard", -18],
  [46.76, "appear-flip-quick", -18, { duck: 10 }], [46.76, "mechanical-latch-heavy", -15, { duck: 11 }], [46.74, "celebration-popper", -17, { duck: 11 }], [46.8, "data-number-land", -17, { duck: 11 }], [46.9, "celebration-confetti", -26],
  [47.1, "impact-heavy-hard", -14, { duck: 1 }], [47.1, "foley-glass-touch", -20, { duck: 1 }], [47.18, "notification-success-fanfare", -16, { duck: 5 }], [47.56, "impact-heavy-soft", -15], [47.56, "pop-large-in", -16],
  [47.92, "pop-small-in", -25], [48, "pop-small-in", -24], [48.08, "pop-small-in", -24], [48.16, "pop-small-in", -23], [48.24, "pop-small-in", -23], [48.5, "whoosh-fast-soft", -25], [48.7, "foley-glass-touch", -23],
  [50.05, "mechanical-slider-heavy", -20], [50.05, "impact-medium-firm", -16, { duck: 1 }], [50.08, "foley-glass-touch", -21], [50.1, "notification-success-soft", -18], [50.52, "foley-glass-touch", -23],
  // 08 zoom out: it was a frame on a canvas; parts become messages
  [51.04, "move-zoom-out", -19], [51.56, "click-mouse-firm", -22], [52.04, "whoosh-fast-soft", -22],
  [52.37, "click-mouse-firm", -19], [52.7, "notification-message-in-soft", -19], [52.69, "click-mouse-firm", -19], [53.04, "notification-message-out-soft", -19], [53.01, "click-mouse-firm", -19], [53.36, "notification-message-in-soft", -19], [53.33, "click-mouse-firm", -19], [53.68, "notification-message-out-soft", -19],
  // the lesson: cards, arrows, three wrong doors
  [54.1, "whoosh-fast-medium", -20], [54.38, "foley-card-touch", -18], [54.44, "writing-highlighter", -26], [54.88, "foley-card-touch", -18], [54.94, "writing-highlighter", -26], [55.34, "foley-card-touch", -18], [55.4, "writing-highlighter", -26], [55.76, "foley-card-touch", -18],
  [55.72, "click-mouse-firm", -20], [55.8, "notification-failure-knock", -19], [56.2, "click-mouse-firm", -20], [56.28, "notification-failure-pluck", -18], [56.66, "click-mouse-firm", -20], [56.74, "notification-failure-wobble", -16],
  // the voice note: press, record, let go, dive, black. Silence. Next round
  [57.5, "pop-medium-bubble", -18], [58.38, "click-rocker-firm", -18], [58.44, "digital-blip-clear", -18], [58.5, "data-progress-long", -26], [59.28, "data-tick", -24], [60.18, "data-tick", -24],
  [60.42, "notification-message-out-soft", -18], [61.08, "whoosh-slow-hard", -19, { len: 0.66 }], [61.38, "riser-1s-strong", -16, { stop: 1 }],
  [61.74, "impact-heavy-hard", -15], [61.94, "cinematic-slam-big", -14], [61.94, "impact-heavy-hard", -13], [62.18, "keyboard-typing-quick-medium", -25, { len: 1.0 }],
  [63.04, "sting-minimal-short", -18], [63.28, "keyboard-typing-quick-short", -26], [64.64, "digital-blip-subtle", -23],
];
