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
  ["maps1", "maps", "Superpower? | I predicted | your traffic | in 2018.", { gap: 0.12, hold: { 0: 0.22 } }],
  ["kb1", "kb", "I was | guessing | your next | word.", { gap: 0.18 }],
  ["yt1", "yt", "I picked | your next | video.", { gap: 0.18 }],
  ["maps2", "maps", "We were | AI first.", { gap: 0.3 }],
  ["kb2", "kb", "So why | do people | love you?", { gap: 0.3 }],
  ["stop", "me", "Stop.", { gap: 0.15, loud: 2, card: false }],
  ["me1", "me", "I'm | Chatriyan, | and both | teams | are right.", { gap: 1.7 }],
  ["me2", "me", "AI wasn't | born in | 2022.", { gap: 0.3 }],
  ["me3", "me", "They were AI, | working in the | background.", { gap: 0.25 }],
  ["me4", "me", "But nobody | ever talked | to them.", { gap: 0.3, loud: -1.5 }],
  ["me5", "me", "Today's | measure: | what you | must learn | first.", { gap: 0.45 }],
  ["kb3", "kb", "Learn our | menus, | buttons, | commands | and the | right order.", { gap: 0.2, hold: { 4: 0.06 } }],
  ["me6", "me", "That's | four things | to learn.", { gap: 0.3 }],
  ["gpt2", "gpt", "Just talk | to me | like a friend.", { gap: 0.35 }],
  ["zero", "me", "Zero.", { gap: 0.55, loud: 2 }],
  ["me7", "me", "You already | know how | to talk.", { gap: 0.55 }],
  ["me8", "me", "That's what | changed | in 2022: | communication.", { gap: 0.3, hold: { 4: 0.12 } }],
  ["win", "me", "Round 1.1 | goes to | New AI.", { gap: 0.5 }],
  ["gpt3", "gpt", "Told you. | Superpower.", { gap: 0.35, hold: { 1: 0.12 } }],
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

const J = (key, k, d = 0) => at(key, k) + d;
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
  [J("stop", 0, -0.02), null],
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
  [J("win", 0, -0.05), "ROUND " + ROUND, "NEW AI WINS", J("win", 5, 0.05)],
  [J("gpt3", 0, -0.05), "TOLD YOU", "SUPERPOWER", J("gpt3", 2, -0.02), { steps: [[J("claude2", 0, 1.02), "SUPERPOWERS"]] }],
  [J("me9", 0, -0.05), "DESIGN THE", "CONVERSATION", J("me9", 2, -0.05)],
  [J("kb4", 0, -0.05), "LESSONS", "FOR WHATSAPP", J("kb4", 7, -0.05)],
  [J("next", 0, -0.05), "NEXT ROUND", "VOICE NOTES", J("next", 6, -0.05)],
  [CTA() - 0.08, "DON'T MISS", "ROUND " + NEXT, CTA() + 0.3],
];
/** when the doors of the intro are shut: nothing lies over them */
export const DOORS = () => [J("stop", 0, -0.02), J("me1", 2, 0.12)];
/** flags on the progress line: [word, the moment it stands on, planted at, { row: 0 high, 1 low; open: 1 = an outlined question; side: -1 = hangs to the left; becomes: [when, word] }] */
export const FLAGS = () => [
  ["2022", J("gpt1", 4), J("gpt1", 4), { row: 0 }], ["2018", J("maps1", 6), J("maps1", 6), { row: 1 }], ["1.1", J("me1", 1), J("me1", 2, 0.45), { row: 1 }],
  ["WHY ?", J("me8", 5), J("kb2", 4), { row: 0, open: 1, side: -1, becomes: [J("me8", 5, 0.35), "TALK"] }], ["WHO WINS ?", J("win", 5), J("me1", 2, 0.6), { row: 1, open: 1, becomes: [J("win", 5, 0.2), "NEW AI"] }],
  ["MEASURE", J("me5", 1), J("me5", 1), { row: 1 }], [NEXT + " ?", DURATION - 0.6, J("next", 1), { row: 0, side: -1 }],
];

/** the whole mix sits this much lower in the render, so nothing clips; tools/finish.mjs brings it back up behind a limiter */
export const HEADROOM = -6;
export const SFX = [];
