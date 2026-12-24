# Post 1 hook test (vertical, 1080×1920, 22.8 s)

The debate, then Chatriyan steps in. Lines come from `video-agent/scripts/week-2027-01-04.md`.
There are no voices yet: mouths and captions run on estimated times (about 150 words a minute).

- `story.js`: `LINES` (speaker, start, end, caption chunks), acting, camera, stage, props, sound cues.
- `cast.js`: our own object characters (ChatGPT, Claude, Google Maps, Keyboard, YouTube). Reuse for later rounds.
- `engine.js`, `player.js`: from bang-motion (MIT), set to 9:16. `assets/`: Baloo 2 font (OFL).

When the ElevenLabs audio arrives: set the `LINES` times from the word timings, move the acting
beats with them, and mix the voice with the sound effects.

Render (see the bang-motion notes in `CLAUDE.md` for `CHROME` and `PUPPETEER_DIR`), from this folder,
with `B=../../../.claude/skills/bang-motion/scripts`:

    node $B/kanvas.mjs lembar index.html sheet.jpg 6 400 0:22:2
    node $B/kanvas.mjs cue index.html .sfx.json
    python3 $B/sfx.py campur .sfx.json audio/sfx.wav        # needs numpy
    BAGIAN=4 node $B/kanvas.mjs mp4 index.html renders/post-01-hook-test.mp4 30 audio/sfx.wav

Chatriyan's look is a placeholder until there is a photo to draw from.
