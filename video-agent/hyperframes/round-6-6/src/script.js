// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: same question, new answer"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref", YOU = "you"; // YOU: your own things, on brick
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], robot: ["Robot", NEW], me: ["Chatriyan", REF], brain: ["Brain", YOU],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], photos: ["Google Photos", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, photos: 1, swiggy: 1, yt: 1, theme: 1, robot: 1, brain: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "kb", "A name | for my cat?", { gap: 0.35 }],
  ["a2", "gpt", "Biscuit!", { gap: 0.75 }],
  ["a3", "kb", "Same | question.", { gap: 0.45 }],
  ["a4", "gpt", "Professor | Paws!", { gap: 1.15 }],
  ["a5", "pc", "Same question, | two answers? | It's broken.", { gap: 0.7 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.25, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Broken? | Send five hundred | rupees. | Three times.", { gap: 0.75 }],
  ["b2", "pc", "Five hundred. | Five hundred. | Five hundred.", { gap: 0.4 }],
  ["b3", "me", "Perfect. | With money, | nobody wants | a surprise.", { gap: 0.4 }],
  ["c1", "me", "Now a | birthday poem | for Mom. | Every year.", { gap: 0.45 }],
  ["c2", "pc", "Happy birthday. | Happy birthday. | Happy birthday.", { gap: 0.3 }],
  ["c3", "gpt", "I write | a new one | every time.", { gap: 1.25 }],
  // three true seconds on the slope: one for every peg (CUE.luck.PEG follows these words)
  ["w", "me", "Because it picks | every next word | with a | little luck.", { gap: 1.0, hold: { 2: 0.35, 5: 0.4 } }],
  ["n", "me", "That's | non-determinism. | Not a bug.", { gap: 0.65, hold: { 1: 0.15 } }],
  ["win", "me", "New AI | wins.", { gap: 0.6 }], // the same sentence as in the script, with the scoreboard in between
  ["d1", "pc", "And how | do you | test that?", { gap: 1.35 }],
  ["t1", "me", "Never with | one perfect | answer. | Try many.", { gap: 0.4, hold: { 4: 0.25 } }],
  ["t2", "me", "And give people | three buttons: | again, | more ideas, | edit.", { gap: 0.75 }],
  ["k1", "kb", "Again! | Again! | Again!", { gap: 0.35 }],
  ["g1", "gpt", "Sir Meows | a Lot?", { gap: 0.7 }],
  ["k2", "kb", "The cat | wants | Biscuit.", { gap: 1.0 }],
  ["next", "me", "Next round: | the AI | loves | your idea. | Any idea.", { gap: 1.75, hold: { 6: 0.1 } }], // the last line is always called "next"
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
  // the machine: UP = when each ball is let go, IN = when it's in its cup. RUN = what a ball needs from one to the other
  hook: { RUN: 1.28, UP: [J("a2", 0, -1.24), J("a4", 0, -1.24)], IN: [J("a2", 0, 0.04), J("a4", 0, 0.04)], BACK: J("a3", 0, 0), PC: J("a5", 0, 0.05), SIGN: J("a5", 5, 0.12), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  money: { IN: J("b1", 0, -0.3), PC: J("b1", 1, 0), CUPS: [1, 3, 5].map((k) => J("b2", k, 0.12)), BELL: J("b3", 0, 0.12), SLIP: J("b3", 2, 0.05), OUT: J("c1", 0, -0.3) },
  cards: { IN: J("c1", 0, -0.3), CAKE: [J("c1", 6, 0), J("c1", 6, 0.22), J("c1", 7, 0.12)], CARD: [1, 3, 5].map((k) => J("c2", k, 0.1)), TIP: J("c2", -1, 0.1), OUT: J("c3", 0, -0.5) },
  poems: { IN: J("c3", 0, -0.5), UP: [0, 1, 2, 3, 4].map((i) => J("c3", 0, -0.35 + 0.3 * i)), OUT: J("w", 0, -0.35) },
  luck: { IN: J("w", 0, -0.35), PEG: [0, 1, 2].map((i) => J("w", 0, 0.12 + 1.12 * i)), OUT: J("n", 0, -0.4) },
  bug: { IN: J("n", 0, -0.4), CARD: J("n", 1, 0.05), DROP: J("n", 4, 0.1), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("d1", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  test: { IN: J("d1", 0, -0.35), LIST: J("d1", 1, 0), CASE: J("t1", 1, 0), AWAY: J("t1", 4, 0.3), POUR: J("t1", 5, 0.1), RISE: [5, 6, 8].map((k) => J("t2", k, 0.02)), JUMP: [0, 1, 2].map((k) => J("k1", k, 0.1)), OUT: J("g1", 0, -0.45) },
  shelf: { IN: J("g1", 0, -0.45), TAG: J("g1", 3, 0.08), SHUT: J("g1", 3, 0.5), PUSH: [0, 1, 2, 3].map((i) => J("k2", 1, 0.15 + 0.55 * i)), OUT: J("next", 0, -0.2) },
  wheel: { IN: J("next", 0, -0.2), LAND: J("next", 4, 0.12), ROBOT: J("next", 7, 0.05), OUT: CTA0 },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, money: M, cards: K, poems: Q, luck: U, bug: B, verdict: V, test: X, shelf: Y, wheel: Z, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "A NAME", "FOR MY CAT ?", -1],
  [J("a2", 0, -0.05), "1ST ANSWER", "BISCUIT", J("a2", 0, 0.05)],
  [J("a3", 0, -0.05), "ASK AGAIN", "SAME QUESTION", J("a3", 1, -0.05)],
  [J("a4", 0, -0.05), "2ND ANSWER", "PROFESSOR PAWS", J("a4", 0, 0.05)],
  [J("a5", 0, -0.05), "2 ANSWERS ?", "IT'S BROKEN", J("a5", 4, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "SEND 500", "3 TIMES", J("b1", 5, -0.05)],
  [J("b2", 0, -0.05), "OLD AI", "500", M.CUPS[0], { steps: [[M.CUPS[1], "500 500"], [M.CUPS[2], "500 500 500"]] }],
  [J("b3", 0, -0.05), "MONEY", "NO SURPRISES", J("b3", 3, -0.05)],
  [J("c1", 0, -0.05), "MOM'S POEM", "EVERY YEAR", J("c1", 6, -0.05)],
  [J("c2", 0, -0.05), "OLD AI", "SAME CARD", K.CARD[1], { steps: [[K.CARD[2], "1 CARD"]] }],
  [J("c3", 0, -0.05), "NEW AI", "A NEW POEM", J("c3", 2, -0.05), { steps: [[J("c3", 5, -0.05), "EVERY TIME"]] }],
  [J("w", 0, -0.05), "NEXT WORD ?", "A LITTLE LUCK", J("w", 6, -0.05)],
  [J("n", 0, -0.05), "THE WORD", "NON-DETERMINISM", J("n", 1, -0.05), { steps: [[J("n", 2, -0.05), "NOT A BUG"]] }],
  [J("win", 0, -0.05), "THIS ROUND", "NEW AI WINS", J("win", 2, -0.03)],
  [J("d1", 0, -0.05), "HOW DO YOU", "TEST THAT ?", J("d1", 4, -0.05)],
  [J("t1", 0, -0.05), "NOT WITH", "1 ANSWER", J("t1", 2, -0.05)],
  [J("t1", 5, -0.05), "TRY", "MANY", J("t1", 6, -0.05)],
  [J("t2", 0, -0.05), "3 BUTTONS", "AGAIN", J("t2", 5, -0.05), { steps: [[J("t2", 6, -0.05), "MORE IDEAS"], [J("t2", 8, -0.05), "EDIT"]] }],
  [J("k1", 0, -0.05), "AGAIN !", "AGAIN !", J("k1", 1, -0.05), { steps: [[J("k1", 2, -0.05), "AGAIN ! AGAIN !"]] }],
  [J("g1", 0, -0.05), "SIR MEOWS", "A LOT ?", J("g1", 2, -0.05)],
  [J("k2", 0, -0.05), "THE CAT", "WANTS BISCUIT", J("k2", 1, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "IT LOVES IT", J("next", 4, -0.05), { steps: [[J("next", 7, -0.05), "ANY IDEA"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
/** a veil of sand between the slope and the headline: up there the pegs stand right behind it */
export const VEIL = () => [[U.IN + 0.1, U.OUT + 0.3]];
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["IS IT BROKEN ?", B.DROP, J("a5", 4), { row: 0, open: 1, side: -1, becomes: [B.DROP + 0.1, "NOT A BUG"] }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI"] }],
  ["3 BUTTONS", X.RISE[2], X.RISE[2], { row: 0 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
];

/** STANDARD: the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
// helpers: a row of the same sound, a rising scale, a big hit
export const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
export const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
/** one tone for every peg, by the way the ball takes */
const pegs = (t, gap, ks, v = -22) => ks.flatMap((k, i) => [[t + gap * i, "tone-step-" + k, v], [t + gap * i, "impact-light-firm", v - 1]]);
/** STANDARD sounds: the doors, the host's titles, the verdict, the button */
const DOOR_SOUNDS = [[H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }], [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18]];
const TITLE_SOUNDS = [[C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17], [C.GO + 0.15, "whoosh-medium-hard", -19]];
const VERDICT_SOUNDS = [[V.IN + 0.15, "whoosh-medium-hard", -19], [V.WIN + 0.06, "impact-medium-firm", -18], [V.FLIP - 0.28, "whoosh-fast-hard", -19], ...hit(V.FLIP, -13, { duck: 2 }), [V.FLIP, "foley-card-touch", -16], [V.FLIP + 0.03, "celebration-popper", -16], [V.FLIP + 0.3, "impact-heavy-firm", -15], [V.FLIP + 0.32, "notification-success-fanfare", -14], [V.FLIP + 0.4, "celebration-confetti", -25]];
const BUTTON_SOUNDS = [[N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
export const SFX = [
  // the machine: the ball is let go, six pegs, the cup; then the other way
  ...H.UP.flatMap((t, i) => [[t, "click-snap-firm", -20], ...pegs(t + 0.26, 0.17, i ? [1, 2, 1, 3, 4, 3] : [5, 4, 3, 4, 3, 2]), [H.IN[i], "impact-medium-firm", -16], [H.IN[i] + 0.06, i ? "sting-playful-short" : "notification-success-ding-ding", -19]]),
  [H.BACK + 0.1, "swish-soft", -22], [H.PC, "impact-heavy-firm", -16], [H.SIGN, "impact-medium-hard", -15], [H.SIGN + 0.03, "notification-failure-knock", -19],
  // the rail: three times exactly the same sound
  [M.IN + 0.35, "whoosh-slow-medium", -23], ...M.CUPS.flatMap((t) => [[t - 0.68, "foley-wood-slide", -20, { len: 0.5 }], [t, "impact-medium-firm", -16], [t + 0.04, "tone-step-3", -19]]), [M.BELL, "tone-ding-high", -15], [M.SLIP, "foley-paper-slide", -17],
  // the cakes, the cards, the drawer
  ...K.CAKE.map((t, i) => [t, "impact-medium-soft", -18 + i]), ...K.CARD.flatMap((t) => [[t - 0.3, "foley-paper-slide", -20], [t, "foley-card-touch", -15], [t + 0.02, "tone-step-2", -21]]), [K.TIP + 0.32, "impact-light-firm", -19], [K.TIP + 0.55, "foley-wood-slide", -19],
  // five balls, five poems
  ...Q.UP.flatMap((t, i) => [[t, "click-snap-firm", -24], ...pegs(t + 0.24, 0.14, [2, 3, 4, 3, 4, 5], -27).filter((_, k) => k % 2 === i % 2), [t + 1.1, "pop-large-in", -18 + 0.5 * i], [t + 1.12, "tone-step-" + (i + 1), -20]]),
  // the slope: it hits a peg, wobbles, goes
  [U.IN + 0.2, "whoosh-medium-hard", -20], ...U.PEG.flatMap((t, i) => [[t, "impact-heavy-firm", -16], [t + 0.02, "tone-step-" + (2 * i + 1), -19], [t + 0.12, "pop-medium-in", -20], [t + 0.24, "pop-medium-in", -20], [t + 0.62, "whoosh-medium-medium", -20], [t + 0.7, "tone-ding-mid", -22]]),
  [B.CARD, "foley-card-slide", -17], [B.CARD + 0.02, "sting-minimal-short", -19], [B.DROP - 0.3, "click-snap-firm", -19], [B.DROP, "impact-heavy-firm", -15], [B.DROP + 0.22, "impact-medium-firm", -19],
  // the test
  [X.LIST, "foley-paper-slide", -18], ...row(X.LIST + 0.2, 0.22, 4, "foley-wood-slide", -25), [X.CASE, "impact-medium-hard", -17], [X.CASE + 0.03, "foley-glass-touch", -17], [X.AWAY, "mechanical-slider-heavy", -17], [X.POUR, "whoosh-medium-hard", -19], ...Array.from({ length: 14 }, (_, i) => [X.POUR + 0.4 + 0.09 * i, "impact-light-firm", -24 + (i % 3)]), ...[0, 1, 2, 3, 4].map((i) => [X.POUR + 1.35 + 0.13 * i, "tone-step-" + (i + 1), -20]),
  ...X.RISE.flatMap((t, i) => [[t - 0.2, "swish-soft", -23], [t, "impact-medium-firm", -16], [t + 0.02, "tone-step-" + (2 * i + 1), -20]]), ...X.JUMP.flatMap((t, i) => [[t, "impact-heavy-firm", -14 + 0.5 * i], [t, "click-mouse-firm", -15], [t + 0.05, "pop-large-in", -19]]),
  // the cat decides
  [Y.TAG, "impact-medium-hard", -15], [Y.TAG + 0.04, "sting-playful-short", -18], ...Y.PUSH.flatMap((t, i) => [[t, "foley-wood-slide", -19], [t + 0.52, "impact-medium-firm", -16 - 0.5 * i], [t + 0.54, "tone-step-" + (4 - i), -21]]),
  // the square wheel
  [Z.LAND - 1.05, "impact-medium-firm", -18], [Z.LAND - 0.2, "whoosh-fast-hard", -18], ...hit(Z.LAND, -12), [Z.LAND + 0.18, "impact-heavy-firm", -18], [Z.ROBOT, "mechanical-ratchet-light", -18], [Z.ROBOT + 0.15, "notification-success-fanfare", -17],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
