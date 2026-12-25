// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The voices lead. tools/voices.mjs puts the lines one after the other (src/timing.js), and every moment here and in the pictures is
// named by a word: at("wa1", 2) is the second the third word of that line starts. A new recording moves everything with it.
// Until there are recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names. CHANNEL stands by the progress line and at the foot of the button
export const TITLE = "Design for AI: Learning Curve"; // for the file only
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref";
export const WHO = { gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], me: ["Chatriyan", REF] };
/** how much faster each voice plays than it was recorded */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three words each, as in the reel).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  the pause after this word (all other pauses are cut to 0.15)
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["gpt1", "gpt", "Somebody | had to teach | your parents | the phone.", { gap: 0.35 }],
  ["claude1", "claude", "Nobody | taught them | voice notes.", { gap: 0.35 }],
  ["wa1", "wa", "I've had | voice notes | since 2013.", { gap: 0.45 }],
  ["kb1", "kb", "One button. | No AI | needed.", { gap: 0.25 }],
  ["kb2", "kb", "So what's | so special | about you?", { gap: 0.4 }],
  ["stop", "me", "Stop.", { gap: 0.2, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["me2", "me", "And the | old team | has a point. | Your parents | already knew | how to talk.", { gap: 0.75, hold: { 6: 0.4 } }],
  ["test", "me", "So today's | test: | one wrong | letter.", { gap: 0.5, hold: { 2: 0.2 } }],
  ["pc1", "pc", "Bad command | or file name.", { gap: 0.5 }],
  ["kb3", "kb", "One letter, | and nothing | happens?", { gap: 0.4 }],
  ["pc2", "pc", "Learn my | language. | Exactly.", { gap: 0.3 }],
  ["claude2", "claude", "Our turn. | Four typos.", { gap: 0.45 }],
  ["gpt2", "gpt", "Tomato soup? | Here's the | recipe.", { gap: 0.5 }],
  ["kb4", "kb", "Hey, | I've fixed | typos | for years!", { gap: 0.8 }],
  ["me3", "me", "You fix | the words. | They answer | them.", { gap: 0.3 }],
  ["me4", "me", "What you | must learn | first | is the | learning curve.", { gap: 0.45 }],
  ["me5", "me", "Typed | commands | were a cliff. | AI is | almost flat.", { gap: 0.35, hold: { 4: 0.15 } }],
  ["win", "me", "New AI | wins.", { gap: 0.45 }],
  ["pc3", "pc", "Bad command | or file name.", { gap: 1.05 }],
  ["me6", "me", "Design for | what people | already know.", { gap: 0.4 }],
  ["pc4", "pc", "I do exactly | what I'm | told.", { gap: 0.4 }],
  ["next", "me", "Next round: | how many | commands | make one | slide?", { gap: 0.4 }],
];
const L = Object.fromEntries(SPOKEN.map((l) => [l.key, l]));
/** the film second at which a word of a line starts (2.5 = halfway through the third word); -1 = the line's end */
export function at(key, k = 0) { const w = L[key]?.words; if (!w) return 0; if (k < 0) return w[w.length - 1][1]; const i = Math.floor(k); return w[i][0] + (w[i][1] - w[i][0]) * (k - i); }
/** the button at the end comes this long after the last word, and the film runs this long after it */
export const CTA = () => at("next", -1) + 0.45;
export const DURATION = Math.round((CTA() + 2.6) * 30) / 30;

/** The moments of every scene, by the word that sets them off. The scenes draw by this table and the sounds below are laid on it. */
const J = (key, k, d = 0) => at(key, k) + d, all = (key, ks, d = 0) => ks.map((k) => at(key, k) + d), CTA0 = CTA() - 0.12;
export const CUE = {
  hook: { LAND: 0.22, LESSON: [J("gpt1", 1, 0.05), J("gpt1", 3, 0.05), J("gpt1", 5, 0.05)], PHONE: J("gpt1", 7), CL: J("claude1", 0, 0.05), BLOW: J("claude1", 1), NOTE: J("claude1", 3), NONE: J("claude1", 4, 0.1), FLY: J("wa1", 0, -0.4), WA: J("wa1", 0, 0.1), WNOTE: J("wa1", 2), Y13: J("wa1", 5, 0.1), KB: J("kb1", 0, 0.05), PRESS: J("kb1", 1, 0.1), NOAI: J("kb1", 2), TURN: J("kb2", 0, -0.2), SPECIAL: J("kb2", 3), YOU: J("kb2", 5), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) },
  host: { IN: J("me1", 0, -0.05), NAME: J("me1", 1), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("me2", 0, -0.3), TEAM: J("me2", 2), POINT: J("me2", 6, 0.1), PAR: J("me2", 7), KNEW: J("me2", 10), TALK: J("me2", 13), OUT: J("test", 0, -0.4) },
  test: { IN: J("test", 0, -0.4), TEST: J("test", 2), WRONG: J("test", 4), LETTER: J("test", 5), BAD: J("pc1", 0, -0.12), THROW: J("pc1", 3), KB: J("kb3", 0, -0.1), NOTHING: J("kb3", 3), LEARN: J("pc2", 0), BOOKS: [0, 1, 2, 3, 4].map((i) => J("pc2", 0, 0.12 + i * 0.27)), EXACT: J("pc2", 3), OUT: J("claude2", 0, -0.35) },
  turn: { IN: J("claude2", 0, -0.35), OUR: J("claude2", 0), TYPO: [0, 1, 2, 3].map((i) => J("claude2", 2, i * 0.2)), SOUP: J("gpt2", 0), RECIPE: J("gpt2", 4), KB: J("kb4", 0, -0.05), FIX: J("kb4", 2), FIXED: J("kb4", 3), YOU: J("me3", 0), THEY: J("me3", 4), ANS: J("me3", 5), OUT: J("me4", 0, -0.3) },
  hill: { IN: J("me4", 0, -0.3), CURVE: J("me4", 2), TERM: J("me4", 6), CLIFF: J("me5", 0, -0.25), FALL: J("me5", 4, 0.1), FLAT: J("me5", 5, -0.05), ALMOST: J("me5", 7), WIN: J("win", 0), CUP: J("win", 2, 0.45), BACK: J("pc3", 0, -0.4), BAD: J("pc3", 0), OUT: J("me6", 0, -0.3) },
  next: { IN: J("me6", 0, -0.3), DESIGN: J("me6", 0), PEOPLE: J("me6", 3), KNOW: J("me6", 5), PC: J("pc4", 0, -0.25), TOLD: J("pc4", 5), NEXT: J("next", 0), STEP: [0, 1, 2, 3, 4, 5].map((i) => J("next", 2, i * (at("next", 6) - at("next", 2)) / 5.5)), SLIDE: J("next", 6), GO: CTA0, PRESS: CTA0 + 1.05 },
};
const { hook: H, intro: I, host: C, test: X, turn: K, hill: W, next: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "SOMEBODY", "TAUGHT THEM", J("gpt1", 3, -0.05)],
  [J("claude1", 0, -0.05), "NOBODY", "TAUGHT THIS", J("claude1", 3, -0.05)],
  [H.FLY + 0.05, "VOICE NOTES", "SINCE 2013", J("wa1", 5, -0.05)],
  [J("kb1", 0, -0.05), "ONE BUTTON", "NO AI NEEDED", J("kb1", 2, -0.05)],
  [H.TURN, "SO WHAT'S", "SO SPECIAL ?", J("kb2", 2, -0.05)],
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("me2", 0, -0.05), "OLD AI", "HAS A POINT", J("me2", 4, -0.05)],
  [J("me2", 7, -0.05), "THEY ALREADY", "KNEW HOW TO TALK", J("me2", 10, -0.05)],
  [J("test", 0, -0.05), "THE TEST", "1 WRONG LETTER", X.WRONG - 0.05],
  [J("pc1", 0, -0.05), "1 LETTER", "NOTHING HAPPENS", X.NOTHING - 0.05],
  [J("pc2", 0, -0.05), "LEARN MY", "LANGUAGE", J("pc2", 2, -0.05)],
  [J("claude2", 0, -0.05), "TYPOS", "1", K.TYPO[0], { steps: [[K.TYPO[1], "2"], [K.TYPO[2], "3"], [K.TYPO[3], "4"]] }],
  [J("gpt2", 0, -0.05), "4 TYPOS", "STILL AN ANSWER", K.RECIPE - 0.05],
  [J("kb4", 0, -0.05), "TYPOS FIXED", "FOR YEARS", J("kb4", 4, -0.05)],
  [J("me3", 0, -0.05), "FIX THE WORDS", "ANSWER THEM", K.THEY],
  [J("me4", 0, -0.05), "THE", "LEARNING CURVE", W.TERM - 0.05],
  [J("me5", 0, -0.05), "COMMANDS", "A CLIFF", J("me5", 4, -0.05)],
  [W.FLAT, "TALK TO AI", "ALMOST FLAT", W.ALMOST],
  [J("win", 0, -0.05), "THIS ROUND", "NEW AI WINS", J("win", 2, -0.03)],
  [W.BACK + 0.2, "OLD AI", "NO COMMENT", J("pc3", 1)],
  [J("me6", 0, -0.05), "DESIGN FOR", "WHAT THEY KNOW", J("me6", 2, -0.05)],
  [J("pc4", 0, -0.05), "I DO WHAT", "I'M TOLD", N.TOLD - 0.05],
  [J("next", 0, -0.05), "NEXT ROUND", "HOW MANY ?", J("next", 2, -0.05)],
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** when the doors of the intro are shut: nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["2013", H.Y13, H.Y13, { row: 0 }], ["WHY ?", K.ANS, H.YOU, { row: 0, open: 1, side: -1, becomes: [K.ANS + 0.3, "ANSWERS"] }], ["TEST", X.TEST, X.TEST, { row: 1 }],
  ["WHO WINS ?", W.CUP, C.UX, { row: 1, open: 1, side: -1, becomes: [W.CUP + 0.2, "NEW AI"] }], ["NEXT ?", DURATION - 0.6, N.NEXT, { row: 0, side: -1 }],
];

