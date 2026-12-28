// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: round buttons"; // for the file only, no section number
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref", YOU = "you"; // YOU: your own things, on brick
export const WHO = {
  gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], gamma: ["Gamma", NEW], gemini: ["Gemini", NEW], robot: ["Robot", NEW], me: ["Chatriyan", REF], brain: ["Brain", YOU],
  ppt: ["PowerPoint", OLD], maps: ["Google Maps", OLD], swiggy: ["Swiggy", OLD], yt: ["YouTube", OLD], wa: ["WhatsApp", OLD], kb: ["Keyboard", OLD], pc: ["Old Computer", OLD], theme: ["Theme Picker", OLD],
};
/** how much faster each voice plays than it was recorded (only when there are recordings) */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, wa: 1, kb: 1.04, pc: 1, gamma: 1, gemini: 1, ppt: 1, maps: 1, swiggy: 1, yt: 1, theme: 1, robot: 1, brain: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three short words each).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  an extra pause after this word
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["a1", "gpt", "Here's your | new button!", { gap: 0.4 }],
  ["a2", "kb", "It's square. | They said | round!", { gap: 0.3 }],
  ["a3", "gpt", "When?", { gap: 0.65 }],
  ["a4", "kb", "In the | first message!", { gap: 0.4 }],
  ["a5", "gpt", "What | first message?", { gap: 0.75 }],
  ["a6", "pc", "Who | deleted it?", { gap: 0.5 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.45, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Everything | the AI sees | is on one | whiteboard: | the context | window.", { gap: 0.75, hold: { 7: 0.15 } }],
  ["b2", "me", "Your messages. | Your files. | Its answers. | Even hidden | instructions | from the app.", { gap: 0.6, hold: { 1: 0.12, 3: 0.12, 5: 0.12 } }],
  ["b3", "kb", "And now | it's full.", { gap: 0.4 }],
  ["b4", "me", "So the oldest | has to go.", { gap: 0.4 }],
  ["b5", "kb", "Goodbye, | round buttons.", { gap: 0.6 }],
  ["c1", "pc", "I keep | everything | until you | delete it.", { gap: 1.0 }],
  ["win", "me", "The first rule: | here it's | still there, | here | it's gone. | Old AI | wins.", { gap: 0.4, hold: { 6: 0.2, 9: 0.45 } }],
  ["e1", "gpt", "I didn't | ignore | your rule. | I couldn't | see it.", { gap: 1.45, hold: { 4: 0.15 } }],
  ["l", "me", "So show people | what the AI | can see. | Warn them | when it's | nearly full. | Offer a | fresh start, | with a short | summary.", { gap: 0.6, hold: { 7: 0.45, 13: 0.5 } }],
  ["f1", "kb", "First line: | round buttons!", { gap: 0.4 }],
  ["g1", "gpt", "Here's your | new button.", { gap: 0.45 }],
  ["next", "me", "Next round: | does AI learn | while you | talk to it?", { gap: 1.75 }], // the last line is always called "next"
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
  hook: { LAND: 0.2, KB: J("a2", 0, 0), CORNER: [J("a2", 1, 0.12), J("a2", 4, 0.12)], CLICK: J("a3", 0, -0.32), PULL: J("a4", 0, -0.1), TORN: J("a5", 0, -0.35), PC: J("a6", 0, 0.02), LENS: J("a6", 1, 0.05), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the whiteboard: it fills up (STICK = when each line hits it), one line too many comes from below, and the first one falls
  board: { IN: J("b1", 0, -0.3), UP: J("b1", 0, 0.28), RULE: J("b1", 7, 0.12), CARD: J("b1", 9, -0.02), STICK: [J("b2", 1, 0.12), J("b2", 3, 0.12), J("b2", 5, 0.12), J("b2", 9, 0.16)], OPEN: J("b2", 6, 0), KB: J("b3", 0, 0), FULL: J("b3", 3, 0.05), PRESS: J("b4", 2, -0.05), PUSH: J("b4", 5, 0.12), FALL: J("b5", 0, 0.1), THUD: J("b5", 0, 1.3) },
  // the drawer next to it: it opens, you run along it to the very first note; then one look at each
  files: { IN: J("c1", 0, -0.45), PULL: J("c1", 0, 0.02), NOTE: J("c1", 4, 0.15), HERE: J("win", 5, 0.05), GONE: J("win", 9, 0.05), OUT: J("win", 10, -0.35) },
  verdict: { IN: J("win", 10, -0.35), WIN: J("win", 10, 0.1), FLIP: J("win", 12, 0.45), OUT: J("e1", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  blind: { IN: J("e1", 0, -0.35), JUMP: [J("e1", 2, 0), J("e1", 6, 0), J("e1", 8, 0.1)] },
  fix: { TURN: J("l", 0, -0.45), WINDOW: J("l", 1, 0.12), STICK: J("l", 1, 1.62), LAMP: J("l", 8, 0.05), GLOW: [J("l", 10, 0), J("l", 13, 0.35)], ROLL: J("l", 14, -0.2), STAND: J("l", 16, 0.1), NOTE: J("l", 21, 0.08), KB: J("f1", 0, 0), TYPE: [J("f1", 2, 0), J("f1", 3, 0.4)], DROP: J("g1", 3, 0.12), AWAY: J("g1", -1, 0.5) },
  school: { GO: J("g1", -1, 1.2), BELL: J("next", 0, 0.05), SIT: J("next", 3, 0.1) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, board: B, files: D, verdict: V, blind: G, fix: F, school: Q, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "YOU SAID", "ROUND", -1],
  [J("a2", 0, -0.05), "YOU GOT", "SQUARE", J("a2", 1, -0.05)],
  [J("a3", 0, -0.05), "YOU SAID", "WHEN ?", J("a3", 0, 0.05)],
  [J("a4", 0, -0.05), "1ST MESSAGE", "SCROLL UP", J("a4", 2, -0.05), { steps: [[J("a5", 0, -0.05), "WHERE IS IT ?"]] }],
  [J("a6", 0, -0.05), "WHO", "DELETED IT ?", J("a6", 1, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "1 WHITEBOARD", "ALL IT SEES", J("b1", 3, -0.05), { steps: [[B.CARD - 0.03, "CONTEXT WINDOW"]] }],
  [J("b2", 0, -0.05), "IT HOLDS", "YOUR MESSAGES", J("b2", 1, -0.05), { steps: [[J("b2", 3, -0.05), "YOUR FILES"], [J("b2", 5, -0.05), "ITS ANSWERS"], [J("b2", 7, -0.05), "HIDDEN NOTES"]] }],
  [J("b3", 0, -0.05), "WHITEBOARD", "FULL", J("b3", 3, -0.05)],
  [J("b4", 0, -0.05), "THE OLDEST", "HAS TO GO", J("b4", 3, -0.05)],
  [J("b5", 0, -0.05), "GOODBYE", "ROUND BUTTONS", J("b5", 1, -0.05)],
  [J("c1", 0, -0.05), "OLD AI", "KEEPS IT ALL", J("c1", 2, -0.05)],
  [J("win", 0, -0.05), "FIRST RULE", "STILL THERE", J("win", 5, -0.05), { steps: [[J("win", 9, -0.05), "GONE"]] }],
  [J("win", 10, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 12, -0.03)],
  [J("e1", 0, -0.05), "NOT IGNORED", "OUT OF SIGHT", J("e1", 5, -0.05)],
  [J("l", 0, -0.05), "1 SHOW", "WHAT IT SEES", J("l", 3, -0.05)],
  [J("l", 8, -0.05), "2 WARN", "NEARLY FULL", J("l", 12, -0.05)],
  [J("l", 14, -0.05), "3 OFFER", "A FRESH START", J("l", 16, -0.05), { steps: [[J("l", 20, -0.05), "+ A SUMMARY"]] }],
  [J("f1", 0, -0.05), "FIRST LINE", "ROUND BUTTONS", J("f1", 2, -0.05)],
  [J("g1", 0, -0.05), "NEW BUTTON", "ROUND", F.DROP - 0.05, { steps: [[F.AWAY + 0.1, "TOO ROUND"]] }],
  [J("next", 0, -0.05), "NEXT ROUND", "DOES IT LEARN ?", J("next", 2, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHY SQUARE ?", B.THUD, J("a2", 1), { row: 0, open: 1, side: -1, becomes: [B.THUD + 0.1, "RULE FELL OFF"] }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI"] }],
  ["3 FIXES", F.NOTE, F.NOTE, { row: 0, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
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
  // the hook: the button lands, Keyboard on its corners, the chat comes down, torn off
  ...hit(H.LAND, -13), [H.LAND + 0.03, "cinematic-metal-big", -22, { len: 1 }], [H.KB, "impact-medium-firm", -18], ...H.CORNER.map((t, i) => [t, "impact-light-hard", -17 + i]), ...H.CORNER.map((t, i) => [t, "tone-step-" + (5 - 2 * i), -22]),
  [H.CLICK, "mechanical-ratchet-light", -17], [H.PULL + 0.05, "whoosh-medium-hard", -20], [H.PULL + 0.35, "foley-paper-slide", -17], [H.PULL + 0.75, "foley-paper-slide", -18], [H.PULL + 1.15, "foley-paper-slide", -18], [H.TORN, "props-tape", -17], [H.TORN + 0.02, "impact-medium-soft", -20],
  [H.PC, "impact-heavy-firm", -16], [H.LENS, "foley-glass-touch", -18],
  // the board: up, every line hits it, the curtain, the push, the fall
  [B.UP - 0.35, "whoosh-slow-hard", -21], [B.UP, "impact-heavy-firm", -16], [B.RULE, "impact-medium-hard", -15], [B.RULE + 0.02, "tone-step-5", -21], [B.CARD, "foley-card-slide", -18], [B.CARD + 0.02, "sting-minimal-short", -20],
  ...B.STICK.flatMap((t, i) => [[t - 0.16, "whoosh-fast-medium", -24], [t, i === 3 ? "impact-medium-soft" : "impact-medium-firm", -16], [t + 0.01, "tone-step-" + (4 - i), -22]]), [B.OPEN, "foley-fabric-slide", -18],
  [B.KB, "impact-medium-firm", -18], [B.FULL, "notification-failure-knock", -18], [B.PRESS, "mechanical-slider-heavy", -17], [B.PUSH - 0.05, "mechanical-ratchet-heavy", -18], [B.PUSH + 0.12, "impact-heavy-firm", -16],
  [B.FALL + 0.1, "foley-wood-slide", -17], [B.FALL + 0.3, "faller-1s-soft", -21], ...[0.45, 0.63, 0.81, 0.98].map((x, i) => [B.FALL + x, "click-snap-firm", -22 + i]), [B.THUD, "impact-heavy-soft", -14], [B.THUD + 0.01, "impact-medium-soft", -17], [B.THUD + 0.02, "impact-deep-firm", -18],
  // the drawer
  [D.PULL, "mechanical-slider-heavy", -15], ...row(D.PULL + 0.4, 0.13, 6, "foley-card-touch", -20), [D.NOTE, "pop-large-in", -17], [D.NOTE + 0.05, "appear-poof", -19], [D.HERE, "notification-success-ding-ding", -19], [D.GONE - 0.35, "whoosh-medium-hard", -21], [D.GONE, "notification-failure-pluck", -17],
  // behind the board
  ...G.JUMP.map((t) => [t + 0.42, "impact-light-firm", -20]), ...G.JUMP.map((t) => [t, "swish-soft", -24]), [F.TURN + 0.05, "whoosh-slow-medium", -21],
  // the window, the lamp, the new board, the note
  [F.WINDOW, "impact-medium-hard", -16], [F.STICK, "impact-medium-firm", -17], [F.STICK + 0.45, "impact-light-firm", -21], ...row(F.WINDOW + 0.12, 0.17, 5, "pop-small-in", -23), [F.LAMP, "impact-light-hard", -18], [F.GLOW[0], "digital-power-up", -20], [F.GLOW[1] - 0.05, "tone-ding-mid", -20],
  [F.ROLL, "whoosh-slow-hard", -19], [F.STAND, "impact-heavy-firm", -16], [F.NOTE, "impact-medium-firm", -16], [F.NOTE + 0.02, "sting-warm-short", -19], [F.KB, "impact-medium-firm", -18], [F.TYPE[0], "keyboard-typing-quick-short", -17, { len: 0.95 }], [F.TYPE[1], "keyboard-return-firm", -17],
  [F.DROP - 0.72, "foley-wood-slide", -18], [F.DROP - 0.02, "impact-medium-firm", -17], [F.DROP + 0.1, "sting-bright-short", -19], [F.AWAY - 0.12, "foley-wood-touch", -20], [F.AWAY, "foley-wood-slide", -17], [F.AWAY + 0.45, "whoosh-medium-medium", -19],
  // the bell
  [Q.BELL + 0.08, "whoosh-medium-medium", -21], [Q.BELL + 0.3, "time-alarm", -21, { len: 1.1 }], [Q.SIT, "impact-light-firm", -20],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
