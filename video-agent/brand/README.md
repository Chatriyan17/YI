# UXplained: the channel's logo

The names come from the creator (24 Dec 2026): the channel is **UXplained**, the series is **Design for AI**. "AI vs AI" stays as the title of
the debate, on the two doors of the intro.

`build_logo.py` draws three options as clean outlines into `options/`: the word on cream, on black, on lavender and in one colour, the short
mark, and the round profile picture. **The creator hasn't picked one yet, so don't use any of them in a post.**

| | Idea | Catch |
|---|---|---|
| A, the bubble | "UX" in a speech bubble: the creator's own idea, redrawn in the films' letters and colours | Says nothing about AI |
| B, UX asks, ai answers (recommended) | The same bubble, and a second one around the "ai" inside UXpl**ai**ned: a chat, like the reels | In the round picture, "ai" gets tiny below 40 px |
| C, the name tag | A designer's cursor with its name tag | The smallest letters in the round picture |

All three sit on lavender in the round picture. On cream or black they get lost on a white or a dark screen.

## After the pick

1. Say here which one it is, delete the other two, and export the round picture (PNG, 1080 × 1080), the banner (2560 × 1440) and the
   watermark (150 × 150).
2. Change the film: `git apply video-agent/brand/round-1-1-intro.patch` from the top of the repo. It brings the host's new lines, the logo in
   3D, the intro where the label turns into "Design for AI" and the logo comes together, the logo by the progress line and at the foot of
   the button, and the sounds. Copy `options/shapes.json` to the round's `src/uxshapes.json` and the picked `wordmark-on-cream.svg` to
   `src/uxlogo.svg`, and set `PICK` in `src/uxlogo.js`.
3. Get the host's voice for "This is the Design for AI series, on our channel, UXplained.", right after "I'm Chatriyan.": the creator's own
   recording, or a take of the clone if they ask for it. It goes into `assets/voice/me.mp3` in the script's order. Then `align.py`, `voices.mjs`,
   `build.mjs`, the render, `finish.mjs` and every check: the film gets about 4 seconds longer.
4. Delete the patch.
