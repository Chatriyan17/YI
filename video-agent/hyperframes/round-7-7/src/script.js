// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: catch the train"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref", YOU = "you"; // YOU: your own things, on brick
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], robot: ["Robot", NEW], me: ["Chatriyan", REF], brain: ["Brain", YOU],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], photos: ["Google Photos", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD], clock: ["Alarm Clock", OLD],
  washer: ["Washing Machine", OLD], loco: ["The Rocket", OLD], press: ["Printing Press", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, photos: 1, swiggy: 1, yt: 1, theme: 1, clock: 1, washer: 1, loco: 1, press: 1, robot: 1, brain: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "kb", "I said | CATCH | the train!", { gap: 0.3 }],
  ["a2", "washer", "Caught it.", { gap: 0.3 }],
  ["a3", "kb", "Not like | THAT!", { gap: 0.55 }],
  ["a4", "washer", "And... | spin.", { gap: 0.35, hold: { 0: 0.45 } }],
  ["a5", "kb", "It shrank! | How do I | get home | NOW?!", { gap: 1.65 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.25, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "It did | what you said. | Not | what you meant.", { gap: 0.8, hold: { 4: 0.2 } }],
  ["b2", "pc", "We've followed | steps for | seventy years!", { gap: 0.55 }],
  ["b3", "me", "Then get | a ticket. | They sell out | in one minute.", { gap: 0.4 }],
  ["c1", "pc", "Step one?", { gap: 0.45 }],
  ["c2", "kb", "HOME! | Lunch at Mom's, | tomorrow!", { gap: 0.45 }],
  ["c3", "pc", "That's not | a step.", { gap: 0.5 }],
  ["d1", "me", "Now | four superpowers | at once: | agentic | behaviour.", { gap: 2.5 }],
  ["d2", "kb", "Home. | Lunch at Mom's, | tomorrow.", { gap: 0.6 }],
  ["g1", "gpt", "Be there | by twelve. | Tickets open | at ten. | Forty trains: | two fit.", { gap: 0.4, hold: { 3: 0.3, 7: 0.3, 9: 0.3 } }],
  ["g2", "gpt", "Got one. | Do I pay?", { gap: 2.1, hold: { 1: 0.15 } }],
  ["y1", "kb", "YES!", { gap: 0.3 }],
  ["win", "me", "One wish. | It decided | the steps. | New AI | wins.", { gap: 1.0, hold: { 5: 0.35 } }],
  ["w1", "washer", "I'm an | agent too!", { gap: 1.2 }],
  ["w2", "me", "That's | a sticker. | It's called | agent washing. | Really.", { gap: 0.4, hold: { 2: 0.35, 6: 0.15 } }],
  ["les", "me", "So when something | says AGENT, | ask: | who decides | the steps?", { gap: 0.6 }],
  ["w3", "washer", "And... | spin.", { gap: 1.0, hold: { 0: 0.45 } }],
  ["next", "me", "Next round: | a thousand times | faster. | At what?", { gap: 2.35, hold: { 5: 0.1, 6: 0.4 } }], // the last line is always called "next"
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
  hook: { SHUT: J("a2", 1, 0.16), DRUM: J("a3", 0), AND: J("a4", 0), SPIN: J("a4", 1), DING: J("a5", 0, -1.1), TOOT: J("a5", 0, -0.3), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.42) }, // STANDARD, but GO belongs to the line after me1
  block: { IN: J("b1", 0, -0.42), LAND: J("b1", 0, 0.02), TURN: J("b1", 4, 0.3), ROUND: J("b1", 6, 0.1), OUT: J("b2", 0, -0.35) },
  plates: { IN: J("b2", 0, -0.4), HOPS: [J("b2", 0, 0.1), J("b2", 1, 0.2), J("b2", 2, 0.25), J("b2", 4, 0.1), J("b2", 5, 0.12)] },
  hall: { WALL: J("b3", 0, -0.35), TICKET: J("b3", 3, 0.1), MIN: J("b3", 7), FOOT: J("c1", 0, -0.1), WISH: J("c2", 0, -0.12), MOM: J("c2", 3, 0.1), ROUND: J("c3", 0, -0.3), TEN: J("c3", -1, 0.6), SLAM: J("c3", -1, 1.85), BONK: J("c3", -1, 1.97) },
  again: { BACK: J("d1", 0, -0.35), KEYS: [1, 2, 3, 4].map((k) => J("d1", k, 0.03)), TERM: J("d1", 5, 0.02), WISH: J("d2", 0, -0.1),
    STAIR: [J("g1", 0, 0.06), J("g1", 4, 0.06), J("g1", 8, 0.06), J("g1", -1, 1.75)], TWELVE: J("g1", 3, 0.12), LIT: J("g1", 7, 0.1), BOARD: J("g1", 8, -0.1), TWO: J("g1", 10, 0.06), SIT: J("g1", -1, 0.55), TICK: [J("g1", -1, 0.65), J("g1", -1, 1.1)], TEN: J("g1", -1, 1.55), ROLL: J("g1", -1, 1.95), HALF: J("g2", 1, 0.1), PAY: J("g2", 4, 0.02), YES: J("y1", 0, 0.14), TRAIN: J("y1", 0, 0.35), WIDE: J("win", 0, -0.1) },
  verdict: { IN: J("win", 6, -0.4), WIN: J("win", 6, 0.02), FLIP: J("win", 8, 0.45), OUT: J("w1", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  sticker: { IN: J("w1", 0, -0.35), SQUEEZE: J("w1", 0, 0.0), STICK: J("w1", 2, 0.1), PEEL: J("w2", 0, 0.05), OFF: J("w2", 2, 0.5), WORD: J("w2", 5, 0.02), OUT: J("les", 0, -0.35) },
  lesson: { IN: J("les", 0, -0.35), PLATES: J("les", 1, 0.02), STAIRS: J("les", 3, 0.0), Q: J("les", 6, -0.05), OUT: J("w3", 0, -0.5) },
  last: { IN: J("w3", 0, -0.5), AND: J("w3", 0), SPIN: J("w3", 1), DING: J("w3", -1, 0.5), FIT: J("w3", -1, 1.45), WAVE: J("next", 0, -0.45), BOX: J("next", 1, 0.05), REV: J("next", 3, 0), OFF: J("next", 6, 0.08), SIGN: J("next", 6, 0.55) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, block: B, plates: P, hall: W, again: A, verdict: V, sticker: K, lesson: Q, last: Z, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "I SAID", "CATCH IT !", J("a1", 2, -0.05)],
  [J("a2", 0, -0.05), "TRAIN ?", "CAUGHT", J("a2", 1, 0.1)],
  [J("a3", 0, -0.05), "NOT LIKE", "THAT !", J("a3", 2, -0.05)],
  [J("a4", 0, -0.05), "AND ...", "SPIN", J("a4", 1, -0.05)],
  [J("a5", 0, -0.05), "IT SHRANK !", "GET HOME HOW ?", J("a5", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "WHAT I SAID", "NOT MEANT", J("b1", 5, -0.05)],
  [J("b2", 0, -0.05), "70 YEARS", "OF STEPS", J("b2", 2, -0.05)],
  [J("b3", 0, -0.05), "GET A TICKET", "1 MINUTE", J("b3", 7, -0.05)],
  [J("c1", 0, -0.05), "STEP 1 ?", "NO STEP HERE", J("c1", 1, 0.1)],
  [J("c2", 0, -0.05), "MY WISH", "LUNCH AT MOM'S", J("c2", 1, -0.05)],
  [J("c3", 0, -0.05), "A WISH", "IS NOT A STEP", J("c3", 1, -0.05)],
  [W.TEN - 0.05, "10:00", "SOLD OUT", W.SLAM + 0.04],
  [J("d1", 0, -0.05), "4 POWERS", "AT ONCE", J("d1", 3, -0.05), { steps: [[A.TERM - 0.05, "AGENTIC"]] }],
  [J("d2", 0, -0.05), "SAME WISH", "SAME MINUTE", J("d2", 1, -0.05)],
  [J("g1", 0, -0.05), "INTENT", "BE THERE BY 12", J("g1", 2, -0.05)],
  [J("g1", 4, -0.05), "SYSTEM", "OPENS AT 10", J("g1", 5, -0.05)],
  [J("g1", 8, -0.05), "DATA", "40 TRAINS", J("g1", 8, 0.2), { steps: [[J("g1", 10, -0.05), "2 FIT"]] }],
  [A.TEN - 0.05, "AUTOMATION", "GOT ONE", J("g2", 0, -0.05), { steps: [[J("g2", 2, -0.05), "DO I PAY ?"]] }],
  [J("y1", 0, -0.05), "YOU DECIDE", "YES !", J("y1", 0, 0.05)],
  [J("win", 0, -0.05), "1 WISH", "IT FOUND 4 STEPS", J("win", 2, -0.05)],
  [J("win", 6, -0.05), "THIS ROUND", "NEW AI WINS", J("win", 8, -0.03)],
  [J("w1", 0, -0.05), "ME TOO !", "AGENT", J("w1", 2, -0.03)],
  [J("w2", 0, -0.05), "A STICKER", "AGENT WASHING", J("w2", 5, -0.05)],
  [J("les", 0, -0.05), "IT SAYS AGENT", "WHO DECIDES ?", J("les", 6, -0.05)],
  [J("w3", 0, -0.05), "AND ...", "SPIN", J("w3", 1, -0.05), { steps: [[Z.FIT, "IT FITS"]] }],
  [J("next", 0, -0.05), "NEXT ROUND", "1,000 X FASTER", J("next", 3, -0.05), { steps: [[J("next", 7, -0.05), "AT WHAT ?"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["SAID", B.LAND, B.LAND, { row: 1 }], ["TICKET ?", A.YES, W.TICKET, { row: 0, open: 1, side: -1, becomes: [A.YES, "4 STEPS"] }], ["NEW AI", V.FLIP + 0.2, V.FLIP + 0.2, { row: 1, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
const toot = (t, v = -17) => [[t, "note-d5", v], [t, "note-f5", v]], ding = (t, v = -14) => [t, "tone-ding-mid", v], tick = (t, v = -14) => [t, "time-clock", v, { len: 0.25 }];
export const SFX = [
  // the train goes in like a noodle, the door, the wash
  [0.02, "whoosh-slow-hard", -17], ...row(0.12, 0.27, 7, "mechanical-latch-light", -20), ...row(0.2, 0.4, 4, "impact-light-firm", -22), [H.SHUT - 0.12, "whoosh-fast-hard", -18], ...hit(H.SHUT, -11), [H.SHUT, "mechanical-latch-heavy", -11], ...row(H.SHUT + 0.12, 0.13, 3, "impact-light-firm", -19),
  ...row(H.DRUM, 0.12, 5, "foley-glass-touch", -19), [H.AND, "click-snap-firm", -15], [H.SPIN, "move-spin", -14], [H.SPIN + 0.05, "bass-rumble-short", -17], [H.SPIN + 0.1, "props-splash", -18], ...row(H.SPIN + 0.1, 0.16, 7, "impact-light-firm", -20, 0.6), ding(H.DING), [H.DING + 0.04, "mechanical-latch-heavy", -16], [H.DING + 0.12, "props-splash", -12], [H.DING + 0.3, "transform-shrink", -16], ...toot(H.TOOT, -13), ...toot(H.TOOT + 0.22, -14),
  // said, meant; the plates
  [B.LAND - 0.12, "whoosh-fast-hard", -18], ...hit(B.LAND, -12), [B.TURN, "whoosh-medium-medium", -17], [B.ROUND, "impact-heavy-firm", -15], [B.ROUND + 0.02, "tone-ding-mid", -19], ...P.HOPS.flatMap((t, i) => [[t, "impact-medium-firm", -16], [t + 0.01, "keyboard-space-firm", -15]]),
  [W.WALL + 0.1, "whoosh-medium-hard", -18], [W.TICKET, "impact-medium-firm", -17], tick(W.TICKET + 0.3), tick(W.MIN), tick(W.MIN + 0.45), [W.FOOT, "impact-medium-firm", -16], [W.WISH, "whoosh-fast-medium", -18], [W.WISH + 0.12, "pop-large-in", -15], ...row(W.MOM - 0.3, 0.09, 4, "keyboard-letter-firm", -18), [W.MOM + 0.1, "tone-ding-high", -15], [W.ROUND, "foley-paper-slide", -15], [W.ROUND + 0.35, "foley-wood-touch", -17],
  tick(W.TEN - 0.35), [W.TEN, "mechanical-shutter-heavy", -12], ding(W.TEN + 0.01, -16), [W.TEN + 0.1, "whoosh-slow-hard", -13], ...row(W.TEN + 0.25, 0.09, 8, "impact-light-firm", -20), [W.SLAM - 0.08, "whoosh-fast-hard", -18], [W.SLAM, "mechanical-shutter-heavy", -10], ...hit(W.SLAM, -11), [W.BONK, "impact-medium-hard", -16], [W.BONK + 0.12, "notification-failure-pluck", -17],
  // the same minute again, and four stairs
  [A.BACK + 0.1, "mechanical-ratchet-light", -14], [A.BACK + 0.2, "whoosh-slow-medium", -17], ...A.KEYS.map((t, i) => [t, "impact-heavy-firm", -18 + i]), [A.TERM, "foley-card-touch", -14], [A.TERM, "sting-bright-short", -17], [A.WISH, "pop-small-in", -16],
  ...["note-as4", "note-e4", "note-c4", "note-g4"].flatMap((n, i) => [[A.STAIR[i], n, -11], [A.STAIR[i], "impact-heavy-firm", -17], [A.STAIR[i] - 0.05, "mechanical-slider-heavy", -21]]),
  [A.TWELVE, "tone-ding-mid", -18], [A.LIT, "mechanical-switch-heavy", -15], [A.BOARD, "whoosh-medium-medium", -18], ...row(A.BOARD + 0.12, 0.05, 11, "data-tick", -19), [A.TWO, "notification-success-sparkle", -17], tick(A.TICK[0], -11), tick(A.TICK[1], -11), [A.TEN, "mechanical-shutter-heavy", -12], ding(A.TEN + 0.01, -16),
  [A.ROLL, "foley-paper-slide", -12], [A.ROLL + 0.1, "whoosh-slow-medium", -17], [A.HALF, "impact-medium-firm", -15], [A.PAY - 0.05, "pop-large-in", -14], [A.YES, "click-mouse-firm", -11], ...hit(A.YES, -11), ["note-f4", "note-a4", "note-c5"].map((n) => [A.YES + 0.04, n, -11]), [A.YES + 0.1, "foley-paper-slide", -13], [A.TRAIN + 0.1, "whoosh-slow-hard", -15], ["note-d4", "note-f4"].map((n) => [A.TRAIN + 0.6, n, -12]),
  // the sticker
  ...row(K.SQUEEZE, 0.13, 6, "impact-medium-firm", -18), [K.STICK, "props-tape", -13], [K.STICK, "impact-heavy-firm", -14], [K.PEEL + 0.05, "props-tape", -13], [K.PEEL + 0.6, "props-tape", -16], [K.OFF, "pop-large-in", -15], [K.OFF + 0.3, "foley-paper-slide", -18], [K.WORD, "tone-step-2", -17],
  // who decides, and the last laugh
  [Q.IN + 0.1, "whoosh-medium-medium", -18], ...row(Q.PLATES, 0.09, 5, "keyboard-space-firm", -17), ...tones(Q.STAIRS, 0.12, [1, 2, 3, 4], -17), ...row(Q.STAIRS, 0.12, 4, "impact-medium-firm", -18), [Q.Q, "impact-heavy-hard", -14], [Q.Q, "sting-bold-short", -18],
  [Z.IN + 0.1, "whoosh-medium-medium", -18], [Z.AND, "click-snap-firm", -16], [Z.SPIN, "move-spin", -14], [Z.SPIN + 0.1, "props-splash", -17], ding(Z.DING), [Z.DING + 0.1, "props-splash", -14], [Z.DING + 0.2, "transform-shrink", -16], ...toot(Z.FIT + 0.15, -13), ...toot(Z.FIT + 0.35, -14), [Z.FIT, "pop-medium-in", -17],
  [Z.WAVE + 0.1, "whoosh-slow-hard", -16], [Z.BOX, "impact-medium-firm", -16], ...row(Z.REV, 0.11, 9, "impact-light-firm", -21, 0.7), [Z.REV, "bass-rumble-short", -16], [Z.OFF, "whoosh-fast-hard", -10], [Z.OFF, "cinematic-slam-massive", -14, { len: 1.2 }], [Z.SIGN, "impact-heavy-firm", -14],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
].flatMap((x) => (Array.isArray(x[0]) ? x : [x])); // a chord may stand in the table as one entry
