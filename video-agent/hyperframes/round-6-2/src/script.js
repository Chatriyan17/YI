// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: piece by piece"; // for the file only, no section number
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
  ["a1", "kb", "Why so slow? | Show me | the whole | answer!", { gap: 0.45 }],
  ["a2", "gpt", "There is | no whole | answer yet.", { gap: 0.4 }],
  ["a3", "kb", "Then what | am I | reading?", { gap: 0.85 }],
  ["a4", "gpt", "The piece | I just wrote.", { gap: 0.3 }],
  ["a5", "pc", "First | you finish. | Then | you show.", { gap: 0.7 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.4, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["t1", "me", "Each piece | is a token: | a small word, | or part of | a long one.", { gap: 0.75, hold: { 4: 0.35, 7: 0.15 } }],
  ["t2", "me", "My name | is three.", { gap: 0.6 }],
  ["t3", "gpt", "Chat. | Ri. | Yan.", { gap: 0.4 }],
  ["r1", "me", "Now a race: | same answer, | same | five seconds.", { gap: 0.6 }],
  ["r2", "pc", "Please wait.", { gap: 0.35 }], // the watch starts with "Please" and runs five true seconds (CUE.race)
  ["w1", "me", "Both done. | But here, | you were | already reading. | New AI | wins.", { gap: 4.65, hold: { 1: 0.1, 7: 0.3 } }],
  ["h1", "pc", "How long | is the | next one?", { gap: 1.35 }],
  ["h2", "gpt", "No idea. | I haven't | written it.", { gap: 0.45 }],
  ["c1", "me", "You can count | your question | first. | Never | the answer.", { gap: 0.75, hold: { 5: 0.35 } }],
  ["c2", "me", "And every piece | costs, | even | the thinking | you never see.", { gap: 1.5 }],
  ["j1", "kb", "Even | thank you?", { gap: 0.6 }],
  ["j2", "gpt", "Even | you're welcome.", { gap: 0.6 }],
  ["s1", "me", "Shorter | is faster | and cheaper. | So design | the length, too.", { gap: 1.3, hold: { 4: 0.1 } }],
  ["next", "me", "Next round: | it forgot | your very | first rule. | Why?", { gap: 0.9, hold: { 7: 0.15 } }], // the last line is always called "next"
];
const L = Object.fromEntries(SPOKEN.map((l) => [l.key, l]));
/** the film second at which a word of a line starts (2.5 = halfway through the third word); -1 = the line's end */
export function at(key, k = 0) { const w = L[key]?.words; if (!w) return 0; if (k < 0) return w[w.length - 1][1]; const i = Math.floor(k); return w[i][0] + (w[i][1] - w[i][0]) * (k - i); }
/** STANDARD: the button at the end comes this long after the last word, and the film runs this long after it */
export const CTA = () => at("next", -1) + 0.45;
export const DURATION = Math.round((CTA() + 2.6) * 30) / 30;

/** The moments of every scene, by the word that sets them off. The scenes draw by this table and the sounds below are laid on it. */
const J = (key, k, d = 0) => at(key, k) + d, CTA0 = CTA() - 0.12;
const RACE = J("r2", 0), P9 = [0.55, 1.1, 1.65, 2.2, 2.75, 3.3, 3.85, 4.4, 5]; // two pieces a second, the first one before second 1, the ninth at 5
export const CUE = {
  hook: { ION: 0.55, LOOK: J("a2", 0, 0.05), CRUMB: J("a2", 3, 0), TURN: J("a3", 0, -0.15), SOUP: J("a4", 1, 0.14), PC: J("a5", 0, -0.3), PEEK: J("a5", 2, 0.02), SHUT: J("a5", 3, 0.1), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("t1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the belt and the blade
  cut: { IN: J("t1", 0, -0.3), CARD: J("t1", 4, 0.06), DOWN: J("t1", 5, -0.12), SOUP: J("t1", 6, 0.1), CHOP: J("t1", -1, 0.12), BAR: J("t2", 0, -0.15), ONE: J("t2", 3, 0.02), TWO: J("t2", 3, 0.32), GPT: J("t3", 0, -0.5), SAY: [J("t3", 0, 0.04), J("t3", 1, 0.04), J("t3", 2, 0.04)], OUT: J("r1", 0, -0.35) },
  // the race: START to END are five true seconds, whatever the voices do
  race: { IN: J("r1", 0, -0.35), ASK: J("r1", 2, 0.05), LANES: J("r1", 3, 0.05), WATCH: J("r1", 5, 0.05), START: RACE, P: P9.map((x) => RACE + x), T: [0.75, 1.9, 3.1].map((x) => RACE + x), END: RACE + 5, HERE: J("w1", 3, 0), OUT: J("w1", 7, -0.35) },
  verdict: { IN: J("w1", 7, -0.35), WIN: J("w1", 7, 0.1), FLIP: J("w1", 9, 0.42), OUT: J("h1", 0, -0.3) }, // STANDARD: FLIP lands just after "wins"
  fog: { IN: J("h1", 0, -0.3), PULL: J("h1", 1, 0), GPT: J("h2", 0, 0), SNAP: J("h2", 2, 0.1), BACK: J("h2", 4, 0.15), OUT: J("c1", 0, -0.3) },
  gate: { IN: J("c1", 0, -0.3), Q: [0, 1, 2, 3, 4].map((i) => J("c1", 1, 0.3) + 0.28 * i), ASK: J("c1", 6, -0.02), A: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => J("c1", 6, 0.08) + 0.17 * i), OUT: J("c2", 0, -0.35) },
  tank: { IN: J("c2", 0, -0.35), SIP: [J("c2", 1, 0.1), J("c2", 2, 0.12), J("c2", 3, 0.2)], OPEN: J("c2", 5, 0.05), THINK: [0, 1, 2, 3].map((i) => J("c2", 6, 0.1) + 0.33 * i), PUT: J("j1", 1, 0.1), GULP1: J("j1", -1, 0.12), REPLY: J("j2", 1, 0), GULP2: J("j2", -1, 0.12), STARE: J("j2", -1, 0.4), OUT: J("s1", 0, -0.3) },
  length: { IN: J("s1", 0, -0.3), CARD: J("s1", 0, 0.16), FAST: J("s1", 2, 0.05), CHEAP: J("s1", 4, 0.05), DIAL: J("s1", 5, 0), TURN: J("s1", 8, 0), DONE: J("s1", 8, 0.5), OUT: J("next", 0, -0.35) },
  board: { IN: J("next", 0, -0.35), STOP: J("next", 0, 0.42), LINES: [J("next", 3, 0), J("next", 5, 0), J("next", 7, 0.1)], EDGE: J("next", 8, 0) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, cut: K, race: R, verdict: V, fog: F, gate: G, tank: Q, length: S, board: B, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "WHY SO SLOW", "WHOLE ANSWER !", J("a1", 5, -0.05)],
  [J("a2", 0, -0.05), "THE ANSWER", "NOT THERE YET", J("a2", 2, -0.05)],
  [J("a3", 0, -0.05), "YOU READ", "THE NEW PIECE", H.SOUP - 0.05],
  [J("a5", 0, -0.05), "FIRST FINISH", "THEN SHOW", J("a5", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("t1", 0, -0.05), "EACH PIECE", "IS A TOKEN", J("t1", 4, -0.05)],
  [J("t2", 0, -0.05), "MY NAME", "3 TOKENS", J("t2", 3, -0.05)],
  [J("r1", 0, -0.05), "SAME ANSWER", "5 SECONDS", J("r1", 6, -0.05)],
  [R.END - 0.03, "BOTH DONE", "YOU READ HERE", J("w1", 3, -0.05)],
  [J("w1", 7, -0.05), "THIS ROUND", "NEW AI WINS", J("w1", 9, -0.03)],
  [J("h1", 0, -0.05), "HOW LONG ?", "NO IDEA", J("h2", 0, -0.05)],
  [J("c1", 0, -0.05), "QUESTION", "5 PIECES", G.Q[4] + 0.05],
  [J("c1", 6, -0.05), "ANSWER", "NOBODY KNOWS", J("c1", 7, -0.05), { steps: [[G.A[8], "9, AFTERWARDS"]] }],
  [J("c2", 0, -0.05), "EVERY PIECE", "COSTS", J("c2", 3, -0.05), { steps: [[J("c2", 6, -0.05), "EVEN THINKING"]] }],
  [J("j1", 0, -0.05), "THANK YOU", "COSTS TOO", Q.GULP2 - 0.05],
  [J("s1", 0, -0.05), "SHORTER", "FASTER", J("s1", 2, -0.05), { steps: [[J("s1", 4, -0.05), "CHEAPER"]] }],
  [J("s1", 5, -0.05), "SO DESIGN", "THE LENGTH", J("s1", 7, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "IT FORGOT", J("next", 3, -0.05), { steps: [[J("next", 8, -0.05), "WHY ?"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["PIECES ?", K.CARD, H.SOUP, { row: 1, open: 1, side: -1, becomes: [K.CARD, "TOKENS"] }], ["5 SECONDS", R.END, R.END, { row: 0, side: -1 }], ["NEW AI", V.FLIP + 0.2, V.FLIP + 0.2, { row: 1 }],
  ["LENGTH ?", S.DONE, F.PULL, { row: 0, open: 1, side: -1, becomes: [S.DONE, "YOU DECIDE"] }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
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
const land = (t, v = -14) => [[t - 0.12, "whoosh-fast-medium", v - 7], [t, "impact-heavy-hard", v], [t, "mechanical-switch-heavy", v - 1]], gulp = (t, v = -15) => [[t - 0.12, "pop-medium-bubble", v - 3], [t + 0.04, "pop-large-bubble", v]], chop = (t) => [[t - 0.08, "swish-hard", -17], [t, "mechanical-latch-heavy", -13], [t, "impact-heavy-firm", -14], [t + 0.05, "foley-wood-touch", -18]];
export const SFX = [
  [0.05, "mechanical-ratchet-light", -21], ...hit(H.ION, -12), [H.ION, "mechanical-latch-heavy", -14], [H.ION + 0.25, "keyboard-return-firm", -18], [0.95, "keyboard-typing-quick-short", -22], [J("a1", 5), "keyboard-space-firm", -18],
  [H.LOOK, "whoosh-slow-medium", -19], [H.LOOK + 0.22, "foley-paper-touch", -18], [H.CRUMB, "faller-2s-soft", -21, { len: 1.7 }], [H.TURN + 0.05, "whoosh-slow-medium", -19], [H.SOUP - 0.34, "foley-paper-slide", -16], ...hit(H.SOUP, -12), [H.SOUP, "mechanical-latch-heavy", -14], [H.SOUP + 0.15, "foley-fabric-slide", -23],
  [H.PC, "whoosh-medium-hard", -19], [H.PC + 0.3, "impact-heavy-hard", -15], [H.PEEK, "foley-fabric-slide", -16], [H.SHUT, "foley-fabric-touch", -14], [H.SHUT, "impact-heavy-firm", -15], [H.SHUT + 0.05, "digital-denied", -19],
  [K.IN + 0.1, "whoosh-medium-medium", -20], [K.CARD, "impact-medium-hard", -16], [K.CARD + 0.03, "sting-bright-short", -20], [K.DOWN + 0.3, "impact-heavy-hard", -14], [K.DOWN + 0.32, "cinematic-metal-big", -21, { len: 0.8 }], [K.SOUP, "whoosh-medium-soft", -20], [K.SOUP + 0.12, "tone-step-3", -18], ...[K.CHOP, K.ONE, K.TWO].flatMap((t) => chop(t)), [K.BAR, "whoosh-medium-hard", -19], ...K.SAY.flatMap((t, i) => [[t, "impact-medium-firm", -16], [t + 0.02, "tone-step-" + [1, 3, 5][i], -16]]),
  [R.IN + 0.1, "whoosh-medium-hard", -19], [R.IN + 0.35, "keyboard-typing-quick-short", -21], [R.LANES - 0.06, "click-mouse-firm", -16], [R.LANES + 0.05, "whoosh-medium-medium", -19], [R.LANES + 0.42, "pop-medium-in", -18], [R.WATCH, "pop-large-in", -18], [R.START, "time-timer", -18, { len: 0.6 }], ...[1, 2, 3, 4].map((i) => [R.START + i, "click-tap-firm", -18]),
  ...R.P.flatMap((t, i) => land(t, -16 + 0.3 * i)), ...R.T.map((t) => [t + 0.02, "digital-blip-clear", -21]), [R.T[1] + 0.1, "swish-medium", -21], ...hit(R.END + 0.02, -12), ...row(R.END + 0.06, 0.12, 4, "tone-ding-high", -17), [R.HERE + 0.1, "notification-success-warm", -19],
  [F.IN + 0.1, "whoosh-slow-soft", -20], [F.IN + 0.4, "mechanical-ratchet-heavy", -20], [F.IN + 0.95, "mechanical-ratchet-heavy", -21], [F.GPT, "impact-medium-firm", -17], [F.SNAP, "zip-in-hard", -15], [F.SNAP + 0.16, "impact-heavy-firm", -14], [F.BACK + 0.05, "appear-dissolve", -20], [F.BACK + 0.25, "impact-medium-soft", -19],
  [G.IN + 0.1, "whoosh-medium-medium", -20], ...G.Q.flatMap((t, i) => [[t, "click-toggle-on-firm", -15], [t, "tone-step-" + (i + 1), -18]]), [G.ASK, "notification-attention-soft", -17], ...G.A.slice(0, 8).map((t) => [t, "impact-light-firm", -18]), ...hit(G.A[8], -14), [G.A[8] + 0.02, "notification-success-ding-ding", -17],
  [Q.IN + 0.1, "whoosh-medium-hard", -20], ...Q.SIP.flatMap((t) => gulp(t)), [Q.OPEN, "foley-fabric-slide", -14], [Q.OPEN + 0.1, "shimmer-short-soft", -20], ...Q.THINK.flatMap((t) => gulp(t, -17)), [Q.PUT - 0.5, "impact-heavy-firm", -17], [Q.PUT + 0.05, "impact-light-firm", -17], ...gulp(Q.GULP1, -13), [Q.REPLY - 0.22, "impact-medium-firm", -18], [Q.REPLY + 0.3, "impact-light-firm", -18], ...gulp(Q.GULP2, -13), [Q.STARE + 0.05, "notification-failure-pluck", -19],
  [S.IN + 0.1, "foley-paper-slide", -17], [S.IN + 0.5, "whoosh-slow-medium", -21], [S.CARD, "impact-medium-hard", -15], [S.FAST, "writing-marker-tick", -14], [S.FAST + 0.02, "tone-ding-high", -19], [S.CHEAP, "pop-large-in", -18], [S.DIAL + 0.1, "whoosh-medium-hard", -19], [S.DIAL + 0.33, "impact-heavy-firm", -15], ...row(S.TURN, 0.07, 7, "click-toggle-firm", -17), [S.TURN + 0.05, "reverse-whoosh-short-strong", -17], ...hit(S.DONE, -13), [S.DONE + 0.05, "notification-success-warm", -17],
  [B.IN, "mechanical-slider-heavy", -17], [B.STOP, "impact-heavy-firm", -16], ...B.LINES.map((t) => [t, "writing-marker-tick", -16]), [B.LINES[1] + 0.05, "swish-soft", -22], [B.EDGE, "foley-wood-slide", -17], [B.EDGE + 0.1, "notification-attention-clear", -18],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