/** the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
export const SFX = [
  // the lessons pile up on the parents
  [H.LAND - 0.12, "whoosh-fast-hard", -19], ...hit(H.LAND, -14), ...H.LESSON.flatMap((t, i) => [[t, "impact-medium-firm", -18 + i], [t + 0.02, "writing-pen-tick", -22]]), [H.PHONE, "click-button-firm", -20], ...row(H.PHONE + 0.15, 0.12, 2, "notification-failure-pluck", -21),
  // Claude lands, the lessons blow away, a voice note
  [H.CL - 0.24, "whoosh-medium-medium", -21], [H.CL, "impact-medium-hard", -17], [H.CL + 0.05, "shimmer-short-bright", -25], [H.BLOW, "whoosh-medium-hard", -19], [H.NOTE, "notification-message-in-clear", -16], [H.NOTE, "pop-large-bubble", -18], [H.NONE, "pop-medium-in", -20],
  [H.FLY + 0.15, "whoosh-slow-hard", -18], ...hit(H.WA), [H.WNOTE, "pop-large-in", -19], [H.WNOTE + 0.02, "notification-message-out-clear", -19], [H.Y13, "impact-heavy-firm", -15], [H.Y13, "data-number-land", -19],
  [H.KB - 0.2, "whoosh-medium-medium", -21], [H.KB + 0.1, "impact-medium-firm", -18], [H.PRESS, "click-mouse-firm", -14], [H.PRESS, "impact-medium-firm", -17], [H.NOAI, "pop-medium-in", -20],
  [H.TURN + 0.15, "whoosh-medium-hard", -19], ...row(H.TURN + 0.42, 0.12, 2, "impact-light-firm", -21), [H.SPECIAL, "pop-large-in", -18], [H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }],
  // the doors
  [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19],
  [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18],
  // the host, the series, the channel
  [C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17],
  [C.GO + 0.15, "whoosh-medium-hard", -19], ...row(C.TEAM, 0.14, 2, "impact-medium-soft", -19), [C.POINT, "tone-ding-high", -18], [C.POINT, "pop-large-in", -19], [C.PAR, "whoosh-medium-soft", -20], [C.PAR + 0.35, "pop-medium-bubble", -19], [C.KNEW, "pop-small-bubble", -19], [C.TALK, "pop-large-bubble", -18],
  // one wrong letter
  [X.IN + 0.15, "whoosh-medium-hard", -19], [X.TEST, "impact-medium-firm", -18], ...row(X.TEST + 0.1, 0.1, 3, "keyboard-space-firm", -21), [X.WRONG, "mechanical-ratchet-light", -21, { len: 0.34 }], [X.LETTER, "impact-medium-hard", -16], [X.LETTER + 0.03, "keyboard-space-firm", -18],
  [X.BAD, "notification-failure-knock", -16], [X.BAD, "digital-power-down", -22], [X.THROW, "zip-out-hard", -18], [X.THROW + 0.55, "impact-heavy-soft", -15], [X.KB + 0.2, "impact-medium-firm", -19], [X.NOTHING, "notification-failure-pluck", -20], ...X.BOOKS.flatMap((t, i) => [[t - 0.1, "whoosh-fast-medium", -24], [t, "impact-heavy-firm", -17 + 0.6 * i], [t + 0.02, "foley-card-touch", -20]]),
  // four typos, and still an answer
  [K.IN + 0.15, "whoosh-medium-hard", -19], [K.OUR, "notification-message-out-clear", -18], ...K.TYPO.map((t, i) => [t, "tone-step-" + [1, 2, 3, 5][i], -18]), ...K.TYPO.map((t) => [t, "writing-pen-tick", -21]), [K.SOUP, "notification-message-in-clear", -16], [K.SOUP, "pop-large-bubble", -18], [K.RECIPE - 0.12, "whoosh-fast-medium", -20], [K.RECIPE, "impact-heavy-firm", -15], [K.RECIPE, "foley-glass-touch", -18],
  [K.KB + 0.15, "whoosh-medium-hard", -19], [K.KB + 0.35, "impact-medium-firm", -18], [K.FIX, "keyboard-typing-quick-short", -21, { len: 0.38 }], [K.FIXED, "click-snap-firm", -18], [K.THEY, "whoosh-medium-medium", -20], [K.ANS, "sting-warm-short", -17], [K.ANS, "pop-large-in", -19],
  // the learning curve
  [W.IN + 0.15, "whoosh-slow-hard", -18], [W.CURVE, "writing-marker-draw", -24, { len: 0.85 }], [W.TERM, "impact-heavy-firm", -16], [W.TERM, "shimmer-medium-soft", -23], [W.CLIFF + 0.15, "whoosh-medium-hard", -19], [W.FALL, "transform-deflate", -18], [W.FALL + 0.5, "impact-heavy-soft", -17], [W.FLAT + 0.1, "whoosh-slow-hard", -17], ...row(W.ALMOST, 0.22, 3, "foley-plastic-touch", -23),
  [W.CUP - 0.14, "whoosh-fast-hard", -18], ...hit(W.CUP, -12, { duck: 2 }), [W.CUP, "celebration-popper", -15], [W.CUP + 0.04, "notification-success-fanfare", -14], [W.CUP + 0.2, "celebration-confetti", -25], [W.BACK + 0.15, "whoosh-medium-hard", -18], [W.BAD, "notification-failure-knock", -16],
  // design for what they know; then the computer that does exactly what it's told
  [N.IN + 0.15, "whoosh-medium-hard", -19], [N.DESIGN + 0.1, "click-mouse-firm", -19], [N.PEOPLE, "click-snap-firm", -18], [N.PEOPLE, "pop-large-in", -19], [N.KNOW, "notification-success-soft", -17], [N.KNOW + 0.1, "pop-medium-bubble", -20], [N.PC + 0.15, "whoosh-medium-hard", -19], [N.PC + 0.3, "impact-heavy-firm", -15], [N.TOLD, "keyboard-space-firm", -18],
  [N.NEXT, "whoosh-medium-medium", -20], ...N.STEP.flatMap((t, i) => [[t, "keyboard-space-firm", -20], [t, "tone-step-" + [1, 2, 3, 4, 5, 5][i], -21]]), [N.SLIDE, "impact-heavy-hard", -14], [N.SLIDE, "notification-failure-pluck", -20],
  // the button comes up with everybody behind it, and you press it
  [N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23],
];
