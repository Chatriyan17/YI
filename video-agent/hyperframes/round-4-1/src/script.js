// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: where does the AI go"; // for the file only, no section number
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
  ["a1", "gpt", "A shopping | list? | Boring. | Add AI!", { gap: 0.35, hold: { 2: 0.12, 3: 0.1 } }],
  ["a2", "gamma", "An AI button!", { gap: 0.35 }],
  ["a3", "gpt", "An AI chat!", { gap: 0.3 }],
  ["a4", "gamma", "AI sparkles!", { gap: 0.3 }],
  ["a5", "kb", "And who | remembers | the milk?", { gap: 0.65 }],
  ["a6", "gpt", "The human.", { gap: 0.55 }],
  ["a7", "pc", "So what | did you | take away?", { gap: 0.6 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.6, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["cnt", "me", "Let's count | what's left | to do.", { gap: 0.75 }],
  ["four", "kb", "Remember it. | Write it down. | Find it. | Buy it.", { gap: 0.4, hold: { 1: 0.28, 4: 0.28, 6: 0.28 } }],
  ["same", "me", "Four jobs | before the AI. | Four jobs | after.", { gap: 0.75, hold: { 4: 0.75 } }],
  ["spk", "gpt", "But it | sparkles.", { gap: 0.6 }],
  ["look", "pc", "Don't look | at the AI. | Look at | the human. | Where do | they sweat?", { gap: 0.9, hold: { 4: 0.2, 8: 0.25 } }],
  ["there", "me", "There. | Every week, | you have to | remember | the milk.", { gap: 0.75, hold: { 0: 0.35 } }],
  ["put", "me", "So put | the AI there. | It remembers, | it finds it, | and you | just say yes.", { gap: 0.55, hold: { 4: 0.45, 6: 0.6, 9: 0.5 } }],
  ["win", "me", "Old AI | wins. | It asked | the right | question.", { gap: 1.2, hold: { 2: 0.75 } }],
  ["far", "me", "So far, | we took | AI apart | to find | the service. | Now we | turn around.", { gap: 0.75, hold: { 9: 0.35 } }],
  ["ord", "me", "Start with | the service. | Find the | hard work. | Then | add AI.", { gap: 1.1, hold: { 3: 0.15, 7: 0.15 } }],
  ["keep", "gamma", "Can I | keep one | sparkle?", { gap: 0.8 }],
  ["no", "pc", "No.", { gap: 0.7 }],
  ["next", "me", "Next round: | AI did | all the work. | So why | are you | still tired?", { gap: 1.0, hold: { 6: 0.3 } }], // the last line is always called "next"
];
const L = Object.fromEntries(SPOKEN.map((l) => [l.key, l]));
/** the film second at which a word of a line starts (2.5 = halfway through the third word); -1 = the line's end */
export function at(key, k = 0) { const w = L[key]?.words; if (!w) return 0; if (k < 0) return w[w.length - 1][1]; const i = Math.floor(k); return w[i][0] + (w[i][1] - w[i][0]) * (k - i); }
/** STANDARD: the button at the end comes this long after the last word, and the film runs this long after it */
export const CTA = () => at("next", -1) + 0.45;
export const DURATION = Math.round((CTA() + 2.6) * 30) / 30;

/** The moments of every scene, by the word that sets them off. The scenes draw by this table and the sounds below are laid on it. */
const J = (key, k, d = 0) => at(key, k) + d, CTA0 = CTA() - 0.12;
const FALL = J("four", 0), TAKE = J("put", 6, -0.1), LAST = Math.max(J("put", 8, -0.05), TAKE + 1.5);
export const CUE = {
  hook: { BOR: J("a1", 3), ADD: J("a1", 5), BTN: J("a2", 2, 0.06), CHAT: J("a3", 2, 0.06), SPA: J("a4", 1, 0.06), GAM: J("a2", 0, -0.1), KB: J("a5", 0), PEEL: J("a5", 2), HUM: J("a6", 1, 0.05), PC: J("a7", 0, -0.35), ZERO: J("a7", 5, 0.1), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("cnt", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  load: { IN: J("cnt", 0, -0.3), COIN: J("cnt", 0, 0.25), KB: FALL - 0.2, FALLS: [1, 4, 6, 8].map((k) => J("four", k, 0.08)), COIN2: J("same", 0), STICK: [0, 1, 2].map((i) => J("same", 5, -0.62 + 0.2 * i)), SAG: J("same", 7, 0.12),
    GPT: J("spk", 0), GLIT: J("spk", 2, 0.02), PC: J("look", 0), DARK: J("look", 4, 0.1), TORCH: J("look", 5), FOUND: J("there", 0, -0.35), LIGHT: J("put", 0, -0.1), AI: J("put", 4, 0.02),
    TAKES: [TAKE, (TAKE + LAST) / 2, LAST], YES: J("put", 10, 0.1), PRESS: J("put", 14, 0.14), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("far", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  sign: { IN: J("far", 0, -0.35), AIP: J("far", 4), SRV: J("far", 9, 0.05), TURN: J("far", 11, 0), ROUND: J("far", 13, 0.35), STEPS: [J("ord", 3, 0.05), J("ord", 6, 0.1), J("ord", 10, 0.05)], RISE: J("ord", 0, -0.25), OUT: J("keep", 0, -0.35) },
  puff: { IN: J("keep", 0, -0.35), ONE: J("keep", 3, 0.05), NO: J("no", 0, 0.08), OUT: J("next", 0, -0.35) },
  tired: { IN: J("next", 0, -0.35), DECK: J("next", 2), LAST: J("next", 6, 0.05), WHY: J("next", 8), SIGH: J("next", 12, 0.1) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, load: K, sign: S, puff: P, tired: Z, verdict: V, button: N } = CUE;
/** The light in the room: 0 = day, 1 = dark. It goes out once, for the torch, and comes back once. The world and the haze behind the progress line both read it */
export const NIGHT = "#8F7666";
export function dusk(T) { const s = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2; }; return s(K.DARK, K.DARK + 0.8) * (1 - s(K.LIGHT, K.LIGHT + 0.9)); }
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "A LIST ?", "ADD AI !", J("a1", 4, -0.05)],
  [J("a2", 0, -0.05), "ADD AI", "+ BUTTON", H.BTN - 0.06, { steps: [[H.CHAT - 0.06, "+ CHAT"], [H.SPA - 0.06, "+ SPARKLES"]] }],
  [J("a5", 0, -0.05), "THE MILK ?", "THAT'S ON YOU", J("a6", 0, -0.05)],
  [J("a7", 0, -0.05), "TAKEN AWAY", "NOTHING", H.ZERO - 0.05],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("cnt", 0, -0.05), "JOBS LEFT", "COUNT THEM", J("cnt", 1, -0.05), { steps: K.FALLS.map((t, i) => [t, String(i + 1)]) }],
  [J("same", 0, -0.05), "BEFORE AI", "4 JOBS", J("same", 1, -0.05)],
  [J("same", 5, -0.05), "AFTER AI", "STILL 4 JOBS", J("same", 6, -0.05)],
  [J("look", 5, -0.05), "LOOK FOR", "THE SWEAT", J("look", 8, -0.05)],
  [J("there", 0, -0.05), "THERE", "REMEMBERING", J("there", 1, -0.05)],
  [J("put", 0, -0.05), "PUT THE AI", "THERE", J("put", 4, -0.05)],
  [J("put", 10, -0.05), "JOBS LEFT", "1 YES", J("put", 14, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 2, -0.03), { steps: [[J("win", 3, -0.03), "IT ASKED FIRST"]] }],
  [J("far", 0, -0.05), "SO FAR", "AI TO SERVICE", J("far", 4, -0.05)],
  [J("far", 10, -0.05), "NOW", "TURN AROUND", J("far", 12, -0.05)],
  [J("ord", 0, -0.05), "THIS ORDER", "1 SERVICE", J("ord", 2, -0.05), { steps: [[J("ord", 6, -0.05), "2 HARD WORK"], [J("ord", 9, -0.05), "3 AI"]] }],
  [J("keep", 0, -0.05), "1 SPARKLE ?", "NO", P.NO - 0.05],
  [J("next", 0, -0.05), "AI DID IT", "YOU'RE TIRED ?", J("next", 11, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["MILK ?", H.HUM, J("a5", 4), { row: 0, open: 1, becomes: [K.TAKES[0] + 0.6, "AI"] }], ["4 JOBS", K.FALLS[3], K.FALLS[3] + 0.1, { row: 1 }], ["STILL 4", K.SAG, K.SAG, { row: 0 }], ["SWEAT", K.FOUND + 0.35, K.FOUND + 0.35, { row: 1 }],
  ["1 YES", K.PRESS, K.PRESS, { row: 0 }], ["6 : 5", V.FLIP, V.FLIP + 0.1, { row: 1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  [H.BOR, "impact-medium-firm", -18], [H.ADD, "pop-large-in", -17], [H.GAM + 0.2, "whoosh-medium-medium", -20],
  ...[H.BTN, H.CHAT, H.SPA].flatMap((t, i) => [[t - 0.16, "whoosh-fast-medium", -20], [t, "impact-medium-hard", -15 + i], [t + 0.02, "foley-card-touch", -16]]), [H.SPA + 0.05, "shimmer-medium-sparkle", -18],
  [H.KB, "keyboard-space-firm", -15], [H.PEEL, "foley-paper-slide", -13], [H.PEEL + 0.42, "pop-small-in", -18], [H.HUM, "impact-heavy-firm", -16], [H.HUM + 0.05, "notification-failure-knock", -19], [H.PC, "mechanical-slider-heavy", -18], [H.PC + 0.5, "impact-medium-firm", -18], [H.ZERO, "digital-blip-clear", -16],
  [K.IN + 0.15, "whoosh-medium-hard", -19], [K.COIN, "impact-medium-firm", -18], [K.KB + 0.1, "keyboard-space-firm", -17],
  ...K.FALLS.flatMap((t, i) => [[t - 0.24, "whoosh-fast-hard", -20], ...hit(t, -14 + i * 0.8, { duck: 1 }), [t, "impact-heavy-firm", -15], [t + 0.12, "foley-wood-slide", -20 + i]]),
  ...K.STICK.flatMap((t, i) => [[t - 0.5, "swish-soft", -24], [t, "tone-ding-high", -21 + i], [t, "foley-paper-touch", -19]]), [K.SAG, "foley-wood-slide", -15], [K.SAG + 0.05, "notification-failure-fall", -20],
  [K.GPT, "impact-medium-firm", -18], [K.GLIT, "celebration-popper", -19], [K.GLIT + 0.2, "shimmer-medium-sparkle", -20], [K.PC, "impact-medium-firm", -18], [K.DARK + 0.1, "digital-power-down", -16], [K.TORCH, "click-toggle-on-firm", -14], [K.TORCH + 0.02, "pop-medium-in", -20],
  ...hit(K.FOUND + 0.05, -17), [K.FOUND + 0.3, "props-drip", -14], [K.FOUND + 0.95, "props-drip", -16], [K.FOUND + 1.7, "props-drip", -18],
  [K.LIGHT + 0.1, "click-toggle-on-firm", -15], [K.LIGHT + 0.12, "digital-power-up", -20], [K.AI - 0.5, "whoosh-slow-medium", -19], [K.AI, "impact-heavy-hard", -14], [K.AI + 0.04, "transform-grow", -17],
  ...K.TAKES.flatMap((t, i) => [[t, "whoosh-medium-hard", -18], [t + 0.36, "impact-heavy-firm", -16], [t + 0.7, "pop-medium-in", -18], [t + 0.7, "tone-step-" + (i + 1), -16]]),
  [K.YES, "pop-large-in", -16], [K.PRESS, "click-button-firm", -11], [K.PRESS, "impact-heavy-hard", -14], [K.PRESS + 0.05, "notification-success-ding-ding", -16], [K.PRESS + 0.24, "whoosh-fast-medium", -21], [K.PRESS + 0.5, "impact-medium-hard", -14], [K.PRESS + 0.5, "cinematic-metal-big", -24, { len: 0.6 }],
  [S.IN + 0.15, "whoosh-medium-hard", -19], ...hit(S.IN + 0.62, -15), [S.AIP, "impact-heavy-firm", -17], [S.SRV, "impact-heavy-firm", -17], [S.TURN, "mechanical-ratchet-heavy", -16], [S.TURN + 0.62, "mechanical-latch-heavy", -14], [S.ROUND, "whoosh-slow-hard", -17],
  ...S.STEPS.flatMap((t, i) => [[S.RISE + 0.12 * i, "foley-wood-slide", -20], [t, "impact-medium-hard", -15], [t, "tone-step-" + (i * 2 + 1), -15]]), [S.STEPS[2] + 0.05, "sting-bright-short", -17],
  [P.IN + 0.15, "whoosh-medium-hard", -19], [P.ONE, "shimmer-short-sparkle", -16], [P.NO, "whoosh-fast-soft", -12], [P.NO + 0.02, "impact-medium-soft", -16], [P.NO + 0.3, "appear-poof", -16],
  [Z.IN + 0.15, "whoosh-medium-hard", -19], [Z.IN + 0.62, "impact-heavy-soft", -14], [Z.IN + 0.62, "impact-medium-firm", -18], ...row(Z.DECK, 0.08, 7, "foley-card-touch", -19), [Z.LAST, "foley-card-slide", -15], [Z.LAST + 0.05, "tone-ding-high", -17], [Z.SIGH, "transform-deflate", -15],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
