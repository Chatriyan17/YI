// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: don't clap"; // for the file only, no section number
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
  ["a1", "kb", "Why are there | so many | rabbits?!", { gap: 0.35 }],
  ["a2", "robot", "Magic!", { gap: 0.3 }],
  // the gag, slowly, once: it claps, a rabbit comes out, it's proud (CUE.hook.CLAP follows the line)
  ["a3", "kb", "Make it stop!", { gap: 1.25 }],
  ["a4", "robot", "I can't!", { gap: 0.3 }],
  ["a5", "pc", "What did you | tell that hat?", { gap: 1.0 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 1.2, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "Box three: | three superpowers | that do | the work.", { gap: 0.75 }],
  ["g1", "gpt", "One: | an empty hat, | one sentence, | a rabbit.", { gap: 0.45, hold: { 0: 0.1, 3: 0.3, 5: 0.6 } }],
  ["b2", "me", "Something new. | That's generation.", { gap: 0.6 }],
  ["s1", "gamma", "Two: | your notes | go in, | slides | come out.", { gap: 0.6, hold: { 0: 0.1, 4: 0.2 } }],
  ["b3", "me", "The same thing | in a new form: | transformation.", { gap: 0.55, hold: { 6: 0.1 } }],
  ["b4", "me", "And three? | What was | your rule?", { gap: 0.95, hold: { 1: 0.35 } }],
  ["r3", "robot", "Every time | somebody claps: | one more | rabbit.", { gap: 0.5, hold: { 3: 0.35 } }],
  ["b5", "me", "A trigger, | an action, | again | and again: | automation.", { gap: 1.45, hold: { 1: 0.4, 3: 0.2, 6: 0.15 } }],
  ["p2", "pc", "Rules? | I've done that | since | the seventies.", { gap: 0.6, hold: { 0: 0.1 } }],
  ["win", "me", "True. | Two to one, | New AI | wins.", { gap: 0.9, hold: { 0: 0.15, 3: 0.1 } }],
  // everybody claps. Then everybody notices what that means
  ["k3", "kb", "Don't clap!", { gap: 1.95 }],
  // a second of silence, then the volcano
  ["les", "me", "So before | you start one, | ask: | what sets it off, | and how | do I stop it?", { gap: 2.75, hold: { 5: 0.1, 9: 0.15 } }],
  ["p3", "pc", "With | a switch.", { gap: 0.75 }],
  // clack, silence, one rabbit is still in the air
  ["r4", "robot", "Bravo!", { gap: 2.75 }],
  ["next", "me", "Next round: | twelve keys, | and eleven | are silent.", { gap: 1.05, hold: { 1: 0.15, 3: 0.25 } }], // the last line is always called "next"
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
  // the party. BUNCH = rabbits come out in bunches; CLAP = the robot claps, POP = a little later each clap has its rabbit
  hook: { BUNCH: [0.12, J("a1", 3)], BOW: J("a2", 0), CLAP: [J("a2", -1, 0.3), J("a4", -1, 0.12), J("a4", -1, 0.44)], LAG: 0.13, JOY: J("a2", -1, 0.62), UP: J("a5", 0, -0.35), LEAN: J("a5", 1), EYES: J("a5", -1, -0.1), BURST: J("stop", 0, -0.46), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the revolving stage with its three stands
  show: { IN: J("b1", 0, -0.3), LID: J("b1", 2, -0.05), FLY: [0, 1, 2].map((i) => J("b1", 2, 0.1 + 0.16 * i)), OUT: J("win", 0, -0.35) },
  one: { IN: J("g1", 0, -0.35), TIP: J("g1", 1, -0.05), BACK: J("g1", 3, 0.4), ASK: J("g1", 4, -0.05), SEND: J("g1", 5, 0.5), POP: J("g1", 7, 0.05), CARD: J("b2", 3, 0) },
  two: { TURN: J("s1", 0, -0.42), IN: J("s1", 0, 0), NOTES: J("s1", 1, 0), THROUGH: J("s1", 4, 0), SLIDES: J("s1", 5, 0), BUNNY: J("b3", 0, 0.35), BALLOON: J("b3", 3, 0.1), CARD: J("b3", 7, 0) },
  three: { TURN: J("b4", 0, -0.42), DIG: J("b4", 1, 0.1), SIGN: J("b4", 5, 0), CLAP: [J("r3", 3, 0.32), J("r3", -1, 0.18), J("r3", -1, 0.6)], LAG: 0.13 },
  machine: { TURN: J("b5", 0, -0.55), TRIGGER: J("b5", 1, 0.02), ACTION: J("b5", 3, 0.02), CLAP: [J("b5", 1, 0.1), J("b5", 4, 0.05), J("b5", 6, 0.05), J("b5", -1, 0.12)], LAG: [J("b5", 3, 0.06) - J("b5", 1, 0.1), 0.24, 0.24, 0.24], CARD: J("b5", 7, 0) },
  rules: { IN: J("p2", 0, -0.3), PULL: J("p2", 1, -0.1), NIBBLE: J("p2", 4, 0) },
  verdict: { IN: J("win", 0, -0.35), TWO: J("win", 1, 0.05), ONE: J("win", 3, 0.05), WIN: J("win", 4, -0.1), FLIP: J("win", 6, 0.45), CLAP: J("win", 6, 0.8), HUSH: J("k3", 0, 0.05), RUMBLE: J("k3", -1, 0.35), BOOM: J("k3", -1, 1.05), OUT: J("p3", 0, -0.4) }, // FLIP lands just after "wins"
  signs: { UP: [J("les", 6, 0), J("les", 10, 0)] },
  sw: { IN: J("p3", 0, -0.4), ON: J("p3", 1, 0), PUSH: J("p3", -1, 0.3), THINK: J("p3", -1, 0.45), DROP: J("p3", -1, 1.45), LOOK: J("p3", -1, 1.6), BACK: J("r4", 0, -0.22), CLAP: J("r4", 0, 0.32), LAG: 0.13, OUT: J("next", 0, -0.1) },
  // the piano: which key it lands on, and when
  piano: { IN: J("next", 0, -0.1), LAND: [J("next", 1, 0.32), J("next", 3, 0.34), J("next", 5, 0.12)], WIDE: J("next", 5, 0.3), OUT: CTA0 },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, show: S, one: A1, two: A2, three: A3, machine: M, rules: R, verdict: V, signs: G, sw: W, piano: P, button: N } = CUE;
/** the light: evening at the party, day from the host's titles on. DIM: the lamps stay on, only the space gets darker, so white stays white */
export const NIGHT = "#A08AAA", DIM = [0.12, 0.1, 0.34];
export function dusk(T) { const p = Math.min(1, Math.max(0, (T - I.SLAM - 0.2) / 0.3)); return 1 - p; }
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "SO MANY", "RABBITS ?!", J("a1", 5, -0.05)],
  [J("a2", 0, -0.05), "THAT'S", "MAGIC !", J("a2", 0, 0.05)],
  [H.CLAP[0] - 0.05, "1 CLAP", "1 RABBIT", H.CLAP[0] + H.LAG + 0.05],
  [J("a3", 0, -0.05), "MAKE IT", "STOP !", J("a3", 2, -0.05)],
  [J("a4", 0, -0.05), "IT CAN'T", "STOP CLAPPING", J("a4", 1, -0.05)],
  [J("a5", 0, -0.05), "WHAT DID", "YOU TELL IT ?", J("a5", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "3 POWERS", "DO THE WORK", J("b1", 5, -0.05)],
  [J("g1", 0, -0.05), "EMPTY HAT", "1 SENTENCE", J("g1", 4, -0.05), { steps: [[A1.POP, "1 RABBIT"]] }],
  [J("b2", 0, -0.05), "IT'S NEW", "GENERATION", J("b2", 3, -0.05)],
  [J("s1", 0, -0.05), "NOTES IN", "SLIDES OUT", J("s1", 5, -0.05)],
  [J("b3", 0, -0.05), "NEW FORM", "TRANSFORMATION", J("b3", 7, -0.05)],
  [J("b4", 0, -0.05), "TRICK 3", "WHAT RULE ?", J("b4", 4, -0.05)],
  [J("r3", 0, -0.05), "EVERY CLAP", "1 RABBIT", J("r3", 4, -0.05)],
  [J("b5", 0, -0.05), "TRIGGER", "ACTION", J("b5", 3, -0.05), { steps: [[J("b5", 4, -0.05), "AGAIN + AGAIN"], [J("b5", 7, -0.05), "AUTOMATION"]] }],
  [J("p2", 0, -0.05), "OLD AI", "SINCE THE 70S", J("p2", 4, -0.05)],
  [J("win", 0, -0.05), "2 TO 1", "NEW AI WINS", J("win", 6, -0.03)],
  [J("k3", 0, -0.05), "DON'T", "CLAP !", J("k3", 1, -0.05)],
  [V.BOOM - 0.05, "TOO LATE", "ALL CLAPPED", V.BOOM + 0.4],
  [J("les", 0, -0.05), "BEFORE YOU", "START ONE", J("les", 3, -0.05)],
  [G.UP[0] - 0.05, "WHAT SETS", "IT OFF ?", J("les", 8, -0.05)],
  [G.UP[1] - 0.05, "HOW DO I", "STOP IT ?", J("les", 14, -0.05)],
  [J("p3", 0, -0.05), "WITH A", "SWITCH", J("p3", 2, -0.05)],
  [W.BACK - 0.05, "BRAVO !", "1 RABBIT", W.CLAP + W.LAG + 0.05],
  [J("next", 0, -0.05), "NEXT ROUND", "12 KEYS", J("next", 2, -0.05), { steps: [[J("next", 5, -0.05), "11 SILENT"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHAT RULE ?", A3.SIGN, J("a5", 3), { row: 0, open: 1, side: -1, becomes: [A3.SIGN + 0.1, "CLAP = RABBIT"] }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI"] }],
  ["A SWITCH", W.PUSH, W.PUSH, { row: 0, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
];

/** STANDARD: the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
// helpers: a row of the same sound, a rising scale, a big hit
export const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
export const hit = (t, v = -13, o) => [[t, "impact-heavy-hard", v, o], [t, "cinematic-drum-big", v - 3, { len: 1.1, ...o }]];
/** STANDARD sounds: the doors, the host's titles, the verdict, the button */
const DOOR_SOUNDS = [[H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }], [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "pop-large-in", -17], [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18]];
const TITLE_SOUNDS = [[C.IN + 0.45, "money-coin-spin", -23], [C.DESIGN, "impact-medium-hard", -17], [C.FORAI, "impact-medium-hard", -16], [C.UX, "impact-heavy-hard", -13], ...row(C.UX + 0.04, 0.05, 6, "impact-light-firm", -24), [C.UX + 0.1, "sting-bright-short", -17], [C.GO + 0.15, "whoosh-medium-hard", -19]];
const VERDICT_SOUNDS = [[V.IN + 0.15, "whoosh-medium-hard", -19], [V.WIN + 0.06, "impact-medium-firm", -18], [V.FLIP - 0.28, "whoosh-fast-hard", -19], ...hit(V.FLIP, -13, { duck: 2 }), [V.FLIP, "foley-card-touch", -16], [V.FLIP + 0.03, "celebration-popper", -16], [V.FLIP + 0.32, "notification-success-fanfare", -14], [V.FLIP + 0.4, "celebration-confetti", -25]];
const BUTTON_SOUNDS = [[N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23]];
const pops = (t, gap, n, loud) => Array.from({ length: n }, (_, i) => [t + gap * i, ["pop-medium-in", "pop-small-in", "pop-medium-bubble"][i % 3], loud]), CARD = (t) => [[t - 0.3, "swish-medium", -20], [t, "foley-card-touch", -14], [t + 0.02, "notification-success-pluck", -17]], TRICK = (t, lag) => [[t, "click-clap-firm", -12], [t + lag, "pop-large-in", -14], [t + lag + 0.9, "impact-light-firm", -21]];
/** Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. One sound per thing that moves. */
export const SFX = [
  // the party: bunches out of the hat, "Magic!", and three times the same thing: clap, pop
  [0.02, "whoosh-medium-hard", -19], ...H.BUNCH.flatMap((t, i) => [[t, "bass-rumble-short", -22], ...pops(t + 0.06, 0.09, 6, -20), ...row(t + 0.85, 0.11, 5, "impact-light-soft", -23)]), [H.BOW, "sting-bright-short", -16], [H.BOW + 0.42, "swish-soft", -22],
  ...H.CLAP.flatMap((t, i) => [[t, "click-clap-firm", -11], [t + H.LAG, "pop-large-in", -14], [t + H.LAG + 0.02, "tone-step-" + (2 * i + 1), -19], [t + H.LAG + 0.95, "impact-light-firm", -19]]), [H.JOY, "notification-success-sparkle", -19],
  [H.UP, "whoosh-slow-medium", -21], [H.LEAN, "foley-plastic-slide", -22], [H.EYES, "pop-small-bubble", -17], [H.EYES + 0.34, "click-hover-soft", -20], [H.BURST - 0.25, "bass-rumble-short", -18], [H.BURST, "appear-burst", -15], ...pops(H.BURST, 0.05, 7, -18),
  // the box opens, three cards, three stands
  [S.LID, "props-box-open", -16], ...S.FLY.flatMap((t, i) => [[t, "foley-card-slide", -18], [t + 0.42, "tone-step-" + (2 * i + 1), -20]]), [S.FLY[2] + 0.38, "pop-medium-in", -19],
  // one: an empty hat, a sentence, a rabbit
  [A1.IN, "whoosh-medium-medium", -20], [A1.TIP, "foley-fabric-slide", -18], [A1.TIP + 0.32, "impact-light-soft", -20], [A1.BACK + 0.3, "impact-medium-soft", -18], [A1.ASK, "keyboard-typing-quick-medium", -20, { len: Math.max(0.3, A1.SEND - A1.ASK - 0.1) }], [A1.SEND, "click-mouse-firm", -14], [A1.SEND + 0.14, "swipe-fast-firm", -18], [A1.SEND + 0.42, "transform-grow", -21], [A1.POP, "pop-large-in", -12], [A1.POP + 0.02, "sting-playful-short", -16], [A1.POP + 0.85, "impact-light-firm", -20], ...CARD(A1.CARD),
  // two: notes in, slides out, and one that wanted to know
  [A2.TURN, "mechanical-slider-heavy", -18], [A2.TURN + 0.58, "mechanical-latch-heavy", -20], ...row(A2.NOTES + 0.5, (A2.THROUGH + 0.05 - A2.NOTES) / 5, 6, "foley-paper-slide", -20, 0.5), ...Array.from({ length: 8 }, (_, i) => [A2.SLIDES + 0.085 * i, "foley-card-touch", -18 + 0.3 * i]), ...tones(A2.SLIDES + 0.05, 0.14, [1, 2, 3, 4, 5], -21), [A2.BUNNY, "swish-medium", -20], [A2.BUNNY + 0.38, "transform-inflate", -15], [A2.BALLOON + 0.2, "foley-plastic-touch", -19], ...CARD(A2.CARD),
  // three: they fly off the sign, one by one; the rule; the machine behind it
  [A3.TURN, "mechanical-slider-heavy", -18], [A3.TURN + 0.58, "mechanical-latch-heavy", -20], ...Array.from({ length: 8 }, (_, i) => [A3.DIG + 0.05 + ((A3.SIGN - A3.DIG - 0.3) / 7) * i, i % 2 ? "swish-soft" : "pop-small-in", -20]), [A3.SIGN, "sting-minimal-short", -16],
  ...A3.CLAP.flatMap((t) => TRICK(t, A3.LAG)), [M.TURN, "mechanical-slider-heavy", -19], [M.TURN + 0.58, "mechanical-latch-heavy", -17], ...M.CLAP.flatMap((t, i) => [...TRICK(t, M.LAG[i]), [t + 0.1, "mechanical-ratchet-light", -21, { len: 0.3 }], [t + M.LAG[i], "move-spring", -17]]), ...CARD(M.CARD),
  // Old Computer's rules
  [R.IN, "whoosh-medium-hard", -20], [R.IN + 0.45, "impact-heavy-firm", -16], [R.PULL, "digital-process-subtle", -21, { len: 1.4 }], [R.PULL + 0.05, "foley-paper-slide", -18], [R.PULL + 0.8, "foley-paper-slide", -19], ...row(R.NIBBLE + 0.05, 0.196, 6, "foley-paper-touch", -21),
  // two to one, and everybody claps
  [V.TWO, "foley-card-touch", -14], [V.TWO + 0.02, "tone-step-3", -18], [V.TWO + 0.14, "foley-card-touch", -14], [V.TWO + 0.16, "tone-step-5", -18], [V.ONE, "impact-medium-firm", -16], [V.ONE + 0.02, "tone-step-1", -18],
  ...[0, 0.32, 0.64, 0.96, 1.24].filter((d) => V.CLAP + d < V.HUSH - 0.05).map((d) => [V.CLAP + d, "click-clap-firm", -13]), [V.CLAP, "celebration-applause-small", -15, { len: V.HUSH - V.CLAP - 0.05 }],
  // nothing. Then the hat
  [V.RUMBLE, "bass-rumble-medium", -15], [V.RUMBLE + 0.05, "mechanical-ratchet-heavy", -24], [V.BOOM - 0.02, "riser-1s-strong", -18, { stop: 1 }], ...hit(V.BOOM, -11, { duck: 2 }), [V.BOOM, "cinematic-thunder-big", -16, { len: 1.8 }], [V.BOOM + 0.02, "appear-burst", -13],
  ...Array.from({ length: 4 }, (_, i) => [[V.BOOM + 0.42 * i, "pop-large-in", -15 - 0.4 * i], ...pops(V.BOOM + 0.42 * i + 0.07, 0.08, 3, -20 - 0.3 * i), [V.BOOM + 0.42 * i + 1.0, "impact-light-soft", -21]]).flat(),
  ...pops(V.BOOM + 1.95, 0.095, 21, -20.5), ...Array.from({ length: 6 }, (_, i) => [V.BOOM + 4.1 + 0.42 * i, "pop-small-in", -24]), ...G.UP.flatMap((t, i) => [[t - 0.1, "whoosh-fast-medium", -20], [t + 0.24, "impact-medium-firm", -17], [t + 0.26, "tone-step-" + (i ? 5 : 3), -19]]),
  // the switch: clack, silence, one rabbit. And on again
  [W.IN, "whoosh-medium-hard", -19], [W.ON - 0.1, "impact-heavy-hard", -13], [W.ON - 0.1, "mechanical-latch-heavy", -14], [W.ON + 0.06, "mechanical-ratchet-heavy", -16, { len: W.PUSH - W.ON - 0.3 }], [W.PUSH, "mechanical-switch-heavy", -9], [W.PUSH, "impact-heavy-hard", -13], [W.PUSH + 0.02, "digital-power-down", -19],
  [W.THINK + 0.35, "click-hover-medium", -21], [W.DROP, "faller-1s-soft", -21, { len: 0.35 }], [W.DROP + 0.36, "pop-medium-out", -16], [W.LOOK, "mechanical-ratchet-light", -23, { len: 0.18 }], [W.LOOK + 0.42, "mechanical-ratchet-light", -23, { len: 0.22 }], [W.BACK, "mechanical-switch-heavy", -10], [W.BACK + 0.02, "digital-power-up", -20], [W.CLAP, "click-clap-firm", -10], [W.CLAP + W.LAG, "pop-large-in", -12], [W.CLAP + W.LAG + 0.72, "impact-light-firm", -19],
  // the piano: one key sounds, the others don't
  [P.LAND[0] - 0.66, "whoosh-medium-medium", -19], [P.LAND[0], "note-g4", -11], [P.LAND[0], "foley-wood-touch", -20], ...P.LAND.slice(1).flatMap((t) => [[t - 0.38, "swish-soft", -22], [t, "foley-wood-touch", -16]]), [P.WIDE, "whoosh-slow-soft", -22],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
