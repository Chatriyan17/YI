// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: four ways out"; // for the file only, no section number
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
  ["a1", "gamma", "Your slide | is a timeline | now.", { gap: 0.4 }],
  ["a2", "kb", "They hate it.", { gap: 0.4 }],
  ["a3", "gamma", "How do | you know?", { gap: 0.3 }],
  ["a4", "kb", "They're | hammering | Control Z.", { gap: 0.4 }],
  ["a5", "gpt", "But the AI | decided.", { gap: 1.1, hold: { 2: 0.12 } }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.6, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["who", "me", "The AI | decided. | Who has the | final say?", { gap: 0.75, hold: { 2: 0.2 } }],
  ["cnt", "me", "Count the | ways out.", { gap: 0.4 }],
  ["o1", "gamma", "Go back | to the last | version. | One.", { gap: 0.55, hold: { 5: 0.2 } }],
  ["o2", "gamma", "Try again. | Two.", { gap: 0.5, hold: { 1: 0.35 } }],
  ["o3", "kb", "Fix it | by hand. | Three.", { gap: 0.55, hold: { 3: 0.45 } }],
  ["o4", "pc", "Don't use | the AI | at all. | Four.", { gap: 0.55, hold: { 5: 0.35 } }],
  ["ucf", "me", "Four | ways out. | That's | user control | and freedom.", { gap: 0.6, hold: { 2: 0.25 } }],
  ["old", "me", "It's one of | Nielsen's | ten rules. | Older than | every chatbot | here.", { gap: 0.75, hold: { 5: 0.3 } }],
  ["win", "me", "Old AI | wins. | Five all.", { gap: 0.75, hold: { 2: 0.85 } }],
  ["und", "kb", "Control Z. | Undefeated.", { gap: 0.75, hold: { 1: 0.15 } }],
  ["fair", "claude", "Fair. | Everybody | needs a | way back.", { gap: 0.6, hold: { 0: 0.15 } }],
  ["more", "me", "The more | the AI decides, | the easier | it must be | to undo.", { gap: 0.8, hold: { 4: 0.1 } }],
  ["next", "me", "Next round: | one boring | service. | Where would | you put | the AI?", { gap: 0.95, hold: { 4: 0.25 } }], // the last line is always called "next"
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
  hook: { FOLD: 0.3, NOW: J("a1", 4), KB: J("a2", 0), HOPS: [0, 1, 2, 3, 4, 5, 6].map((i) => J("a4", 0, 0.12) + 0.4 * i), GPT: J("a5", 1), MARK: J("a5", 3, 0.12), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("who", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  room: { IN: J("who", 0, -0.3), WALL: J("who", 0, 0.12), COIN: J("cnt", 0, 0.05), // each way out: the sign lights on LIT, the door opens, something comes out, the number counts on N
    WAYS: [["o1", 1, 6], ["o2", 1, 2], ["o3", 1, 4], ["o4", 1, 6]].map(([k, w, n]) => ({ LIT: J(k, 0, 0.04), OPEN: J(k, w, 0.06), N: J(k, n, 0.04) })), ALL: J("ucf", 0, -0.2), CARD: J("ucf", 4, 0.06), OUT: J("old", 0, -0.25) },
  stone: { IN: J("old", 0, -0.25), LAND: J("old", 0, 0.4), LIT: J("old", 5, 0.1), DUST: J("old", 6, 0.05), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("und", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  ring: { IN: J("und", 0, -0.35), BELL: J("und", 0, 0.05), CHAMP: J("und", 2, 0.08), CLAUDE: J("fair", 0, 0.05), TOWEL: J("fair", 2, 0.1), CATCH: J("fair", 4, 0.1), OUT: J("more", 0, -0.35) },
  dial: { IN: J("more", 0, -0.35), TURN: J("more", 1), GROW: J("more", 5), PRESS: J("more", 11, 0.12), OUT: J("next", 0, -0.35) },
  list: { IN: J("next", 0, -0.35), LINES: J("next", 2), AI: J("next", 5), ASK: J("next", 8) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, room: R, stone: T, ring: G, dial: D, list: B, verdict: V, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "YOUR SLIDE", "TIMELINE NOW", H.NOW - 0.05],
  [J("a2", 0, -0.05), "YOU", "HATE IT", J("a2", 1, -0.05)],
  [J("a4", 0, -0.05), "CONTROL Z", "AGAIN & AGAIN", H.HOPS[2] - 0.05],
  [J("a5", 0, -0.05), "BUT THE AI", "DECIDED", H.MARK - 0.05],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("who", 0, -0.05), "AI DECIDED", "FINAL SAY ?", J("who", 3, -0.05)],
  [J("cnt", 0, -0.05), "WAYS OUT", "COUNT THEM", J("cnt", 2, -0.05), { steps: [[R.WAYS[0].LIT, "1 GO BACK"], [R.WAYS[1].LIT, "2 TRY AGAIN"], [R.WAYS[2].LIT, "3 BY HAND"], [R.WAYS[3].LIT, "4 NO AI"]] }],
  [J("ucf", 0, -0.05), "FINAL SAY", "YOU HAVE IT", J("ucf", 1, -0.05)],
  [J("old", 0, -0.05), "1 OF THE", "10 RULES", J("old", 4, -0.05)],
  [J("old", 6, -0.05), "OLDER THAN", "THESE CHATBOTS", J("old", 8, -0.05)],
  [J("win", 0, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 2, -0.03), { steps: [[J("win", 3, -0.03), "FIVE ALL"]] }],
  [J("und", 0, -0.05), "CONTROL Z", "UNDEFEATED", G.CHAMP - 0.05],
  [J("fair", 0, -0.05), "EVERYBODY", "NEEDS A WAY BACK", J("fair", 2, -0.05)],
  [J("more", 0, -0.05), "MORE AI", "EASIER UNDO", J("more", 6, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "ADD AI WHERE ?", J("next", 5, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["DECIDED", H.MARK, H.MARK, { row: 0 }], ["FINAL SAY ?", R.CARD, J("who", 5), { row: 1, open: 1, becomes: [R.CARD + 0.1, "YOU"] }],
  ...R.WAYS.map((w, i) => [String(i + 1), w.N, w.N, { row: i === 1 ? 1 : 0 }]), ["5 : 5", V.FLIP, V.FLIP + 0.1, { row: 1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  ...row(H.FOLD, 0.2, 4, "foley-card-slide", -18), [H.NOW + 0.05, "appear-flip-quick", -18], [H.NOW + 0.1, "sting-minimal-short", -19], [H.KB + 0.05, "keyboard-space-firm", -17], ...row(H.KB + 0.3, 0.12, 5, "keyboard-letter-firm", -20),
  ...H.HOPS.flatMap((t, i) => [[t, "impact-medium-hard", -17 + i * 0.4], [t, i % 2 ? "keyboard-space-firm" : "click-mouse-firm", -14]]), [H.GPT, "impact-heavy-firm", -15], [H.MARK - 0.14, "whoosh-fast-hard", -19], ...hit(H.MARK, -12), [H.MARK, "mechanical-latch-heavy", -17],
  [R.WALL - 0.1, "mechanical-slider-heavy", -16], ...row(R.WALL + 0.38, 0.09, 4, "impact-heavy-firm", -17), [R.COIN + 0.2, "money-coin-spin", -20],
  ...R.WAYS.flatMap((w, i) => [[w.LIT, "click-toggle-on-firm", -15], [w.LIT + 0.02, "shimmer-short-soft", -21], [w.OPEN, "mechanical-latch-heavy", -16], [w.OPEN + 0.08, "whoosh-medium-medium", -20], [w.N, "tone-step-" + (i + 1), -14], [w.N, "impact-medium-firm", -18]]),
  [R.WAYS[0].OPEN + 0.6, "foley-card-slide", -17], [R.WAYS[1].OPEN + 0.25, "move-spring", -19], [R.WAYS[1].OPEN + 0.75, "impact-medium-firm", -18], [R.WAYS[2].OPEN + 0.75, "foley-wood-touch", -17], [R.WAYS[3].OPEN + 0.3, "impact-heavy-firm", -17], [R.ALL + 0.1, "whoosh-medium-hard", -19], ...hit(R.CARD, -14), [R.CARD + 0.05, "sting-bright-short", -16],
  [T.IN + 0.1, "whoosh-medium-hard", -19], ...hit(T.LAND, -12), [T.LAND + 0.05, "foley-wood-touch", -18], [T.LIT, "shimmer-medium-soft", -18], [T.LIT, "tone-ding-high", -16], [T.DUST, "impact-deep-firm", -16], [T.DUST + 0.05, "swish-soft", -17],
  [G.IN + 0.15, "whoosh-medium-hard", -19], ...row(G.BELL, 0.17, 3, "tone-ding-high", -13), ...row(G.BELL + 0.35, 0.24, 3, "keyboard-space-firm", -17), ...hit(G.CHAMP, -13), [G.CHAMP + 0.05, "celebration-applause-small", -20, { len: 1.6 }], [G.CLAUDE + 0.05, "impact-medium-firm", -17], [G.TOWEL, "whoosh-medium-medium", -18], [G.CATCH + 0.1, "foley-fabric-touch", -14],
  [D.IN + 0.15, "whoosh-medium-hard", -19], ...row(D.TURN, 0.17, 8, "click-tap-firm", -18, 0.4), [D.GROW, "transform-stretch", -17], [D.GROW + 0.75, "impact-heavy-firm", -16], ...hit(D.PRESS, -13), [D.PRESS, "click-mouse-firm", -13], [D.PRESS + 0.1, "notification-success-warm", -17],
  [B.IN + 0.15, "whoosh-medium-hard", -19], ...row(B.LINES, 0.16, 4, "writing-marker-write", -20, 0, { len: 0.16 }), [B.AI, "pop-large-in", -16], ...row(B.AI + 0.35, 0.36, 3, "pop-small-bubble", -19), [B.ASK + 0.15, "notification-attention-soft", -17],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
