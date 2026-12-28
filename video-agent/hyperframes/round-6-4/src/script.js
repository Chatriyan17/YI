// The one table behind the film: who says what, what the headline reads, which flags stand on the progress line, and what makes a sound.
// The words lead: every moment here and in the pictures is named by a word, so at("win", 2) is the second the third word of that line
// starts. Without recordings, tools/draft-timing.mjs estimates src/timing.js from the lines below; with recordings, tools/voices.mjs
// writes the real one over it and everything moves along.
// The parts marked STANDARD are the same in every round.
import { SPOKEN } from "./timing.js";

export const SERIES = "Design for AI", CHANNEL = "UXplained"; // the creator's names
export const TITLE = "Design for AI: passing notes"; // for the file only, no section number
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
  ["a1", "gpt", "Last day | of school. | No more | learning!", { gap: 0.4 }],
  ["a2", "kb", "But you | learned | my dog's | name!", { gap: 0.3 }],
  ["a3", "gpt", "Enter. | Good boy.", { gap: 0.45, hold: { 0: 0.2 } }],
  ["a4", "kb", "See? | It learns | from me!", { gap: 0.55 }],
  ["a5", "pc", "Or somebody | passed it | a note.", { gap: 0.5 }],
  // STANDARD: everybody freezes, the doors shut on "Stop.", and open on "I'm"
  ["stop", "me", "Stop.", { gap: 0.6, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan. | This is the | Design for AI | series, | on our | channel, | UXplained.", { gap: 1.7 }],
  ["b1", "me", "An AI | goes to | school once: | that's | training.", { gap: 0.75, hold: { 5: 0.2 } }],
  ["b2", "me", "On the | last day, | everything | it knows | freezes.", { gap: 0.55, hold: { 3: 0.15 } }],
  ["b3", "me", "After that | it only | answers: | inference. | While you talk, | it learns | nothing.", { gap: 1.05, hold: { 4: 0.1, 5: 0.35, 8: 0.2 } }],
  ["b4", "kb", "Then how | does it know | my dog?!", { gap: 0.55 }],
  ["c1", "pc", "Look under | the desk.", { gap: 0.55 }],
  ["c2", "me", "The app | takes notes, | and slips | them in | with every | new chat.", { gap: 0.8, hold: { 3: 0.35, 7: 0.2 } }],
  ["d1", "pc", "Writing | things down. | That's | my trick!", { gap: 0.95 }],
  ["win", "me", "Learned | from you: | zero. | Old AI | wins.", { gap: 0.5, hold: { 3: 0.95 } }],
  ["e1", "kb", "Wait. | What else | is in there?", { gap: 1.45, hold: { 0: 0.2 } }],
  ["l", "me", "Good question. | So design | the notes: | what's kept, | who can | see it, | how to | delete it.", { gap: 0.7, hold: { 1: 0.1, 5: 0.2, 7: 0.55, 11: 0.5 } }],
  ["f1", "kb", "Delete | the one | about my | crumbs!", { gap: 0.6 }],
  ["f2", "gpt", "What | crumbs?", { gap: 0.9 }],
  ["next", "me", "Next round: | a hotel | that | doesn't exist.", { gap: 0.95 }], // the last line is always called "next"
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
  hook: { BELL: 0.02, CAP: J("a1", 3, 0.05), KB: J("a2", 0, 0.05), DOG: J("a2", 4, 0.05), SIT: J("a3", 1, 0.05), JOY: [J("a4", 0, 0.05), J("a4", 2, 0.1), J("a4", 4, 0.1)], PC: J("a5", 0, 0.1), PEEK: J("a5", 5, 0.05), GONE: J("a5", 5, 0.62), STOP: J("stop", 0) },
  intro: { SLAM: J("stop", 0, 0.38), OPEN: J("me1", 0, -0.05) }, // STANDARD
  titles: { IN: J("me1", 0, -0.05), DESIGN: J("me1", 5), FORAI: J("me1", 6), UX: J("me1", 12), GO: J("b1", 0, -0.3) }, // STANDARD, but GO belongs to the line after me1
  // the library: books fly in, frost climbs and shuts on "freezes", then silence; four words are thrown at it and bounce off
  ice: { IN: J("b1", 0, -0.3), BOOKS: [J("b1", 1, -0.1), J("b1", 7, 0.1)], CARD: J("b1", 7, 0.12), CARD_OUT: J("b2", 0, 0), BELL: J("b2", 2, 0), FROST: J("b2", 4, -0.05), SHUT: J("b2", 7, 0.3), BACK: J("b3", 3, 0), INF: J("b3", 5, 0.05), INF_OUT: J("b3", 6, -0.1), THROW: [J("b3", 7, 0.0), J("b3", 9, -0.1), J("b3", 10, 0.05), J("b3", 11, 0.2)], ZERO: J("b3", 11, 0.45), KB: J("b4", 0, 0.02), KNOCK: [J("b4", 1, 0.1), J("b4", 3, 0), J("b4", 5, 0.1)], PC: J("c1", 0, 0.05) },
  // the hiding place: the curtain opens, the app picks the word up, writes it down, slips it up; a new chat, the same note again
  desk: { DIVE: J("c1", 1, 0.05), OPEN: J("c1", 3, 0.15), GRAB: J("c2", 1, 0.05), WRITE: J("c2", 3, 0.1), UP: J("c2", 5, 0.25), CHAT: J("c2", 9, 0.0), AGAIN: J("c2", 11, 0.4), OUT: J("d1", 0, -0.42) },
  trick: { IN: J("d1", 0, -0.42), PULL: J("d1", 0, 0.05), SHUT: J("win", 0, -0.1), ZERO: J("win", 3, 0.1), ONE: J("win", 3, 0.75) },
  verdict: { IN: J("win", 4, -0.35), WIN: J("win", 4, 0.1), FLIP: J("win", 6, 0.45), OUT: J("e1", 0, -0.35) }, // STANDARD: FLIP lands just after "wins"
  // the notes: Keyboard pulls them out like a scarf, they hang on the wall, then a switch, a window, a bin
  wall: { IN: J("e1", 0, -0.35), PULL: J("e1", 1, 0.05), TIGHT: J("e1", -1, 0.1), HANG: J("l", 3, 0.1), SWITCH: J("l", 6, 0.1), FLICK: J("l", 7, 0.35), WINDOW: J("l", 8, 0.1), BLIND: J("l", 10, 0.2), BIN: J("l", 12, 0.05), LID: J("l", 14, 0.1), TIP: J("f1", 0, 0.1), TAKE: J("f1", 3, 0.0), IN_BIN: J("f1", 5, 0.45), ASK: J("f2", 0, 0), LAST: J("f2", -1, 0.35) },
  hotel: { IN: J("next", 0, -0.3), DOOR: J("next", 3, 0.15), SWAY: J("next", 5, 0) },
  button: { GO: CTA0, PRESS: CTA0 + 1.05 }, // STANDARD
};
const { hook: H, intro: I, titles: C, ice: B, desk: D, trick: K, verdict: V, wall: W, hotel: Q, button: N } = CUE;
/** The headline: [from, first line, second line, when the second line slides in, options]. steps = [[when, words]]: the second line changes. null clears the space. */
export const HEADS = () => [
  [0, "NO MORE", "LEARNING", -1],
  [J("a2", 0, -0.05), "BUT IT KNOWS", "MY DOG", J("a2", 3, -0.05)],
  [J("a4", 0, -0.05), "IT LEARNS", "FROM ME", J("a4", 3, -0.05)],
  [J("a5", 0, -0.05), "OR SOMEBODY", "PASSED A NOTE", J("a5", 2, -0.05)],
  // STANDARD
  [I.SLAM - 0.08, null],
  [J("me1", 1, -0.05), "CHATRIYAN", "DESIGN FOR AI", C.DESIGN - 0.05, { steps: [[C.UX - 0.05, "ON UXPLAINED"]] }],
  [J("b1", 0, -0.05), "SCHOOL", "ONLY ONCE", J("b1", 5, -0.05), { steps: [[J("b1", 7, -0.05), "= TRAINING"]] }],
  [J("b2", 0, -0.05), "LAST DAY", "ALL FREEZES", J("b2", 4, -0.05)],
  [J("b3", 0, -0.05), "AFTER THAT", "ONLY ANSWERS", J("b3", 3, -0.05), { steps: [[J("b3", 5, -0.05), "= INFERENCE"]] }],
  [J("b3", 6, -0.05), "YOU TALK", "IT LEARNS 0", J("b3", 10, -0.05)],
  [J("b4", 0, -0.05), "THEN HOW", "MY DOG ?!", J("b4", 5, -0.05)],
  [J("c1", 0, -0.05), "LOOK UNDER", "THE DESK", J("c1", 2, -0.05)],
  [J("c2", 0, -0.05), "THE APP", "TAKES NOTES", J("c2", 2, -0.05), { steps: [[J("c2", 5, -0.05), "SLIPS THEM IN"], [J("c2", 9, -0.05), "EVERY NEW CHAT"]] }],
  [J("d1", 0, -0.05), "WRITE IT DOWN", "OLD TRICK", J("d1", 3, -0.05)],
  [J("win", 0, -0.05), "FROM YOU", "0 LEARNED", J("win", 3, -0.05), { steps: [[K.ONE - 0.05, "1 WRITTEN DOWN"]] }],
  [J("win", 4, -0.05), "THIS ROUND", "OLD AI WINS", J("win", 6, -0.03)],
  [J("e1", 0, -0.05), "WHAT ELSE", "IS IN THERE ?", J("e1", 3, -0.05)],
  [J("l", 0, -0.05), "SO DESIGN", "THE NOTES", J("l", 4, -0.05)],
  [J("l", 6, -0.05), "1 CHOOSE", "WHAT'S KEPT", J("l", 7, -0.05)],
  [J("l", 8, -0.05), "2 SHOW", "WHO CAN SEE", J("l", 10, -0.05)],
  [J("l", 12, -0.05), "3 DELETE", "ANY NOTE", J("l", 14, -0.05)],
  [J("f1", 0, -0.05), "DELETE", "MY CRUMBS", J("f1", 4, -0.05)],
  [J("f2", 0, -0.05), "WHAT", "CRUMBS ?", J("f2", 1, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "A HOTEL", J("next", 3, -0.05), { steps: [[J("next", 5, -0.05), "NOT REAL"]] }],
  // STANDARD
  [CTA() - 0.08, "DON'T MISS", "THE NEXT ROUND", CTA() + 0.3],
];
/** a veil of sand behind the headline, for sets that stand taller than it */
export const VEIL = () => [[H.DOG - 0.45, I.SLAM - 0.02]];
/** STANDARD: when the doors of the intro are shut, nothing lies over them */
export const DOORS = () => [I.SLAM - 0.14, I.OPEN + 0.12];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["WHO TOLD IT ?", D.UP, J("a5", 1), { row: 0, open: 1, side: -1, becomes: [D.UP + 0.2, "THE APP'S NOTE"] }],
  ["WHO WINS ?", V.FLIP, C.UX, { row: 1, open: 1, side: -1, becomes: [V.FLIP + 0.2, "OLD AI"] }],
  ["3 TOOLS", W.LID, W.LID, { row: 0, side: -1 }], ["NEXT ?", DURATION - 0.6, J("next", 0), { row: 1, side: -1 }],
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
  // the classroom: the bell, the cap, Keyboard and the dog, the corner of a note
  [H.BELL, "time-alarm", -21, { len: 1.0 }], [H.CAP - 0.75, "whoosh-medium-medium", -21], [H.CAP, "impact-light-firm", -19], [H.CAP + 0.03, "foley-fabric-touch", -20], [H.KB, "impact-medium-firm", -17], ...row(H.DOG - 0.5, 0.13, 4, "impact-light-soft", -23), [H.DOG, "tone-ding-high", -22],
  [J("a3", 0, 0.02), "mechanical-ratchet-light", -19], [H.SIT, "impact-light-soft", -19], ...row(H.SIT + 0.15, 0.16, 4, "swish-soft", -25), ...H.JOY.map((t, i) => [t + 0.34, "impact-light-firm", -20 + i]), [H.PC, "impact-heavy-firm", -16], [H.PEEK, "foley-paper-slide", -15], [H.GONE, "foley-paper-touch", -18], [H.GONE + 0.02, "zip-in-soft", -23],
  // the library: books, the bell, frost, silence; the words bounce off
  ...row(B.BOOKS[0] + 0.1, (B.BOOKS[1] - B.BOOKS[0]) / 9, 9, "props-book-close", -21, 0.4), [B.CARD, "foley-card-slide", -18], [B.CARD + 0.02, "sting-minimal-short", -20], [B.BELL, "props-shop-bell", -18, { len: 0.7 }],
  [B.FROST, "shimmer-medium-bright", -18], [B.FROST + 0.05, "riser-1s-soft", -22, { stop: B.SHUT - B.FROST - 0.05 }], ...row(B.FROST + 0.2, 0.17, 4, "foley-glass-touch", -21, 1), ...hit(B.SHUT, -13, { duck: 2 }), [B.SHUT, "foley-glass-touch", -13],
  [B.BACK, "foley-card-slide", -20], [B.INF, "writing-highlighter", -17], ...B.THROW.flatMap((t, i) => [[t - 0.22, "swish-medium", -21], [t, "foley-glass-touch", -15], [t + 0.01, "impact-medium-firm", -17], [t + 0.42, "impact-light-hard", -19 - i]]), [B.ZERO, "notification-failure-pluck", -18],
  [B.KB, "impact-medium-firm", -18], ...B.KNOCK.flatMap((t) => [[t, "impact-light-hard", -16], [t + 0.12, "impact-light-hard", -18]]), [B.PC, "impact-heavy-firm", -16],
  // under the desk
  [D.DIVE, "whoosh-slow-medium", -20], [D.OPEN, "foley-fabric-slide", -15], [D.OPEN + 0.25, "pop-medium-bubble", -18], [D.GRAB, "mechanical-latch-light", -16], [D.WRITE, "writing-marker-write", -15, { len: 0.55 }], [D.UP, "foley-paper-slide", -15], [D.UP + 0.25, "tone-ding-mid", -20], [D.CHAT, "appear-flip-quick", -16], [D.CHAT + 0.02, "digital-blip-clear", -20], [D.AGAIN, "foley-paper-slide", -15], [D.AGAIN + 0.25, "tone-ding-mid", -19],
  // the drawer, the two counters
  [K.PULL, "mechanical-slider-heavy", -15], ...row(K.PULL + 0.35, 0.12, 6, "foley-card-touch", -20), [K.SHUT + 0.05, "mechanical-slider-heavy", -18], [K.SHUT + 0.38, "impact-heavy-firm", -16], [K.ZERO, "impact-heavy-hard", -15], [K.ZERO + 0.02, "notification-failure-pluck", -19], [K.ONE, "impact-heavy-hard", -14], [K.ONE + 0.02, "notification-success-ding-ding", -18],
  // the notes: pulled out, hung up, a switch, a window, a bin
  ...row(W.PULL, 0.2, 4, "foley-paper-slide", -18, 0.7), [W.TIGHT, "move-spring", -21], ...row(W.HANG, 0.09, 4, "impact-light-firm", -18), [W.SWITCH, "impact-medium-hard", -16], [W.FLICK, "click-toggle-on-firm", -13], [W.WINDOW, "impact-medium-hard", -16], [W.BLIND, "props-zip", -15], [W.BIN, "impact-heavy-firm", -16], [W.LID, "impact-light-hard", -16],
  [W.TIP, "whoosh-medium-medium", -20], ...row(W.TIP + 0.4, 0.09, 8, "data-tick", -20), [W.TAKE, "foley-paper-touch", -17], [W.IN_BIN - 0.3, "swish-hard", -20], [W.IN_BIN, "impact-medium-firm", -15], [W.IN_BIN + 0.05, "notification-success-soft", -19], [W.ASK, "mechanical-ratchet-light", -18], [W.LAST, "data-tick", -14], [W.LAST + 0.02, "tone-ding-high", -21],
  // the hotel
  [Q.IN + 0.3, "whoosh-slow-hard", -20], [Q.DOOR, "sting-warm-short", -19], [Q.SWAY, "foley-wood-slide", -17],
  ...DOOR_SOUNDS, ...TITLE_SOUNDS, ...VERDICT_SOUNDS, ...BUTTON_SOUNDS,
];
