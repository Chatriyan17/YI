// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: the thing for the thing"; // for the file only, no section number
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
  ["a1", "kb", "My kitchen! | It drips! | I need the... | thing!", { gap: 0.3, hold: { 6: 0.25 } }],
  ["a2", "pc", "Part number?", { gap: 0.5 }],
  ["a3", "kb", "The ring thing! | For the | water thing!", { gap: 0.45 }],
  ["a4", "pc", "Part number.", { gap: 0.65 }],
  ["a5", "kb", "Does anybody | understand me?!", { gap: 0.6 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.5, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["q1", "me", "Box one: | five superpowers | that | understand you.", { gap: 0.8, hold: { 1: 0.15 } }],
  ["l1", "me", "One, | language: | say it | your way.", { gap: 0.95 }],
  ["l2", "kb", "The water thing | is crying!", { gap: 0.4 }],
  ["l3", "gpt", "Your tap | drips.", { gap: 0.75 }],
  ["i1", "me", "Two, | intent: | what do you | really want?", { gap: 0.7 }],
  ["i2", "gpt", "To sleep.", { gap: 0.8 }],
  ["m1", "me", "Three, | memory: | it keeps | what you said.", { gap: 1.0 }],
  ["m2", "gpt", "Kitchen. | Got it.", { gap: 0.75 }],
  ["s1", "me", "Four: | don't | explain it. | Show it.", { gap: 0.65, hold: { 0: 0.2, 3: 0.2 } }],
  ["s2", "gpt", "That's | a washer. | For kitchens, | usually | the small one.", { gap: 0.75, hold: { 2: 0.2 } }],
  ["y1", "yt", "Five is mine! | You watched | one tap video. | Here are | ten more.", { gap: 0.85, hold: { 7: 0.15 } }],
  ["win", "me", "Four to one. | New AI | wins.", { gap: 1.15, hold: { 2: 0.75 } }],
  ["les", "me", "So ask: | what may | people give | your product? | One exact word, | or whatever | they have?", { gap: 1.3, hold: { 7: 0.2, 10: 0.2 } }],
  ["found", "pc", "Part number | found!", { gap: 3.55 }],
  ["next", "me", "Next round: | a wedding. | And the ring | is stuck | in traffic.", { gap: 1.4, hold: { 3: 0.35 } }], // the last line is always called "next"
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
  hook: { DROP: J("a1", 1, 0.3), D2: J("a5", 1, 0.1), PAN: J("a2", 0, -0.42), PC: J("a2", 0, 0.02), RING: J("a3", 1, 0.02), WATER: J("a3", 5, 0.02), NO: J("a4", 0), BACK: J("a5", 0, -0.35), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("q1", 0, -0.42) }, // STANDARD, but GO belongs to the line after me1
  box: { IN: J("q1", 0, -0.42), BOX: J("q1", 0, 0.05), LID: J("q1", 1, 0.1), CARDS: J("q1", 2, 0.05), TERM: J("q1", 4, 0.02), GPT: J("q1", -1, 0.15) },
  lang: { ON: J("l1", 1, 0.02), OPEN: J("l1", 1, 0.25), SAY: J("l2", 0), FLY: J("l2", -1, -0.05), IN: J("l2", -1, 0.4), OUT: [0, 1, 2].map((k) => J("l3", k, 0.03)) },
  intent: { ON: J("i1", 1, 0.02), OPEN: J("i1", 1, 0.25), Q: J("i1", 2), PUSH: J("i1", 5, 0.1), IN: J("i1", -1, 0.3), PILLOW: J("i2", 1, 0.06), REST: J("i2", 1, 0.45) },
  memory: { ON: J("m1", 1, 0.02), OPEN: J("m1", 1, 0.25), RUN: J("m1", 2, -0.05), END: J("m2", 0, -0.12), LIT: J("m2", 0, 0.05) },
  photo: { ON: J("s1", 0, 0.02), OPEN: J("s1", 0, 0.2), PIC: J("s1", 1, 0.05), PUSH: J("s1", 4, -0.05), IN: J("s1", -1, 0.25), LENS: J("s2", 0), RING: J("s2", 2, 0.12), FOR: J("s2", 3), SMALL: J("s2", 7, 0.05), FLOAT: J("s2", -1, 0.4) },
  yt: { IN: J("y1", 0, 0.05), ON: J("y1", 2, 0.05), ONE: J("y1", 5), FAN: J("y1", 8) },
  gate: { OPEN: J("win", 0, 0.1), GO: J("win", 2, 0.1) },
  verdict: { IN: J("win", 3, -0.4), WIN: J("win", 3, 0.02), FLIP: J("win", 5, 0.45), OUT: J("les", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  lesson: { IN: J("les", 0, -0.4), WALK: J("les", 3), SLOT: J("les", 8), GATE: J("les", 11), OUT: J("les", -1, 0.55) },
  sleep: { IN: J("les", -1, 0.5), SWELL: J("les", -1, 1.0), HANG: J("found", 0, -1.7), BACK: J("found", 0, -1.25), LAND: J("found", 0, -0.05), PACK: J("found", 2, 0.05), WAKE: J("found", 2, 0.12), SLIP: J("found", -1, 0.25), OUT: J("next", 0, -0.3) },
  jam: { IN: J("next", 0, -0.3), GOLD: J("next", 3, 0.0), CATCH: J("next", 6, 0.02), WIDE: J("next", 8, -0.1) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, verdict: V, button: N, box: X, lang: A, intent: Q, memory: M, photo: P, yt: Y, gate: G, lesson: S, sleep: Z, jam: R } = CUE;
/** the light: 1 = night, 0 = day. Three in the morning, day for the host's titles behind the doors, night again. With every superpower a little more
 *  morning comes through the wall, and behind the gate it's day. For the last drop it gets dim once more, so that everybody can sleep */
export const NIGHT = "#A594BC", DIM = [0.06, 0.1, 0.24];
export function dusk(T) {
  const s = (a, b) => { const p = Math.min(1, Math.max(0, (T - a) / (b - a))); return p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2; };
  if (T < I.OPEN - 0.2) return 1 - s(I.SLAM + 0.2, I.SLAM + 0.5);
  if (T < S.IN) return s(C.GO - 0.1, C.GO + 0.4) * (1 - 0.1 * s(A.OPEN, A.OPEN + 0.5) - 0.1 * s(Q.OPEN, Q.OPEN + 0.5) - 0.12 * s(M.OPEN, M.OPEN + 0.5) - 0.13 * s(P.OPEN, P.OPEN + 0.5) - 0.55 * s(G.OPEN, G.OPEN + 0.9));
  return 0.8 * s(Z.IN - 0.05, Z.IN + 0.45) * (1 - s(Z.LAND, Z.LAND + 0.6));
}
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "MY KITCHEN !", "IT DRIPS !", J("a1", 2, -0.05)],
  [J("a1", 4, -0.05), "I NEED THE", "... THING !", J("a1", 7, -0.05)],
  [J("a2", 0, -0.05), "ONE WAY IN", "PART NUMBER", J("a2", 1, -0.05)],
  [J("a3", 0, -0.05), "RING THING ?", "WATER THING ?", J("a3", 5, -0.05)],
  [J("a4", 0, -0.05), "NO NUMBER", "NO WAY IN", J("a4", 1, -0.05)],
  [J("a5", 0, -0.05), "ANYBODY", "GET ME ?!", J("a5", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("q1", 0, -0.05), "5 POWERS", "GET YOU", J("q1", 5, -0.05)],
  [J("l1", 0, -0.05), "LANGUAGE", "YOUR WORDS", J("l1", 2, -0.05)],
  [J("l2", 0, -0.05), "IT'S CRYING !", "TAP DRIPS", A.OUT[1] - 0.05],
  [J("i1", 0, -0.05), "INTENT", "WHAT YOU WANT", J("i1", 5, -0.05)],
  [J("i2", 0, -0.05), "NOT A RING", "SLEEP !", J("i2", 1, -0.03)],
  [J("m1", 0, -0.05), "MEMORY", "WHAT YOU SAID", J("m1", 4, -0.05)],
  [J("m2", 0, -0.05), "KITCHEN", "GOT IT", J("m2", 1, -0.05)],
  [J("s1", 0, -0.05), "MULTIMODAL", "SHOW IT", J("s1", 4, -0.05)],
  [J("s2", 0, -0.05), "A WASHER", "THE SMALL ONE", J("s2", 6, -0.05)],
  [J("y1", 0, -0.05), "PERSONAL", "YOUTUBE'S", J("y1", 2, -0.05), { steps: [[J("y1", 8, -0.05), "10 MORE TAPS"]] }],
  [J("win", 0, -0.05), "4 TO 1", "NEW AI WINS", J("win", 5, -0.03)],
  [J("les", 0, -0.05), "WHAT MAY", "PEOPLE GIVE ?", J("les", 4, -0.05)],
  [J("les", 8, -0.05), "1 EXACT WORD", "OR ANYTHING ?", J("les", 11, -0.05)],
  [Z.IN + 0.2, "SHHH ...", "IT STOPPED", Z.BACK + 0.35],
  [J("found", 0, -0.05), "PART NUMBER", "FOUND !", J("found", 2, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "A WEDDING", J("next", 2, -0.05), { steps: [[J("next", 7, -0.05), "IN A JAM"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["1 WAY IN", H.PC, H.PC, { row: 0 }], ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "NEW AI 4:1"] }], ["SHOW IT", P.PUSH, P.PUSH, { row: 0, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 0, side: -1 }],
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
const splash = (t, v = -15) => [[t, "props-splash", v], [t, "impact-medium-soft", v - 3]], open = (t, v = -17) => [[t, "mechanical-slider-heavy", v], [t + 0.42, "mechanical-latch-heavy", v]];
export const SFX = [
  [0.02, "props-drip", -18], ...splash(H.DROP, -12), [H.DROP + 0.01, "impact-heavy-firm", -16], [H.DROP + 0.2, "notification-failure-wobble", -21],
  [H.PAN + 0.05, "whoosh-medium-medium", -20], [H.PC, "mechanical-latch-heavy", -17], [H.PC + 0.02, "digital-blip-clear", -21], [H.RING, "whoosh-fast-medium", -20], [H.RING + 0.3, "impact-heavy-firm", -15], ...splash(H.RING + 0.85, -19), [H.WATER, "whoosh-fast-medium", -20], [H.WATER + 0.3, "impact-heavy-firm", -14], ...splash(H.WATER + 0.85, -19), [H.NO, "notification-failure-knock", -17],
  [H.BACK, "whoosh-slow-medium", -21], ...splash(H.D2, -12), [H.D2 + 0.1, "transform-fill", -19],
  [X.BOX, "impact-heavy-firm", -15], ...splash(X.BOX + 0.02, -17), [X.LID, "props-box-open", -16], ...row(X.CARDS, 0.09, 5, "foley-card-touch", -17), ...tones(X.CARDS, 0.09, [1, 2, 3, 4, 5], -21), [X.TERM, "impact-medium-firm", -17], [X.GPT, "impact-medium-hard", -18],
  [A.ON, "notification-success-soft", -19], ...open(A.OPEN), [A.SAY, "pop-large-in", -18], [A.FLY, "whoosh-fast-hard", -18], [A.IN, "foley-card-slide", -16], ...A.OUT.map((t, i) => [t, "impact-heavy-firm", -17 + i]),
  [Q.ON, "notification-success-soft", -19], ...open(Q.OPEN), [Q.Q, "pop-large-bubble", -18], [Q.PUSH, "foley-wood-slide", -18], [Q.IN, "whoosh-fast-medium", -19], [Q.PILLOW - 0.3, "transform-stretch", -19], [Q.PILLOW, "impact-heavy-soft", -14], [Q.PILLOW + 0.02, "foley-fabric-touch", -15], [Q.REST, "faller-1s-soft", -21],
  [M.ON, "notification-success-soft", -19], ...open(M.OPEN), [M.RUN, "foley-paper-slide", -16], [M.RUN + 0.5, "foley-paper-slide", -17], [M.RUN + 1.0, "foley-paper-slide", -18], [M.END, "mechanical-latch-light", -18], [M.LIT, "tone-ding-high", -17],
  [P.ON, "notification-success-soft", -19], ...open(P.OPEN), [P.PIC, "impact-heavy-firm", -15], [P.PUSH, "foley-wood-slide", -17], [P.IN, "impact-medium-hard", -17], [P.LENS, "digital-scan-clear", -19], [P.LENS + 0.45, "click-snap-firm", -16], [P.RING, "impact-heavy-firm", -15], ...splash(P.RING + 0.01, -15), [P.SMALL, "tone-ding-mid", -18], [P.FLOAT, "move-spring", -19], ...splash(P.FLOAT + 0.35, -18),
  [Y.IN - 0.35, "whoosh-slow-hard", -18], ...splash(Y.IN, -15), [Y.ON, "notification-success-soft", -19], [Y.ONE, "click-button-firm", -17], ...row(Y.FAN, 0.06, 10, "foley-card-touch", -18),
  ...hit(G.OPEN, -14), [G.OPEN, "mechanical-slider-heavy", -13], [G.OPEN + 0.15, "props-splash", -12], [G.OPEN + 0.25, "transform-fill", -15], [G.GO, "whoosh-slow-hard", -16],
  [S.IN + 0.15, "whoosh-medium-hard", -20], [S.SLOT, "impact-medium-firm", -17], [S.SLOT + 0.3, "notification-failure-knock", -19], [S.GATE, "mechanical-latch-heavy", -16], [S.GATE + 0.1, "notification-success-warm", -19], ...row(S.GATE + 0.2, 0.17, 5, "impact-light-soft", -21),
  [Z.IN + 0.15, "whoosh-slow-soft", -22], [Z.SWELL, "transform-grow", -20], [Z.HANG, "props-drip", -24], [Z.LAND, "impact-heavy-hard", -11], [Z.LAND, "cinematic-drum-big", -15, { len: 1.1 }], [Z.PACK, "foley-paper-touch", -16], [Z.WAKE + 0.02, "notification-success-fanfare", -16], ...row(Z.WAKE, 0.05, 6, "keyboard-letter-firm", -18), [Z.SLIP, "pop-medium-out", -18],
  [R.IN, "money-coin-spin", -19], [R.GOLD, "shimmer-short-sparkle", -18], [R.CATCH, "impact-medium-firm", -15], [R.CATCH + 0.03, "tone-ding-high", -18], [R.WIDE, "whoosh-medium-medium", -19],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
