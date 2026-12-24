// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The voices lead. tools/voices.mjs puts the lines one after the other (src/timing.js), and every moment here and in the pictures is
// named by a word: at("maps1", 2) is the second the third word of that line starts. A new recording moves everything with it.
import { SPOKEN } from "./timing.js";

/** what the overlay writes on the right of the progress line, on the intro and at the end */
export const SERIES = "AI vs AI";
export const CHANNEL = SERIES; // the channel's name goes here ("..."): it shows in the intro, beside the progress line and on the last button
export const ROUND = "1.1", NEXT = "1.2";
export const PLATFORMS = { youtube: "SUBSCRIBE", instagram: "FOLLOW" };

const OLD = "old", NEW = "new", REF = "ref";
export const WHO = { gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], maps: ["Google Maps", OLD], kb: ["Keyboard", OLD], yt: ["YouTube", OLD], me: ["Chatriyan", REF] };
/** how much faster each voice plays than it was recorded */
export const RATE = { me: 1.1, gpt: 1.06, claude: 1, maps: 1.1, kb: 1.04, yt: 1 };

/**
 * Every spoken line, in order: [name, who, words, options]. "|" starts the next caption (one to three words each, as in the reel).
 *   gap   seconds of pause before the line (0.15)
 *   hold  { word: seconds }  the pause after this word (all other pauses are cut to 0.15)
 *   loud  dB louder or softer than the rest
 *   card  false: no caption, the picture says it
 */
