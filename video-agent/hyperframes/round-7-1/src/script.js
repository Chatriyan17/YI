// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: who lives in your phone"; // for the file only, no section number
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
  ["a1", "kb", "What can AI do? | Easy. | It chats.", { gap: 0.35 }],
  ["a2", "photos", "Psst. | Every picture | of Grandma. | Found them.", { gap: 0.45 }],
  ["a3", "kb", "Who's there?!", { gap: 0.3 }],
  ["a4", "photos", "Your photo app. | Sorting faces | since 2015.", { gap: 0.5 }],
  ["a5", "kb", "Who else lives | in this phone?", { gap: 0.35 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.6, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["q1", "me", "In every app, | ask one question: | what can the AI | do here?", { gap: 0.8 }],
  ["f1", "photos", "Find a face. | Take a stranger | out of your | beach photo.", { gap: 0.45, hold: { 2: 0.45 } }],
  ["k1", "kb", "Two for | the old team!", { gap: 0.85 }],
  ["g1", "gemini", "Read your | handwriting. | Make you | a picture.", { gap: 0.8, hold: { 2: 0.5 } }],
  ["c1", "claude", "Click through | a website | for you.", { gap: 1.0 }],
  ["win", "me", "Three against two. | New AI | wins.", { gap: 1.45, hold: { 2: 0.45 } }],
  ["b1", "me", "And the biggest one? | Everybody | forgets it.", { gap: 1.5, hold: { 3: 0.15 } }],
  ["t1", "gpt", "Talk the way | you talk. | I understand.", { gap: 0.55, hold: { 4: 0.5 } }],
  ["k2", "kb", "It chats! | I said that first!", { gap: 1.15 }],
  ["les", "me", "So don't wait | for a list. | Open three apps | tonight, | and write | your own.", { gap: 0.95 }],
  ["k3", "kb", "What about | the torch?", { gap: 0.85 }],
  ["j1", "me", "That's a lamp.", { gap: 1.35 }],
  ["next", "me", "Next round: | twelve superpowers | in three boxes.", { gap: 1.15 }], // the last line is always called "next"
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
  hook: { CHAT: J("a1", 4), LIT: J("a2", 0, -0.1), OUT1: J("a2", 1, 0.05), OUT2: J("a2", 4, 0.02), JUMP: J("a3", 0, 0.02), BEAM: J("a3", 1, 0.02), ROOF: J("a4", 0, -0.25), UP: J("a4", 0, 0.05), SORT: J("a4", 3), SIGN: J("a4", 6, 0.05), WIDE: J("a5", 0, -0.3), LIGHTS: J("a5", 1, -0.1), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("q1", 0, -0.42) }, // STANDARD, but GO belongs to the line after me1
  ask: { IN: J("q1", 0, -0.3), PAD: J("q1", 0, 0.15), Q: J("q1", 6, -0.05) },
  photos: { IN: J("q1", -1, 0.12), FACE: J("f1", 2, 0.1), WALK: J("f1", 3, -0.2), LASSO: J("f1", 5, 0.1), PUFF: J("f1", 10, 0.12), TWO: J("k1", 0, -0.35), W1: J("k1", 0, -0.05), W2: J("k1", 1, 0.2), KB: J("k1", 2, 0.05) },
  gemini: { IN: J("k1", -1, 0.12), ROOF: J("k1", -1, 0.4), NOTE: J("g1", 0, -0.2), READ: J("g1", 0, 0.25), W1: J("win", 0, -0.45), DRAW: J("g1", 3, -0.05), DONE: J("g1", 6, 0.2), W2: J("win", 0, -0.2) },
  claude: { IN: J("g1", -1, 0.36), ROOF: J("g1", -1, 0.7), OPEN: J("c1", 0, 0.1), PICK: J("c1", 3, 0.05), CART: J("c1", 5, 0.1), W: J("win", 0, 0.05), END: J("c1", -1, 0.6) },
  count: { IN: J("win", 0, -0.85), ONE: J("win", 0, 0.42), TWO: J("win", 2, 0.05) },
  verdict: { IN: J("win", 3, -0.35), WIN: J("win", 3, 0.02), FLIP: J("win", 5, 0.45), OUT: J("b1", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  big: { IN: J("b1", 0, -0.42), FORGET: J("b1", 4), LIT: J("t1", 0, -0.3), TYPE: J("t1", 0, -0.05), SENT: J("t1", 4, 0.3), GOT: J("t1", 6, 0.12), W: J("t1", 6, 0.3), KB: J("k2", 1, 0.02), PROUD: J("k2", 5, 0.05) },
  morning: { IN: J("les", 0, -0.45), DAWN: J("les", 0, -0.1), TEAR: J("les", 3, 0.05), HANG: J("les", 5, 0.1), OPEN: [7, 8, 9].map((k) => J("les", k, 0.02)), WRITE: J("les", 11) },
  lamp: { IN: J("les", -1, 0.25), POINT: J("k3", 0), ROOF: J("k3", 3, 0.45), BULB: J("k3", 3, 0.75), LOOK: J("j1", 2, 0.4), DROP: J("j1", 2, 0.75), END: J("next", 0, -0.2) },
  boxes: { IN: J("next", 0, -0.35), LAND: [0, 1, 2].map((k) => J("next", 0, 0.04 + 0.2 * k)), CARDS: J("next", 2, 0.1), WAIT: J("next", 6) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, verdict: V, button: N } = CUE;
const { photos: F, gemini: G, claude: K, count: T3, big: B, morning: M, lamp: P, boxes: X } = CUE;
/** a veil of sand behind the headline while the open roofs stand behind it */
export const VEIL = () => [[M.DAWN + 0.9, P.END + 0.3]];
/** the light: 1 = night, 0 = day. It's night in the town, day for the host's titles behind the doors, night again, and morning for the lesson */
export const NIGHT = "#43363F";
export function dusk(T) {
  const s = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2; };
  if (T < I.OPEN - 0.2) return 1 - s(I.SLAM + 0.2, I.SLAM + 0.5);
  return s(C.GO - 0.1, C.GO + 0.4) * (1 - s(M.DAWN, M.DAWN + 1.2));
}
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "AI CAN", "ONLY CHAT ?", J("a1", 4, -0.05)],
  [J("a2", 0, -0.05), "PSST ...", "GOT GRANDMA", J("a2", 3, -0.05)],
  [J("a3", 0, -0.05), "WHO'S", "THERE ?!", J("a3", 1, -0.05)],
  [J("a4", 0, -0.05), "PHOTO APP", "SINCE 2015", J("a4", 5, -0.05)],
  [J("a5", 0, -0.05), "WHO ELSE", "LIVES HERE ?", J("a5", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("q1", 0, -0.05), "WHAT CAN", "AI DO HERE ?", J("q1", 6, -0.05)],
  [J("f1", 0, -0.05), "FINDS", "FACES", J("f1", 2, -0.05)],
  [J("f1", 3, -0.05), "REMOVES", "STRANGERS", J("f1", 5, -0.05)],
  [J("k1", 0, -0.05), "2 FOR", "THE OLD TEAM", J("k1", 2, -0.05)],
  [J("g1", 0, -0.05), "READS", "HANDWRITING", J("g1", 2, -0.05)],
  [J("g1", 3, -0.05), "MAKES", "PICTURES", J("g1", 6, -0.05)],
  [J("c1", 0, -0.05), "CLICKS", "FOR YOU", J("c1", 4, -0.05)],
  [J("win", 0, -0.05), "3 AGAINST 2", "NEW AI WINS", J("win", 5, -0.03)],
  [J("b1", 0, -0.05), "THE BIGGEST", "WE FORGET IT", J("b1", 4, -0.05)],
  [J("t1", 0, -0.05), "JUST TALK", "IT GETS YOU", J("t1", 5, -0.05)],
  [J("k2", 0, -0.05), "IT CHATS !", "TOLD YOU SO", J("k2", 2, -0.05)],
  [J("les", 0, -0.05), "OPEN 3 APPS", "WRITE YOUR OWN", J("les", 10, -0.05)],
  [J("k3", 0, -0.05), "THE TORCH", "IS IT AI ?", J("k3", 3, -0.05)],
  [J("j1", 0, -0.05), "NOT AI", "JUST A LAMP", J("j1", 2, -0.05)],
  [J("next", 0, -0.05), "12 POWERS", "IN 3 BOXES", J("next", 4, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["OLD AI 2", F.TWO, J("k1", 0), { row: 0 }], ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI 3"] }], ["JUST TALK", B.GOT, B.GOT, { row: 1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  [0.35, "impact-medium-soft", -22], [H.CHAT + 0.1, "keyboard-space-firm", -18], [H.CHAT + 0.12, "impact-medium-firm", -18],
  [H.LIT, "click-toggle-on-firm", -17], [H.LIT + 0.05, "shimmer-short-soft", -23], [H.OUT1, "appear-poof", -19], [H.OUT1 + 0.35, "foley-paper-slide", -21], [H.OUT2, "appear-poof", -19], [H.OUT2 + 0.35, "foley-paper-slide", -21],
  [H.JUMP, "move-spring", -19], [H.JUMP + 0.4, "impact-medium-firm", -18], [H.BEAM, "click-snap-firm", -15], [H.ROOF, "foley-wood-slide", -17], [H.ROOF + 0.42, "impact-medium-hard", -18], [H.UP + 0.1, "pop-large-in", -18], ...row(H.SORT, 0.1, 9, "foley-card-touch", -21), [H.SIGN, "impact-heavy-firm", -15], [H.SIGN + 0.02, "foley-wood-touch", -17],
  ...tones(H.LIGHTS, 0.17, [1, 2, 3, 4, 5], -20), ...row(H.LIGHTS, 0.17, 6, "click-toggle-on-firm", -20),
  [CUE.ask.PAD, "impact-heavy-firm", -14], [CUE.ask.PAD + 0.02, "foley-wood-touch", -17], [CUE.ask.Q, "writing-pen-tick", -18],
  [F.IN + 0.2, "whoosh-medium-hard", -20], [F.IN + 0.42, "impact-heavy-firm", -15], [F.FACE, "digital-scan-clear", -20], [F.FACE + 0.12, "click-snap-firm", -16], [F.W1, "writing-marker-write", -21, { len: 0.5 }], ...row(F.WALK + 0.2, 0.3, 4, "impact-light-soft", -22), [F.LASSO, "writing-marker-draw", -20], [F.PUFF, "appear-poof", -13], [F.PUFF + 0.05, "shimmer-short-sparkle", -20], [F.W2, "writing-marker-write", -21, { len: 0.5 }],
  [F.TWO, "whoosh-fast-medium", -20], [F.TWO + 0.25, "impact-medium-firm", -18], [F.KB, "impact-medium-firm", -17], [F.KB + 0.06, "notification-success-ding-ding", -20],
  [G.IN, "whoosh-medium-medium", -20], [G.ROOF, "foley-wood-slide", -18], [G.ROOF + 0.3, "shimmer-medium-soft", -21], [G.NOTE, "foley-paper-touch", -17], [G.READ, "transform-stretch", -20], [G.W1, "writing-marker-write", -21, { len: 0.5 }], [G.DRAW, "transform-grow", -20], [G.DONE, "sting-bright-short", -19], [G.W2, "writing-marker-write", -21, { len: 0.5 }],
  [K.IN, "whoosh-medium-medium", -20], [K.ROOF, "foley-wood-slide", -18], [K.ROOF + 0.35, "impact-heavy-firm", -16], [K.OPEN + 0.12, "click-mouse-firm", -13], [K.OPEN + 0.16, "pop-medium-in", -19], [K.PICK + 0.12, "click-mouse-firm", -13], [K.PICK + 0.2, "whoosh-fast-soft", -20], [K.CART, "impact-medium-firm", -16], [K.CART + 0.03, "tone-ding-high", -18], [K.W, "writing-marker-write", -21, { len: 0.5 }],
  [T3.IN + 0.1, "whoosh-fast-medium", -20], [T3.ONE, "writing-marker-draw", -18], [T3.TWO, "writing-marker-draw", -18], [T3.TWO + 0.2, "impact-medium-firm", -17],
  [B.IN + 0.1, "whoosh-slow-medium", -20], [B.LIT, "digital-power-up", -18], [B.LIT + 0.12, "impact-heavy-hard", -15], [B.LIT + 0.1, "foley-wood-slide", -18], [B.LIT + 0.4, "pop-large-in", -18], [B.TYPE, "keyboard-typing-quick-short", -20, { len: 0.9 }], [B.SENT, "notification-message-out-clear", -18], [B.GOT, "tone-ding-mid", -18], [B.GOT + 0.03, "shimmer-medium-soft", -21], [B.W, "writing-marker-write", -18], [B.W + 0.5, "impact-heavy-firm", -16],
  [B.KB, "impact-heavy-firm", -15], ...row(B.KB + 0.2, 0.1, 6, "keyboard-letter-firm", -20), [B.PROUD, "notification-success-flourish", -19],
  [M.DAWN + 0.1, "shimmer-long-soft", -20], ...row(M.DAWN + 0.2, 0.12, 5, "foley-wood-slide", -23), [M.TEAR, "props-tape", -15], [M.TEAR + 0.2, "whoosh-medium-soft", -20], [M.HANG, "click-clip-firm", -15], ...M.OPEN.flatMap((t, i) => [[t, "writing-marker-tick", -18], [t, "tone-step-" + (i + 1), -20]]), [M.WRITE, "writing-marker-write", -19],
  [P.IN + 0.1, "whoosh-medium-medium", -20], [P.POINT + 0.25, "impact-medium-firm", -18], [P.ROOF, "foley-wood-slide", -16], [P.BULB, "pop-small-in", -20], [P.BULB + 0.12, "tone-ding-low", -21], [P.DROP, "keyboard-letter-firm", -16], [P.DROP + 0.34, "impact-light-firm", -18],
  ...X.LAND.flatMap((t, i) => [[t, "impact-heavy-hard", -14 + i], [t, "foley-wood-touch", -17]]), ...row(X.CARDS, 0.07, 12, "foley-card-touch", -21), [X.WAIT + 0.1, "shimmer-medium-sparkle", -20],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
