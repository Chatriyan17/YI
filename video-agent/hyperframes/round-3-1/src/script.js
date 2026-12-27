// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: unplug it"; // for the file only, no section number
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
  ["a1", "gamma", "One sentence. | Abracadabra. | Eight slides!", { gap: 0.4 }],
  ["a2", "kb", "Magic!", { gap: 0.3 }],
  ["a3", "pc", "There's | no magic. | Unplug it.", { gap: 0.3, hold: { 2: 0.2 } }],
  ["a4", "gpt", "Unplug it, | and what's left? | Nothing?", { gap: 0.3 }],
  ["a5", "pc", "People wanted | slides before | you were born.", { gap: 0.25 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.25, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  // the pull and a full second of quiet sit in the pause after "out."
  ["b1", "me", "Let's find out. | Does anybody | still want a | presentation?", { gap: 0.75, hold: { 2: 2.65 } }],
  ["b2", "ppt", "Every Monday.", { gap: 0.35 }],
  ["b3", "me", "So the service | is still there. | What's your | work now?", { gap: 0.45 }],
  ["b4", "kb", "Learn the tool. | Find the data. | Find the images. | Arrange | everything.", { gap: 0.4, hold: { 2: 0.24, 5: 0.26, 8: 0.32 } }],
  ["b5", "me", "Four jobs. | Plug it | back in.", { gap: 0.75, hold: { 1: 0.2 } }],
  ["b6", "gamma", "Outline. | Cards. | Layouts. | Images. | Theme.", { gap: 1.0 }],
  ["c1", "me", "See the gap? | That's exactly | what the AI | does.", { gap: 0.8, hold: { 2: 0.15 } }],
  ["c2", "me", "That's reverse | engineering. | Not magic. | Work you | can name.", { gap: 0.6 }],
  ["win", "me", "Old AI | wins. | The need was | there first. | Four all.", { gap: 0.6, hold: { 2: 0.35 } }],
  // the joke: half a second of silence before "magic." and after it
  ["g2", "gamma", "I preferred | magic.", { gap: 0.85, hold: { 1: 0.42 } }],
  ["t1", "me", "Take the AI | out of any app, | and you see | what it | really does.", { gap: 1.0 }],
  ["next", "me", "Next round: | one switch. | AI off, | AI on.", { gap: 0.7, hold: { 3: 0.1, 5: 0.1 } }], // the last line is always called "next"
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
  hook: { TYPE: -0.5, SEND: J("a1", 2, 0.32), FAN: J("a1", 3, 0.02), KB: J("a2", 0, 0.04), PC: J("a3", 0, 0.05), PLUG: J("a3", 3, 0.06), GPT: J("a4", 0, 0.05), NO: J("a4", 5), BORN: J("a5", 0), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the big plug: three strains, the snap, a second of quiet; the curtain falls; four jobs land on you; the plug goes back in
  pull: { IN: J("b1", 0, -0.3), STRAIN: [J("b1", 0, 0.32), J("b1", 1, 0.42), J("b1", 2, 0.5)], SNAP: J("b1", 2, 0.95), DROP: J("b1", 3, 0.25), NEED: J("b1", 7), MON: J("b2", 0, 0.05), HOST: J("b3", 0, 0.1), ASK: J("b3", 6), JOBS: [J("b4", 2, 0.2), J("b4", 5, 0.2), J("b4", 8, 0.2), J("b4", 10, 0.3)], KB: J("b4", 0, -0.05), FOUR: J("b5", 0), PUSH: J("b5", 2), PLUG: J("b5", 5, 0.2), PARTS: [0, 1, 2, 3, 4].map((k) => J("b6", k, 0.06)), OUT: J("c1", 0, -0.42) },
  gap: { IN: J("c1", 0, -0.42), GAP: J("c1", 2, 0.05), AI: J("c1", 7, 0.05), SINK: J("c2", 0, -0.32), CARD: J("c2", 2, 0.06), NOT: J("c2", 3), WORK: J("c2", 5, 0.03), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), ALL: J("win", 8, 0.05), OUT: J("win", -1, 0.12) }, // STANDARD: FLIP lands just after "wins"
  over: { IN: J("win", -1, 0.12), SAY: J("g2", 0), MAGIC: J("g2", 2), STAR: J("g2", -1, 0.5), OUT: J("t1", 0, -0.35) },
  apps: { IN: J("t1", 0, -0.35), PULLS: [J("t1", 2, 0.1), J("t1", 6, 0.12), J("t1", 9, 0.12), J("t1", 12, 0.12)], OUT: J("next", 0, -0.35) },
  sw: { IN: J("next", 0, -0.35), LAND: J("next", 2, 0.15), OFF: J("next", 5, 0.06), ON: J("next", 7, 0) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, pull: P, gap: G, verdict: V, over: M, apps: A, sw: W, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "1 SENTENCE", "8 SLIDES", H.FAN - 0.05],
  [J("a2", 0, -0.05), "MAGIC ?", "UNPLUG IT", J("a3", 3, -0.05)],
  [J("a4", 0, -0.05), "WHAT'S LEFT", "NOTHING ?", J("a4", 5, -0.05)],
  [J("a5", 0, -0.05), "THE NEED", "OLDER THAN AI", J("a5", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "TAKE OUT", "THE AI", P.SNAP + 0.05],
  [J("b1", 3, -0.05), "WHAT'S LEFT", "THE NEED", P.NEED - 0.05],
  [J("b3", 6, -0.05), "WITHOUT AI", "1 JOB FOR YOU", P.JOBS[0], { steps: [[P.JOBS[1], "2 JOBS"], [P.JOBS[2], "3 JOBS"], [P.JOBS[3], "4 JOBS"]] }],
  [J("b5", 2, -0.05), "WITH AI", "DONE FOR YOU", P.PLUG + 0.1],
  [J("c1", 0, -0.05), "THE GAP", "THE AI'S WORK", G.AI - 0.05],
  [J("c2", 0, -0.05), "REVERSE", "ENGINEERING", J("c2", 2, -0.05)],
  [J("c2", 3, -0.05), "NOT MAGIC", "REAL WORK", J("c2", 5, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 2, -0.03), { steps: [[J("win", 8, -0.05), "FOUR ALL"]] }],
  [J("g2", 0, -0.05), "THE SHOW", "IS OVER", J("g2", 2, 0.35)],
  [J("t1", 0, -0.05), "UNPLUG", "ANY APP", J("t1", 5, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "ONE SWITCH", J("next", 2, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHAT'S LEFT ?", P.JOBS[3], J("a4", 3), { row: 0, open: 1, side: -1, becomes: [P.JOBS[3] + 0.2, "THE NEED + 4 JOBS"] }], ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI"] }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  // the magic show
  [0, "keyboard-typing-quick-short", -22, { len: 0.75 }], [H.SEND, "click-mouse-firm", -17], [H.SEND + 0.05, "shimmer-short-bright", -19], ...row(H.FAN, 0.055, 8, "foley-card-touch", -20, 0.4), [H.FAN + 0.45, "notification-success-flourish", -18],
  [H.KB - 0.2, "whoosh-fast-medium", -22], [H.KB, "impact-medium-firm", -17], ...row(H.KB + 0.15, 0.11, 6, "keyboard-space-firm", -18), [H.PC - 0.3, "foley-wood-slide", -20], [H.PC, "impact-heavy-firm", -17],
  [H.PLUG - 0.32, "whoosh-medium-hard", -18], ...hit(H.PLUG, -14), [H.PLUG + 0.05, "digital-power-up", -25], [H.GPT, "impact-heavy-firm", -16], [H.NO, "pop-large-in", -18], [H.BORN + 0.75, "impact-medium-firm", -18],
  // the pull: every strain a little higher, the snap, the cable's one whip, then nothing at all
  [P.IN + 0.1, "whoosh-medium-hard", -19], ...P.STRAIN.flatMap((t, i) => [[t, "mechanical-ratchet-heavy", -20 + 1.5 * i], [t, "transform-stretch", -23 + 1.5 * i]]), [P.SNAP - 0.28, "whoosh-fast-hard", -18, { stop: 1 }], ...hit(P.SNAP, -10, { duck: 2 }), [P.SNAP, "click-snap-firm", -11], [P.SNAP + 0.08, "whoosh-medium-hard", -17], [P.SNAP + 0.5, "impact-heavy-hard", -14], [P.SNAP + 0.32, "digital-power-down", -19],
  // the curtain falls, and the need is still there
  [P.DROP - 0.12, "foley-fabric-slide", -17], [P.DROP + 0.42, "foley-fabric-touch", -15], [P.DROP + 0.42, "impact-heavy-soft", -19], [P.NEED, "tone-ding-mid", -18], [P.MON, "impact-heavy-firm", -15], ...row(P.MON + 0.3, 0.14, 3, "props-page-turn", -21), [P.HOST, "impact-medium-firm", -17], [P.HOST + 0.05, "money-coin-spin", -24], [J("b3", 3), "tone-ding-mid", -20], [P.ASK, "swish-hard", -20],
  // four jobs, each heavier than the last
  [P.KB, "impact-medium-firm", -20], ...P.JOBS.flatMap((t, i) => [[t - 0.2, "whoosh-fast-hard", -21], [t, "impact-heavy-hard", -16 + 1.5 * i], [t, "foley-wood-touch", -17 + i], ...(i > 1 ? [[t, "cinematic-drum-big", -21 + 3 * (i - 1), { len: 0.9 }]] : [])]), [P.PUSH, "foley-wood-slide", -19],
  [P.PLUG - 0.12, "whoosh-fast-hard", -17], ...hit(P.PLUG, -13), [P.PLUG, "mechanical-latch-heavy", -13], [P.PLUG + 0.15, "digital-power-up", -18], ...row(P.PLUG + 0.12, 0.09, 4, "whoosh-fast-soft", -22), ...P.PARTS.flatMap((t, i) => [[t - 0.14, "swish-medium", -23], [t, "pop-medium-in", -18], [t, "tone-step-" + (i + 1), -18]]), [P.PARTS[4] + 0.2, "shimmer-short-soft", -21],
  // the gap
  [G.IN + 0.12, "whoosh-medium-hard", -19], ...row(G.IN + 0.4, 0.07, 4, "impact-medium-firm", -20), [G.GAP, "props-tape", -17], [G.GAP + 0.5, "mechanical-latch-light", -17], [G.AI - 0.1, "transform-grow", -18], [G.AI + 0.3, "impact-heavy-firm", -15], [G.AI + 0.32, "notification-success-warm", -18],
  [G.CARD - 0.2, "whoosh-fast-hard", -19], ...hit(G.CARD, -14), [G.NOT, "appear-poof", -19], ...row(G.WORK, 0.09, 5, "pop-medium-in", -18, 0.5),
  // the joke and what follows
  [V.ALL, "impact-heavy-firm", -15], [V.ALL + 0.12, "impact-heavy-firm", -15], [M.IN + 0.15, "whoosh-medium-soft", -21], [M.STAR, "tone-ding-high", -18], [M.STAR + 0.24, "impact-light-firm", -22],
  [A.IN + 0.12, "whoosh-medium-hard", -19], ...A.PULLS.flatMap((t, i) => [[t, "click-snap-firm", -14], [t, "impact-medium-hard", -18], [t + 0.12, "props-box-open", -21], [t + 0.2, "tone-step-" + (i + 1), -19]]),
  [W.IN + 0.12, "whoosh-medium-hard", -19], ...hit(W.LAND, -12), [W.OFF, "mechanical-switch-heavy", -13], [W.OFF, "impact-heavy-hard", -16], [W.ON, "transform-stretch", -19],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
