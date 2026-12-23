// The one table behind everything that is not a picture: who says what and when, and what makes a sound.
// Times are script seconds. When the voiceover arrives, put its real times in VOICE and rebuild:
// pictures, captions and sounds all move together.
export const DURATION = 65;

/** [script second, voiceover second] pairs, in order. Empty = play as scripted. */
export const VOICE = [];
export const toFilm = (t) => map(t, 0, 1);
export const toScript = (t) => map(t, 1, 0);
function map(t, a, b) {
  if (!VOICE.length) return t;
  const P = [[0, 0], ...VOICE];
  for (let i = 1; i < P.length; i += 1) if (t <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + ((q[b] - p[b]) * (t - p[a])) / (q[a] - p[a] || 1); }
  const l = P[P.length - 1]; return l[b] + (t - l[a]);
}

const OLD = "old", NEW = "new", REF = "ref";
export const WHO = { gpt: ["ChatGPT", NEW], claude: ["Claude", NEW], maps: ["Google Maps", OLD], kb: ["Keyboard", OLD], yt: ["YouTube", OLD], me: ["Chatriyan", REF] };

/** start, end, who, text ("/" = line break), optional start time of single words {word index: second} */
export const CUES = [
  [0.12, 2.9, "gpt", "I'm the superpower / of 2022.", { 0: 0.3 }],
  [2.95, 4.72, "claude", "And I showed up / right after."],
  [5.15, 7.7, "maps", "Superpower? I predicted / your traffic in 2018."],
  [7.85, 10.1, "kb", "I was guessing / your next word."],
  [10.35, 12.9, "yt", "I picked / your next video."],
  [13.3, 15.3, "maps", "We were AI first."],
  [15.4, 17.86, "kb", "So why do people / love you?"],
  [20.35, 22.9, "me", "I'm Chatriyan, and both / teams are right."],
  [23.1, 24.6, "me", "AI wasn't born / in 2022."],
  [24.65, 27.05, "me", "They were AI, working / in the background."],
  [27.1, 28.62, "me", "But nobody ever / talked to them."],
  [31.15, 33.2, "me", "Today's measure: / what you must learn first."],
  [33.25, 35.0, "kb", "Learn our menus, / buttons, commands", { 2: 33.42, 3: 33.98, 4: 34.54 }],
  [35.05, 36.35, "kb", "and the right order."],
  [36.5, 37.95, "me", "That's four things / to learn.", { 0: 36.45, 1: 36.55 }],
  [38.1, 39.95, "gpt", "Just talk to me / like a friend."],
  [40.02, 42.95, "me", "Zero. You already / know how to talk.", { 0: 40.05, 1: 41.3 }],
  [43.05, 45.55, "me", "That's what changed / in 2022: communication.", { 5: 43.95 }],
  [45.9, 47.35, "me", "Round 1.1 goes / to New AI.", { 4: 46.6 }],
  [47.5, 48.95, "gpt", "Told you. / Superpower.", { 2: 47.95 }],
  [49.1, 50.95, "claude", "Superpowers. / Plural.", { 1: 50.0 }],
  [51.1, 52.5, "me", "Designing / that conversation"],
  [52.55, 53.95, "me", "is now a / designer's job."],
  [54.1, 55.6, "kb", "Your parents / needed lessons"],
  [55.65, 57.35, "kb", "just to open / WhatsApp."],
  [57.65, 60.4, "me", "Next round: why nobody / taught them voice notes."],
];