export const LINES = [
  ["gpt1", "gpt", "I'm the | superpower | of 2022.", { gap: 0.35 }],
  ["claude1", "claude", "And I | showed up | right after.", { gap: 0.1 }],
  ["maps1", "maps", "Superpower? | I predicted | your traffic | in 2018.", { gap: 0.42, hold: { 0: 0.22 } }],
  ["kb1", "kb", "I was | guessing | your next | word.", { gap: 0.18 }],
  ["yt1", "yt", "I picked | your next | video.", { gap: 0.18 }],
  ["maps2", "maps", "We were | AI first.", { gap: 0.3 }],
  ["kb2", "kb", "So why | do people | love you?", { gap: 0.3 }],
  ["stop", "me", "Stop.", { gap: 0.15, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan, | and both | teams | are right.", { gap: 1.7 }],
  ["me2", "me", "AI wasn't | born in | 2022.", { gap: 0.3 }],
  ["me3", "me", "They were AI, | working in the | background.", { gap: 0.25 }],
  ["me4", "me", "But nobody | ever talked | to them.", { gap: 0.3, loud: -1.5 }],
  ["me5", "me", "Today's | measure: | what you | must learn | first.", { gap: 0.45, hold: { 1: 0.36 } }],
  ["kb3", "kb", "Learn our | menus, | buttons, | commands | and the | right order.", { gap: 0.2, hold: { 4: 0.06 } }],
  ["me6", "me", "That's | four things | to learn.", { gap: 0.3 }],
  ["gpt2", "gpt", "Just talk | to me | like a friend.", { gap: 0.35 }],
  ["zero", "me", "Zero.", { gap: 0.55, loud: 2 }],
  ["me7", "me", "You already | know how | to talk.", { gap: 0.55 }],
  ["me8", "me", "That's what | changed | in 2022: | communication.", { gap: 0.3, hold: { 4: 0.12 } }],
  ["win", "me", "Round 1.1 | goes to | New AI.", { gap: 0.5 }],
  ["gpt3", "gpt", "Told you. | Superpower.", { gap: 0.75, hold: { 1: 0.12 } }],
  ["claude2", "claude", "Superpowers. | Plural.", { gap: 0.15, hold: { 0: 0.4 } }],
  ["me9", "me", "Designing that | conversation | is now a | designer's job.", { gap: 0.4 }],
  ["kb4", "kb", "Your parents | needed lessons | just to open | WhatsApp.", { gap: 0.35 }],
  ["next", "me", "Next round: | why nobody | taught them | voice notes.", { gap: 0.4 }],
];
const L = Object.fromEntries(SPOKEN.map((l) => [l.key, l]));
/** the film second at which a word of a line starts (2.5 = halfway through the third word); -1 = the line's end */
export function at(key, k = 0) { const w = L[key]?.words; if (!w) return 0; if (k < 0) return w[w.length - 1][1]; const i = Math.floor(k); return w[i][0] + (w[i][1] - w[i][0]) * (k - i); }
/** the button at the end comes this long after the last word, and the film runs this long after it */
export const CTA = () => at("next", -1) + 0.3;
export const DURATION = Math.round((CTA() + 2.6) * 30) / 30;

/**
 * The moments of every scene, by the word that sets them off. The scenes draw by this table and the sounds below are laid on it, so
 * the two can't drift apart. Big hits (PIN, FIRST, SLAM, DROP, the trophy AI, the S of ESS) fall just after their word, not on it: a hit drowns it.
 */
const J = (key, k, d = 0) => at(key, k) + d, all = (key, ks, d = 0) => ks.map((k) => at(key, k) + d), CTA0 = CTA() - 0.12;
export const CUE = {
  hook: { LAND: 0.22, SUPER: J("gpt1", 2), Y22: J("gpt1", 4), CL: J("claude1", 3, 0.12), PIN: J("maps1", 0, -0.2), FLY: J("maps1", 1, -0.04), TRAF: J("maps1", 4), Y18: J("maps1", 6), KB: J("kb1", 0), GUESS: J("kb1", 2), WORD: J("kb1", 5, 0.06), YT: J("yt1", 0), PICK: J("yt1", 1), NEXTV: J("yt1", 3), VID: J("yt1", 4, 0.1), WE: J("maps2", 0), AI1: J("maps2", 2), FIRST: J("maps2", 3, 0.45), WHY: J("kb2", 0), LOVE: J("kb2", 4), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), NAME: J("me1", 1), OPEN: J("me1", 2, -0.03) },
  old: { OPEN: J("me1", 2, -0.1), TEAMS: J("me1", 4), ARE: J("me1", 5), RIGHT: J("me1", 6), AI: J("me2", 0), WASNT: J("me2", 1), Y22: J("me2", 4), THEY: J("me3", 0), WORK: J("me3", 3), BUT: J("me4", 0), NOBODY: J("me4", 1), TALK: J("me4", 3), THEM: J("me4", 5), OUT: J("me5", 0, -0.12) },
  measure: { IN: J("me5", 0, -0.12), DROP: J("me5", 1, 0.5), MUST: J("me5", 4), LEARN: J("me5", 5), HIT: all("kb3", [2, 3, 4, 7], 0.07), FOUR: J("me6", 1), SLIP: J("gpt2", 0, -0.24), TALK: J("gpt2", 1), LIKE: J("gpt2", 4), FRIEND: J("gpt2", 6), ZERO: J("zero", 0), GO: J("me7", 0, -0.3) },
  talk: { GO: J("me7", 0, -0.3), ONE: J("me7", 1, -0.05), FOUR: J("me7", 2, 0.02), NOW: J("me7", 5, -0.02), THATS: J("me8", 0), CHANGED: J("me8", 2), Y22: J("me8", 4), COMM: J("me8", 5), OUT: J("win", 0, -0.1) },
  win: { IN: J("win", 0, -0.1), GOES: J("win", 2), NEW: J("win", 4), AI: J("win", 5, 0.48), TOLD: J("gpt3", 0), SUPER: J("gpt3", 2, 0.04), ESS: J("claude2", 0, 1.22), PLUR: J("claude2", 1), OUT: J("me9", 0, -0.12) },
  next: { IN: J("me9", 0, -0.12), DRAG: [[J("me9", 0, 0.3), J("me9", 0, 0.64)], [J("me9", 2, 0.02), J("me9", 2, 0.42)], [J("me9", 3, 0.06), J("me9", 5, 0.02)]], JOB: J("me9", 6), WORK: J("me9", 7), FLIP: J("kb4", 0, -0.2), STEP: all("kb4", [1, 2, 3, 4, 6], -0.03), WA: J("kb4", 7), GUST: J("next", 0, -0.26), ROUND2: J("next", 1), WHY: J("next", 2), NOBODY: J("next", 3), VOICE: J("next", 6), NOTES: J("next", 7), GO: CTA0, PRESS: CTA0 + 1.05 },
};
/**
 * The headline: [from, first line, second line, when the second line slides in, options]. The first line stands alone and large, then
 * steps up to make room. It stays until the next one. steps = [[when, words]]: the second line changes. null clears the space.
 */
export const HEADS = () => [
  [0, "SUPERPOWER", "OF 2022", J("gpt1", 4, -0.05)],
  [J("maps1", 1, -0.05), "PREDICTED", "IN 2022", J("maps1", 1, 0.14), { steps: [[J("maps1", 1, 0.42), "IN 2021"], [J("maps1", 1, 0.62), "IN 2020"], [J("maps1", 1, 0.82), "IN 2019"], [J("maps1", 6), "IN 2018"]] }],
  [J("kb1", 0, -0.05), "YOUR NEXT", "WORD", J("kb1", 5, -0.05)],
  [J("yt1", 0, -0.05), "YOUR NEXT", "VIDEO", J("yt1", 4, -0.05)],
  [J("maps2", 0, -0.12), "WE WERE", "AI FIRST", J("maps2", 2, -0.05)],
  [J("kb2", 0, -0.05), "PEOPLE", "LOVE YOU ?", J("kb2", 4, -0.05)],
  [CUE.intro.SLAM - 0.08, null],
  [J("me1", 3, -0.05), "BOTH TEAMS", "ARE RIGHT", J("me1", 5, -0.05)],
  [J("me2", 0, -0.05), "AI WASN'T", "BORN IN 2022", J("me2", 2, -0.05)],
  [J("me3", 0, 0.1), "IN THE", "BACKGROUND", J("me3", 6, -0.05)],
  [J("me4", 1, -0.05), "NOBODY", "TALKED TO THEM", J("me4", 3, -0.05)],
  [J("me5", 0, -0.05), "WHAT MUST", "YOU LEARN ?", J("me5", 5, -0.25)],
  [J("kb3", 0, -0.05), "TO LEARN", "1", J("kb3", 2, 0.02), { steps: [[J("kb3", 3, 0.02), "2"], [J("kb3", 4, 0.02), "3"], [J("kb3", 7, 0.02), "4"]] }],
  [J("gpt2", 0, -0.05), "JUST TALK", "LIKE A FRIEND", J("gpt2", 4, -0.05)],
  [J("zero", 0, -0.42), "TO LEARN", "ZERO", J("zero", 0)],
  [J("me7", 0, -0.05), "YOU ALREADY", "KNOW HOW", J("me7", 2, -0.05)],
  [J("me8", 0, -0.05), "WHAT CHANGED", "COMMUNICATION", J("me8", 5, -0.05)],
  [J("win", 0, -0.05), "ROUND " + ROUND, "NEW AI WINS", J("win", 5, -0.03)],
  [J("gpt3", 0, -0.05), "TOLD YOU", "SUPERPOWER", J("gpt3", 2, -0.02), { steps: [[CUE.win.ESS, "SUPERPOWERS"]] }],
  [J("me9", 0, -0.05), "DESIGN THE", "CONVERSATION", J("me9", 2, -0.05)],
  [J("kb4", 0, -0.05), "LESSONS", "FOR WHATSAPP", J("kb4", 7, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "VOICE NOTES", J("next", 6, -0.05)],
  [CTA() - 0.08, "DON'T MISS", "ROUND " + NEXT, CTA() + 0.3],
];
/** when the doors of the intro are shut: nothing lies over them */
export const DOORS = () => [CUE.intro.SLAM - 0.14, J("me1", 2, 0.12)];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["2022", J("gpt1", 4), J("gpt1", 4), { row: 0 }], ["2018", J("maps1", 6), J("maps1", 6), { row: 1 }], ["1.1", J("me1", 1), J("me1", 2, 0.45), { row: 1 }],
  ["WHY ?", J("me8", 5), J("kb2", 4), { row: 0, open: 1, side: -1, becomes: [J("me8", 5, 0.35), "TALK"] }], ["WHO WINS ?", J("win", 5), J("me1", 2, 0.6), { row: 1, open: 1, becomes: [J("win", 5, 0.2), "NEW AI"] }],
  ["MEASURE", J("me5", 1), J("me5", 1), { row: 1 }], [NEXT + " ?", DURATION - 0.6, J("next", 1), { row: 0, side: -1 }],
];

/** the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
const { hook: H, intro: I, old: O, measure: M, talk: K, win: W, next: N } = CUE;
/** the same sound n times, gap seconds apart, each a little louder (up) than the one before */
const row = (t, gap, n, id, loud, up = 0, o) => Array.from({ length: n }, (_, i) => [t + gap * i, id, loud + up * i, o]), tones = (t, gap, ks, loud) => ks.map((k, i) => [t + gap * i, "tone-step-" + k, loud]);
/**
 * Every effect: [film second, sound (SFX Kit by Wyzowl, CC0), loudness in LUFS, { len, stop, rate, duck }]. len cuts it short, stop ends it on
 * the moment itself (risers), duck = how many dB it steps back while someone speaks (8 unless said: 1 or 2 where the word is just over).
 * One sound per thing that moves. A pure bass hit is silent on a phone: every big one has a bright one with it.
 */
export const SFX = [
  // the claim: the bubble drops on 2022 and flexes, the year turns lavender letter by letter. Claude hops in beside it
  [H.LAND - 0.12, "whoosh-fast-hard", -19], [H.LAND, "cinematic-slam-big", -16], [H.LAND, "impact-heavy-hard", -13], [H.LAND + 0.02, "pop-large-bubble", -17], [H.SUPER + 0.14, "shimmer-short-bright", -23], ...tones(H.Y22 + 0.09, 0.085, [1, 2, 3, 5], -21),
  [H.CL - 0.24, "whoosh-medium-medium", -21], [H.CL, "impact-medium-hard", -17], [H.CL, "pop-large-in", -18], [H.CL + 0.1, "writing-pen-write", -28, { len: 0.8 }],
  // Google Maps slams down, then takes everybody back: a tick for every year, a thump on the map, the way around the jam, 2018
  [H.PIN - 0.16, "whoosh-fast-hard", -17], [H.PIN, "impact-heavy-hard", -12], [H.PIN, "impact-deep-hard", -14], [H.PIN, "cinematic-drum-big", -17, { len: 1.3 }], ...row(H.PIN + 0.32, 0.07, 4, "impact-light-firm", -25, -1),
  [H.FLY + 0.26, "whoosh-slow-hard", -18], ...all("maps1", [1, 1, 1]).map((t, i) => [t + 0.42 + 0.2 * i, "click-rocker-firm", -20]), [H.FLY + 0.6, "impact-medium-firm", -19], [H.FLY + 0.6, "foley-wood-touch", -22], ...row(H.FLY + 0.52, 0.07, 4, "click-mouse-firm", -26), [H.TRAF, "pop-medium-in", -20], [H.TRAF + 0.04, "notification-failure-knock", -25],
  [H.FLY + 0.55, "writing-marker-draw", -28, { len: 0.85 }], [H.Y18 + 0.06, "impact-medium-hard", -19], [H.Y18 + 0.06, "data-number-land", -20],
  // Keyboard: the word wheel spins, clicks, and "tomorrow" flies into the box
  [H.KB - 0.04, "whoosh-medium-medium", -20], [H.GUESS - 0.1, "mechanical-ratchet-light", -23], [H.GUESS + 0.26, "mechanical-ratchet-light", -22, { len: 0.34 }], [H.WORD, "click-snap-firm", -20], [H.WORD, "pop-large-in", -20], [H.WORD + 0.14, "swish-medium", -22], [H.WORD + 0.24, "keyboard-space-firm", -20],
  // YouTube: five videos fan out, one steps forward, and plays before anybody asked
  [H.YT - 0.02, "whoosh-medium-hard", -20], ...row(H.PICK + 0.03, 0.04, 5, "foley-card-touch", -25, 0.5), [H.NEXTV + 0.03, "pop-medium-out", -18], [H.VID - 0.09, "whoosh-fast-medium", -20], [H.VID, "click-mouse-firm", -16], [H.VID, "impact-medium-firm", -16],
  // the three line up and land together. Then the crowd walks past them, and the hearts go to the new ones, until "Stop."
  [H.WE - 0.1, "whoosh-medium-medium", -20], [H.WE + 0.02, "impact-medium-soft", -18], [H.WE + 0.34, "impact-medium-soft", -19], [H.AI1, "pop-large-in", -18], [H.FIRST, "impact-heavy-firm", -13, { duck: 3 }], [H.FIRST, "cinematic-drum-big", -16, { len: 0.8, duck: 3 }],
  [H.WHY + 0.34, "whoosh-slow-soft", -24], ...row(H.WHY + 0.25, 0.11, 17, "pop-small-in", -29, 0.2), ...row(H.LOVE + 0.03, 0.09, 8, "pop-small-bubble", -25, 0.5), [H.STOP, "riser-1s-soft", -21, { stop: 1, duck: 4 }],
  // the intro: the doors slam on the p of "Stop", AI, VS, AI, the round, and the series' own sting
  [I.SLAM - 0.07, "whoosh-fast-hard", -17, { duck: 2 }], [I.SLAM, "impact-heavy-hard", -10, { duck: 1 }], [I.SLAM, "cinematic-slam-massive", -13, { len: 1.6, duck: 1 }], [I.SLAM, "mechanical-latch-heavy", -16, { duck: 1 }], [I.SLAM + 0.2, "impact-heavy-firm", -13, { duck: 1 }], [I.SLAM + 0.36, "whoosh-fast-medium", -20], [I.SLAM + 0.36, "pop-large-in", -17],
  [I.SLAM + 0.56, "impact-heavy-hard", -12], [I.SLAM + 0.56, "cinematic-metal-big", -19, { len: 1.2 }], [I.SLAM + 0.84, "sting-bold-short", -15], [I.SLAM + 0.84, "click-clip-firm", -18], [I.SLAM + 0.94, "pop-small-in", -22], [I.SLAM + 1.08, "pop-medium-bubble", -19], [I.NAME, "pop-medium-in", -21],
  [I.OPEN + 0.02, "mechanical-latch-heavy", -17], [I.OPEN + 0.24, "whoosh-medium-hard", -18],
  // both teams are right: the seesaw tips, tips back, and comes level
  [O.TEAMS - 0.02, "foley-wood-touch", -20], [O.ARE, "tone-step-2", -22], [O.RIGHT + 0.04, "tone-step-5", -22], [O.RIGHT + 0.1, "impact-medium-firm", -20],
  // the party comes too late: the candles are blown out, the numbers topple. Behind the wall the gears turn, and stop
  [O.AI, "whoosh-medium-hard", -20], [O.AI + 0.3, "impact-light-firm", -23], [O.WASNT + 0.06, "whoosh-medium-soft", -16], ...row(O.WASNT + 0.14, 0.045, 4, "pop-small-out", -23), [O.WASNT + 0.18, "appear-poof", -21], ...row(O.Y22 + 0.39, 0.075, 4, "impact-medium-firm", -21, 0.5), [O.Y22 + 0.66, "impact-heavy-soft", -16],
  [O.THEY + 0.18, "pop-medium-out", -21], [O.THEY + 0.55, "whoosh-slow-medium", -20], ...row(O.THEY + 0.85, 0.48, 4, "mechanical-ratchet-heavy", -27), ...row(O.WORK, 0.14, 3, "pop-medium-in", -23), [O.BUT + 0.02, "mechanical-latch-heavy", -16], [O.BUT + 0.04, "digital-power-down", -22],
  ...row(O.BUT + 0.36, 0.31, 6, "foley-plastic-touch", -27), ...row(O.NOBODY, 0.1, 3, "pop-medium-bubble", -22), [O.TALK + 0.02, "pop-large-in", -18], [O.TALK + 0.04, "notification-failure-pluck", -19], [O.THEM + 0.02, "transform-deflate", -21],
  // the measure drops in. You climb on, and four lessons land on your head, each with its own sound
  [M.IN + 0.14, "whoosh-medium-medium", -21], [M.DROP - 0.13, "whoosh-fast-hard", -17, { duck: 4 }], [M.DROP, "impact-heavy-hard", -11, { duck: 2 }], [M.DROP, "impact-deep-hard", -14, { duck: 2 }], [M.DROP, "cinematic-drum-big", -16, { duck: 4 }], [M.DROP + 0.08, "mechanical-ratchet-light", -23], [M.LEARN, "impact-medium-firm", -18], [M.LEARN, "mechanical-latch-light", -19],
  ...M.HIT.flatMap((t, i) => [[t - 0.1, "whoosh-fast-medium", -23], [t, "impact-heavy-firm", -16 + 0.7 * i], [t + 0.01, "data-number-land", -20 + 0.5 * i]]), [M.HIT[0] + 0.03, "foley-card-touch", -18], [M.HIT[1] + 0.03, "click-button-firm", -19], [M.HIT[2] + 0.02, "keyboard-typing-quick-short", -23, { len: 0.38 }], ...row(M.HIT[3] + 0.1, 0.1, 4, "data-tick", -22),
  [M.FOUR + 0.02, "impact-heavy-soft", -17], [M.FOUR + 0.1, "mechanical-ratchet-light", -24],
  // you slip out from under it, the four fall flat, and a friend says hey. The needle drops: zero, right after the word
  [M.SLIP, "zip-out-hard", -18], [M.SLIP + 0.09, "impact-heavy-firm", -14, { duck: 5 }], [M.SLIP + 0.24, "whoosh-medium-medium", -20], [M.SLIP + 0.52, "pop-large-bubble", -18], [M.SLIP + 0.52, "move-spring", -25, { len: 0.6 }], [M.LIKE, "notification-message-out-clear", -18], [M.FRIEND, "notification-message-in-clear", -17],
  [M.ZERO, "reverse-whoosh-medium-strong", -19, { stop: 1 }], [M.ZERO + 0.42, "impact-heavy-hard", -12, { duck: 2 }], [M.ZERO + 0.42, "boom-hit-medium", -15, { duck: 3 }], [M.ZERO + 0.42, "sting-bright-short", -14, { duck: 4 }], [M.ZERO + 0.43, "appear-burst", -18], [M.GO + 0.34, "whoosh-slow-hard", -18],
  // one, four, now: three voices, each bigger
  [K.ONE, "pop-small-bubble", -19], [K.FOUR, "pop-medium-bubble", -20], [K.NOW, "pop-large-bubble", -18], [K.GO + 0.66, "impact-light-firm", -23],
  // the rally over 2022, then the answer: talking both ways, with a warm chord under the word
  [K.THATS - 0.02, "whoosh-medium-hard", -20], ...[0.12, 0.52, 0.94, 1.36].flatMap((d, i) => [[K.THATS + d, "foley-wood-touch", -19], [K.THATS + d, i % 2 ? "pop-medium-out" : "pop-medium-in", -22]]), [K.Y22 + 0.02, "impact-heavy-firm", -18], ...row(K.Y22 + 0.07, 0.05, 3, "impact-light-firm", -25),
  [K.COMM + 0.02, "pop-large-bubble", -19], [K.COMM + 0.04, "sting-warm-short", -17, { duck: 9 }], [K.COMM + 0.06, "appear-burst", -22], [K.COMM + 0.1, "shimmer-medium-soft", -25],
  // the podium wavers while the coin spins. New AI goes up, the coin lands on your tip, and the cup comes down after the word
  [W.IN + 0.14, "whoosh-medium-medium", -21], [W.NEW + 0.3, "money-coin-spin", -22], [W.NEW, "transform-grow", -21], [W.NEW + 0.3, "impact-light-hard", -22], [W.AI - 0.14, "whoosh-fast-hard", -18], [W.AI, "impact-heavy-hard", -12, { duck: 2 }], [W.AI, "foley-glass-touch", -18, { duck: 2 }], [W.AI, "celebration-popper", -15, { duck: 3 }], [W.AI + 0.04, "notification-success-fanfare", -14, { duck: 3 }], [W.AI + 0.2, "celebration-confetti", -25],
  // SUPERPOWER bursts out of the ground. Claude pushes in one more letter, it clicks, and turns once: plural
  [W.TOLD + 0.02, "whoosh-medium-hard", -19], [W.SUPER, "whoosh-fast-hard", -20], [W.SUPER + 0.12, "impact-heavy-hard", -14], [W.SUPER + 0.12, "cinematic-slam-big", -17], [W.ESS - 0.6, "foley-wood-slide", -17, { duck: 6 }], [W.ESS, "mechanical-latch-heavy", -13, { duck: 1 }], [W.ESS, "impact-heavy-firm", -13, { duck: 1 }], ...row(W.ESS + 0.09, 0.07, 4, "impact-light-firm", -22, -1.2),
  [W.PLUR, "appear-flip-quick", -18], [W.PLUR + 0.05, "pop-large-in", -17], [W.PLUR + 0.3, "tone-ding-high", -21],
  // the canvas: grab, drag, let go, three times. Each bubble says hello when it sits
  [N.IN + 0.12, "whoosh-medium-hard", -20], ...N.DRAG.flatMap(([a, b], i) => [[a, "click-mouse-firm", -19], [b, "click-snap-firm", -21], [b + 0.02, i === 1 ? "notification-message-out-soft" : "notification-message-in-soft", -22]]), [N.JOB, "pop-medium-in", -20], [N.WORK + 0.03, "click-mouse-firm", -21], [N.WORK + 0.04, "notification-success-soft", -17],
  // it flips over: five steps to open one app, one key for each. The parents: ?
  [N.FLIP + 0.19, "whoosh-medium-hard", -18], [N.FLIP + 0.3, "props-page-turn", -20], [N.FLIP + 0.5, "impact-light-firm", -22], ...row(N.FLIP + 0.54, 0.08, 2, "pop-small-in", -22), ...N.STEP.flatMap((t, i) => [[t + 0.02, "keyboard-space-firm", -20], [t + 0.05, i === 3 ? "notification-failure-knock" : "writing-pen-tick", i === 3 ? -21 : -24]]), ...row(N.WA + 0.06, 0.12, 2, "notification-failure-pluck", -20),
  // the lessons blow away at the lens. 1.2 lands, the parents get a voice note and nobody told them how
  [N.GUST + 0.2, "whoosh-slow-hard", -17], ...row(N.GUST + 0.06, 0.09, 3, "props-page-turn", -21), [N.ROUND2 + 0.03, "impact-heavy-hard", -13], [N.ROUND2 + 0.03, "cinematic-drum-big", -16], ...row(N.WHY + 0.42, 0.12, 2, "impact-light-firm", -23), ...row(N.NOBODY, 0.08, 2, "pop-medium-in", -22), [N.VOICE, "notification-message-in-clear", -16], [N.VOICE, "pop-large-bubble", -18], [N.NOTES + 0.05, "pop-large-in", -21],
  // the button comes up with everybody behind it, and you press it
  [N.GO + 0.16, "whoosh-medium-hard", -18], [N.GO + 0.4, "impact-heavy-firm", -14], [N.GO + 0.4, "impact-deep-firm", -17], ...tones(N.GO + 0.42, 0.07, [1, 3, 5], -20), ...row(N.GO + 0.42, 0.07, 3, "pop-medium-in", -20), [N.PRESS, "click-mouse-firm", -12], [N.PRESS, "impact-heavy-hard", -13], [N.PRESS + 0.02, "celebration-popper", -15], [N.PRESS + 0.05, "sting-playful-short", -14], [N.PRESS + 0.1, "tone-ding-high", -18], [N.PRESS + 0.2, "celebration-confetti", -23],
];
