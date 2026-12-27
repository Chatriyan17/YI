// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD stay the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: seven commands"; // for the file only, no section number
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
  ["p1", "pc", "You've been | giving commands | all day.", { gap: 0.45 }],
  ["y1", "yt", "Commands? | People just | swipe me.", { gap: 0.3 }],
  ["p2", "pc", "Every swipe | is a | command.", { gap: 0.25 }],
  ["o1", "ppt", "Not me. | I have | buttons.", { gap: 0.45 }],
  ["p3", "pc", "Buttons are | commands in | nice clothes.", { gap: 0.3 }],
  ["g1", "gpt", "So you all | just obey?", { gap: 0.75 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.5, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["c1", "me", "Let's count | the commands | in one slide.", { gap: 0.75 }],
  ["c2", "ppt", "Layout. | Box. | Drag. | Colour. | Text. | Size. | Line it up.", { gap: 0.45, hold: { 0: 0.2, 1: 0.2, 2: 0.32, 3: 0.32, 4: 0.2, 5: 0.32 }, card: false }], // the blocks say it, larger than a caption could,
  ["c3", "me", "Seven commands. | How many | surprises?", { gap: 0.55, hold: { 1: 0.1 } }],
  ["z1", "pc", "Zero. | I do exactly | what I'm told.", { gap: 0.45, hold: { 0: 0.4 } }],
  ["z2", "gpt", "I would have | added a | sunset.", { gap: 0.5 }],
  ["z3", "me", "Nobody asked | for a sunset.", { gap: 1.15 }], // the silence after the sunset is the joke
  ["t1", "me", "That's | command based | interaction. | You decide | every step. | The computer | does exactly that, | nothing more.", { gap: 0.95, hold: { 3: 0.25, 7: 0.2 } }],
  ["win", "me", "Old AI | wins.", { gap: 0.6 }],
  ["v1", "pc", "Sixty years. | No surprises.", { gap: 0.95 }],
  ["m1", "me", "Menus, | buttons, | filters: | all lists | of commands. | Your job is | to make them | easy to find.", { gap: 0.6, hold: { 0: 0.1, 1: 0.1, 2: 2.0, 5: 0.25 } }], // you try the filter in the pause after "filters:"
  ["cl", "claude", "Seven commands | for one slide?", { gap: 0.8 }],
  ["next", "me", "Next round: | eight slides | from one sentence.", { gap: 0.6 }], // the last line is always called "next"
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
  hook: { SWIPES: [-0.35, J("p1", 1), J("p1", 3), J("y1", 0, 0.32), J("y1", 3, 0.05), J("p2", 0, 0.1), J("p2", 1, 0.1)], YT: J("y1", 0, -0.1), PRESS: J("y1", 2), SAY: J("p2", 4, 0.02), FLY: J("p2", -1, 0.02),
    PP: J("o1", 0, 0.08), KEYS: [0, 1, 2].map((k) => J("o1", 4, 0.05 + 0.13 * k)), PC: J("p3", 0), TURN: [J("p3", 2), J("p3", 2, 0.14), J("p3", 2, 0.28)], TIE: [0, 1, 2].map((k) => J("p3", 4, 0.02 + 0.13 * k)), G: J("g1", 0, 0.05), BOW: J("g1", 4, 0.02), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("c1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the wall: a slide, seven commands, a zero, a sunset
  wall: { IN: J("c1", 0, -0.3), SLIDE: J("c1", 0, 0.2), PP: J("c1", 3), HITS: [0, 1, 2, 3, 4, 5, 6].map((k) => J("c2", k, 0.1)), DONE: J("c2", -1, 0.15), WAVE: J("c3", 0), COIN: J("c3", 2, -0.05), ASK: J("c3", 4), FLY: J("c3", -1, 0.02),
    ZERO: J("z1", 0, 0.1), TOLD: J("z1", 5), BACK: J("z1", -1, 0.05), G: J("z2", 0, 0.05), SUN: J("z2", 5, 0.3), HOST: J("z3", 0, -0.12), FLICK: J("z3", 4, 0.12), OUT: J("t1", 0, -0.42) },
  steps: { IN: J("t1", 0, -0.42), CARD: J("t1", 1, 0.05), YOU: [J("t1", 4, 0.1), J("t1", 5, 0.12), J("t1", 6, 0.12)], PC: [J("t1", 8, 0.05), J("t1", 9, 0.15), J("t1", 10, 0.12)], MORE: J("t1", 11), OUT: J("win", 0, -0.35) },
  verdict: { IN: J("win", 0, -0.35), WIN: J("win", 0, 0.1), FLIP: J("win", 2, 0.45), OUT: J("m1", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  lists: { IN: J("m1", 0, -0.35), LAND: [J("m1", 0, 0.12), J("m1", 1, 0.1), J("m1", 2, 0.1)], DEMO: J("m1", 2, 0.5), TICK: J("m1", 2, 1.05), PULL: J("m1", 2, 1.8), CUT: J("m1", 2, 2.1), ALL: J("m1", 3), CMD: J("m1", 6), JOB: J("m1", 7), OPEN: J("m1", 13, 0.1), FIND: J("m1", 15, 0.02), OUT: J("cl", 0, -0.4) },
  next: { IN: J("cl", 0, -0.4), CL: J("cl", 0, 0.1), READ: J("cl", 1), SHRUG: J("cl", 4), BUB: J("next", 0, 0.05), SLIDES: J("next", 2, 0.05), SENT: J("next", 6, 0.05) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, wall: S, steps: T, verdict: V, lists: M, next: X, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "ALL DAY YOU", "GIVE COMMANDS", J("p1", 2, -0.05)],
  [J("y1", 0, -0.05), "THIS IS", "JUST A SWIPE", J("y1", 3, -0.05)],
  [J("p2", 0, -0.05), "1 SWIPE", "1 COMMAND", J("p2", 4, -0.05)],
  [J("o1", 0, -0.05), "NOT ME", "I HAVE BUTTONS", J("o1", 4, -0.05)],
  [J("p3", 0, -0.05), "COMMANDS IN", "NICE CLOTHES", J("p3", 4, -0.05)],
  [J("g1", 0, -0.05), "SO YOU", "JUST OBEY ?", J("g1", 3, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("c1", 0, -0.05), "1 SLIDE", "HOW MANY ?", J("c1", 3, -0.05)],
  [J("c2", 0, -0.05), "COMMANDS", "1", S.HITS[0], { steps: S.HITS.slice(1).map((t, i) => [t, String(i + 2)]) }],
  [J("c3", 0, -0.05), "7 COMMANDS", "SURPRISES ?", J("c3", 4, -0.05)],
  [J("z1", 0, -0.05), "SURPRISES", "0", S.ZERO],
  [J("z2", 0, -0.05), "HOW ABOUT", "A SUNSET ?", J("z2", 5, 0.1)],
  [J("z3", 0, -0.05), "NOBODY", "ASKED", J("z3", 1, -0.05)],
  [J("t1", 0, -0.05), "THIS HAS", "A NAME", J("t1", 1, -0.05)],
  [J("t1", 3, -0.05), "YOU DECIDE", "EVERY STEP", J("t1", 5, -0.05)],
  [J("t1", 7, -0.05), "IT DOES", "EXACTLY THAT", J("t1", 10, -0.05), { steps: [[T.MORE - 0.05, "NOTHING MORE"]] }],
  [J("win", 0, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 2, -0.03)],
  [J("v1", 0, -0.05), "60 YEARS", "NO SURPRISES", J("v1", 2, -0.05)],
  [J("m1", 0, -0.05), "THREE", "LISTS", J("m1", 2, -0.05)],
  [M.DEMO + 0.1, "1 TAP", "1 RESULT", M.TICK],
  [J("m1", 3, -0.05), "ALL LISTS", "OF COMMANDS", J("m1", 6, -0.05)],
  [J("m1", 7, -0.05), "MAKE THEM", "EASY TO FIND", J("m1", 13, -0.05)],
  [J("cl", 0, -0.05), "7 COMMANDS", "FOR 1 SLIDE ?", J("cl", 3, -0.05)],
  [J("next", 0, -0.05), "8 SLIDES", "1 SENTENCE", J("next", 5, -0.05)],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["COMMAND", H.SAY, H.SAY, { row: 0 }], ["SURPRISES ?", S.ZERO, J("c3", 4), { row: 1, open: 1, becomes: [S.ZERO + 0.1, "0 SURPRISES"] }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 0, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI"] }], ["EASY TO FIND", M.FIND, M.FIND, { row: 1, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
  ...H.SWIPES.slice(1).flatMap((t, i) => [[t, "swipe-fast-firm", -18], [t + 0.36, "impact-medium-firm", -19 + (i > 3 ? 1 : 0)]]), [H.YT, "impact-medium-firm", -18], [H.PRESS, "click-button-firm", -18], [H.SAY, "impact-heavy-hard", -15],
  [H.FLY, "whoosh-medium-hard", -19], ...hit(H.PP, -14), ...H.KEYS.map((t, i) => [t, "keyboard-space-firm", -17 + i]), [H.PC, "impact-medium-firm", -19], ...H.TURN.map((t) => [t + 0.12, "mechanical-latch-light", -19]), ...H.TIE.map((t, i) => [t, "pop-medium-in", -18 + i]), [H.TIE[2] + 0.15, "shimmer-short-sparkle", -21],
  [H.G - 0.2, "whoosh-fast-hard", -18], ...hit(H.G, -14), [H.BOW + 0.06, "foley-wood-slide", -19],
  [S.SLIDE, "impact-deep-firm", -14], [S.SLIDE, "impact-heavy-firm", -15], [S.PP, "impact-heavy-firm", -17],
  ...S.HITS.flatMap((t, i) => [[t, "impact-heavy-hard", -14 + 0.4 * i, { duck: 1 }], [t + 0.02, "tone-step-" + (1 + Math.min(4, i)), -20]]), [S.HITS[0] + 0.12, "writing-marker-draw", -23, { len: 0.5 }], [S.HITS[1] + 0.1, "pop-large-in", -19], [S.HITS[2] + 0.1, "transform-stretch", -18], [S.HITS[3] + 0.1, "transform-fill", -17, { len: 0.8 }], [S.HITS[4] + 0.1, "keyboard-typing-quick-short", -19, { len: 0.45 }], [S.HITS[5] + 0.1, "transform-grow", -18, { len: 0.6 }], [S.HITS[6] + 0.42, "click-snap-firm", -14], [S.HITS[6] + 0.46, "notification-success-ding-ding", -18],
  [S.COIN, "money-coin-drop", -19], [S.FLY, "whoosh-medium-hard", -19], ...hit(S.ZERO, -12, { duck: 1 }), [S.ZERO, "cinematic-slam-big", -17, { len: 1.2 }], [S.BACK + 0.05, "whoosh-medium-medium", -20], [S.G, "impact-heavy-firm", -16], [S.SUN - 0.5, "whoosh-slow-medium", -19], [S.SUN, "impact-heavy-hard", -14], [S.SUN + 0.05, "shimmer-medium-bright", -18], [S.HOST, "money-coin-spin", -22, { len: 0.9 }], [S.FLICK, "click-snap-firm", -13], [S.FLICK, "impact-heavy-hard", -14], [S.FLICK + 0.08, "faller-1s-soft", -19],
  [T.CARD, "foley-card-slide", -18], [T.CARD + 0.05, "impact-medium-firm", -18], ...T.YOU.flatMap((t, i) => [[t, "impact-light-hard", -18], [t, "tone-step-" + (i + 1), -19]]), ...T.PC.flatMap((t, i) => [[t, "impact-heavy-firm", -16], [t, "tone-step-" + (i + 1), -21]]), ...row(T.MORE + 0.3, 0.42, 2, "digital-blip-subtle", -22),
  ...M.LAND.map((t) => [t, "impact-heavy-firm", -16]), [M.TICK, "click-toggle-on-firm", -14], [M.TICK + 0.06, "data-decrease-short", -18], [M.TICK + 0.12, "whoosh-fast-medium", -22], [M.PULL, "mechanical-slider-light", -17], [M.CUT, "data-number-land", -17], [M.ALL + 0.1, "whoosh-medium-medium", -20], [M.CMD, "pop-large-in", -19], [M.OPEN, "click-mouse-firm", -14], [M.OPEN + 0.08, "appear-burst", -18, { len: 0.8 }], ...row(M.OPEN + 0.12, 0.07, 4, "pop-small-in", -20), [M.FIND, "notification-success-chime", -18],
  [X.CL, "impact-medium-firm", -18], ...row(X.READ, 0.11, 7, "data-tick", -20), [X.SHRUG + 0.05, "notification-failure-pluck", -20], [X.BUB, "pop-large-bubble", -16], ...row(X.SLIDES, 0.06, 8, "foley-card-touch", -18, 0.3), [X.SLIDES, "whoosh-medium-medium", -20], [X.SENT, "notification-success-sparkle", -18],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