/** at, file, volume, optional seconds to skip into the file, optional length */
export const SFX = [
  // 01
  [0.02, "riser", 0.5, 8.62, 1.4], [1.42, "impact-bass-1", 0.95], [1.88, "whoosh-short", 0.35], [2.06, "pop", 0.45], [3.42, "pop", 0.6],
  // 02
  [4.7, "whoosh-short", 0.5], [5.0, "impact-bass-2", 0.9], [5.72, "click-soft", 0.35], [5.83, "click-soft", 0.35], [5.93, "click-soft", 0.35], [6.08, "click", 0.4], [6.28, "pop", 0.3], [6.45, "pop", 0.22],
  [7.72, "whoosh", 0.5], [8.45, "typing", 0.4, 0, 0.95], [9.84, "click", 0.55], [10.12, "whoosh-short", 0.5], [10.72, "pop", 0.5], [10.95, "whoosh-cinematic", 0.25, 0.6, 1.9],
  // 03
  [13.12, "whoosh-short", 0.4], [14.12, "impact-bass-1", 0.95],
  [14.75, "pop", 0.4], [15.09, "notification", 0.22, 0, 0.5], [15.41, "pop", 0.4], [15.72, "ping", 0.25, 0, 0.4], [16.02, "pop", 0.42], [16.3, "notification", 0.24, 0, 0.45], [16.56, "pop", 0.44], [16.8, "ping", 0.28, 0, 0.35], [17.02, "pop", 0.46], [17.23, "notification", 0.28, 0, 0.35], [17.42, "pop", 0.48], [17.6, "ping", 0.3, 0, 0.3],
  // 04
  [18.12, "impact-bass-2", 1.0], [19.0, "click", 0.6], [19.12, "ping", 0.35], [20.08, "click", 0.5], [20.0, "whoosh", 0.25],
  // 05
  [23.02, "whoosh", 0.35], [24.35, "whoosh-cinematic", 0.3, 0.5, 2.4], [24.8, "sparkle", 0.3], [26.92, "whoosh-short", 0.4], [27.64, "pop", 0.55], [28.5, "whoosh-short", 0.45], [28.76, "impact-bass-1", 0.6], [29.74, "impact-bass-2", 0.7],
  // 06
  [31.42, "click", 0.5], [31.78, "impact-bass-1", 0.45], [33.42, "impact-bass-2", 0.45], [33.98, "impact-bass-1", 0.55], [34.22, "click", 0.4], [34.54, "impact-bass-2", 0.62], [35.1, "impact-bass-1", 0.7], [35.26, "click-soft", 0.3], [35.38, "click-soft", 0.3], [35.5, "click-soft", 0.3],
  [36.24, "whoosh-short", 0.45], [36.55, "impact-bass-2", 1.0], [38.12, "impact-bass-1", 0.7], [38.24, "whoosh", 0.4], [38.92, "pop", 0.55], [39.04, "typing", 0.45, 0, 0.68], [39.78, "whoosh-short", 0.4], [39.94, "notification", 0.35, 0, 0.8],
  [40.06, "whoosh-cinematic", 0.45, 0.4, 1.5], [40.11, "click-soft", 0.35], [40.22, "click-soft", 0.35], [40.33, "click-soft", 0.35], [40.44, "click-soft", 0.4], [41.45, "chime", 0.6], [43.38, "pop", 0.5], [43.5, "whoosh-short", 0.5],
  // 07
  [43.9, "typing", 0.4, 0, 0.85], [45.22, "impact-bass-1", 0.6], [45.74, "whoosh", 0.45], [46.68, "click", 0.65], [46.8, "sparkle", 0.45], [47.1, "impact-bass-2", 0.75], [47.12, "ping", 0.3], [47.56, "impact-bass-1", 0.8], [47.9, "pop", 0.45], [49.0, "whoosh", 0.22], [49.55, "click", 0.4], [50.04, "ping", 0.35], [50.06, "pop", 0.5],
  // 08
  [51.02, "whoosh-short", 0.4], [52.38, "click", 0.5], [52.68, "pop", 0.35], [52.7, "click", 0.5], [53.0, "pop", 0.35], [53.02, "click", 0.5], [53.32, "pop", 0.35], [53.34, "click", 0.5], [53.66, "pop", 0.35],
  [54.0, "whoosh-short", 0.4], [54.42, "key-press", 0.5], [54.92, "key-press", 0.5], [55.38, "key-press", 0.5], [55.74, "click", 0.4], [55.8, "key-press", 0.5], [56.2, "error", 0.22, 0, 0.6], [56.66, "error", 0.28, 0, 0.7],
  [57.42, "click", 0.55], [58.38, "click-soft", 0.6], [58.42, "riser", 0.4, 7.07, 2.96], [60.42, "pop", 0.4], [61.4, "impact-bass-2", 0.95], [61.82, "impact-bass-1", 0.7], [62.2, "typing", 0.35, 0, 0.9], [63.3, "typing", 0.25, 0, 0.55], [64.64, "click-soft", 0.4],
];
