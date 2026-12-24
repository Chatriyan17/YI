# UXplained: the channel's logo

The names come from the creator (24 Dec 2026): the channel is **UXplained**, the series is **Design for AI**. "AI vs AI" stays as the title of
the debate, on the two doors of the intro.

**No logo is picked yet, so don't use any of them in a post.**

- **A, B and C are out.** The creator turned all three down on 24 Dec 2026: they were careful versions of one idea, with nothing of the
  creator in them. So show a wide range, and start from the creator's own character and things. `build_logo.py` and `options/` only stay
  because the film change below and the end of the channel's intro are built on B.
- **50 new ones wait for a pick by number**, drawn around the creator's own character and their lime "UX" bubble, in 50 styles: 1 to 10 the
  creator, 11 to 20 the bubble, 21 to 30 their world, 31 to 40 loud, 41 to 50 clean and smart. Recommended: **2** as the logo and **47**, the
  same face in 3D, for the videos. After those: 4, 11 and 23.
- **The 50 aren't in this repo, because it's public and many of them show the creator.** The creator has them on a private page ("UXplained
  logo options") and in a zip from the chat, `uxplained-50-logos.zip`: pictures, editable SVG files, a list of the fonts, and the scripts
  that draw them (they read the fonts from the npm packages `@fontsource/*`). In a new session, ask the creator for that zip.

- **The channel's intro** (`video-agent/hyperframes/intro`) ends on "the supplied original UXplained flat brand logo" with "lavender speech-bubble
  details", in the creator's words. No file came with that brief, and B is the only one here with a speech bubble in the name, so its letters
  stand there for now, in the brief's colours. Ask the creator for the file they mean.

## After the pick

1. Say here which one it is and delete A, B and C. Ask the creator before a logo that shows them goes into this repo. Export the round
   picture (PNG, 1080 × 1080), the banner (2560 × 1440) and the watermark (150 × 150).
2. Change the film: `git apply video-agent/brand/round-1-1-intro.patch` from the top of the repo. It brings the host's new lines, the intro
   where the label turns into "Design for AI" and the logo comes together, the logo by the progress line and at the foot of the button, and
   the sounds. Its logo is still B: redo `src/uxlogo.js` for the picked one, with the outlines in `src/uxshapes.json` and the flat version
   in `src/uxlogo.svg`.
3. Get the host's voice for "This is the Design for AI series, on our channel, UXplained.", right after "I'm Chatriyan.": the creator's own
   recording, or a take of the clone if they ask for it. It goes into `assets/voice/me.mp3` in the script's order. Then `align.py`, `voices.mjs`,
   `build.mjs`, the render, `finish.mjs` and every check: the film gets about 4 seconds longer.
4. Put the picked one at the end of the intro: `parts()` and `COLOURS` in `video-agent/hyperframes/intro/tools/logo.py`, then `make.py flat` and
   `make.py join`.
5. Delete the patch.
