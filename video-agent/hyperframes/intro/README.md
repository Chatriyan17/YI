# The channel's intro: falling dominoes

Seven seconds, 1080 × 1920, 30 frames a second, made to the creator's own brief of 24 Dec 2026. Nine tiles spell UXPLAINED. A cursor
clicks the U, the row falls, the D stops in mid-air and a question mark pops up. The cursor taps the D, everything stands up again, the
tiles lock together and become the logo, with "DESIGN, DECODED." under it.

It's made like the rounds: same size, frame rate and safe zones, the same font (Gantari), the same free sounds, and the cursor is the
rounds' own pointer, the one that stands for the viewer. Only the colours are the brief's own: lavender `#B79AF4`, lime `#C5FF5C`, near-black
`#151319`, warm cream and coral. It holds no button, so one file serves YouTube and Instagram.

**In a round it comes right after the hook, never before it.** Seven seconds is long there (the doors in Round 1.1 take 2.8), so ask the
creator before it goes into one. From 3.2 s on (tap, stand up, lock, logo) it also works as a short version.

| Seconds | What happens | Where |
|---|---|---|
| 0.0 to 0.6 | close-up of the U; the cursor flies in, goes too far, comes back and clicks (0.50) | `cursor()` |
| 0.6 to 2.5 | eight hits, each sooner than the one before (0.83 to 2.26) | `hits()` |
| 2.5 to 3.4 | the D stands still at 45°, the camera goes 35° around it, "?" (2.74), tap (3.40) | `T_FREEZE`, `T_ASK`, `T_TAP` |
| 3.4 to 5.2 | the tiles spring up again, D first, U last, and the camera pulls back | `STARTS`, `STIFF`, `DAMP` |
| 5.2 to 5.44 | they slide together and lock | `T_SLIDE`, `T_SNAP` |
| 5.44 to 6.0 | the tiles turn into the logo, the tagline stands up letter by letter | `index.html`, `tools/logo.py` |
| 6.0 to 7.0 | the logo stands still | |

## How it's made

`python tools/make.py` makes `renders/uxplained-intro.mp4`. One part at a time: `3d`, `flat`, `sound`, `join`. The 3D frames take about 45
minutes on four cores, so run it in the background. Frames that exist are kept; after a change, `3d 40-90` draws only those again.

- `3d/motion.py` is the one table, with every time, tile, cursor, question mark and camera position in it. The picture, the ending and the
  sound all read it. `python 3d/motion.py` prints the hits, the angle of the D (45.0) and the smallest gap between two tiles (never below 0).
- `3d/preview.py` draws the movement flat in a few seconds. Judge timing and camera there first. Then a small real one:
  `python 3d/set.py <folder> 0-168 .3 8` (about 5 minutes on one core, a quarter of that in four pieces).
- `3d/set.py` is the studio in Blender (Cycles). All light comes from far away, so floor and background are one colour, exactly `#B79AF4`.
  `python 3d/set.py paint` measures which paint gives the brief's colours under this light. Only the part of the picture that isn't plain
  lavender gets rendered. The cursor's gloss is one soft window painted into its reflection (`shine()`): in this even light, nothing else would show.
- `tools/logo.py` pairs the closed row with the logo and `index.html` (HyperFrames) plays the change and the tagline.
- `tools/sound.py` places the sounds (SFX Kit by Wyzowl, CC0, no credits) and mixes them to -16 LUFS. Louder, and all the knocks sound the same.

It needs Python 3.13 with `pip install bpy numpy scipy scikit-image imageio fonttools brotli skia-pathops`, and ffmpeg and node.

## The logo at the end

The brief asks for the creator's original flat logo, but no file came with it. What's there now is logo B of `video-agent/brand`, letter for
letter, because it's the one with a speech bubble in the name; only its colours are the brief's. When the creator sends or picks another one,
change `parts()` and `COLOURS` in `tools/logo.py` and run `flat` and `join`. The 3D part stays as it is.

## Before it goes out

`python3 ../round-1-1/tools/flash.py renders/uxplained-intro.mp4` must pass: no more than three flashes a second. The film of
24 Dec 2026 reaches 22.9% (limit 25%). A row of dark tiles that
passes sideways in front of a bright background fails it quickly. What helps: a steep view, so that the tiles cover the gaps between them,
and a row that drifts up or down while it passes. More lens blur doesn't help. After any change to the camera, test the small real preview,
because the flat one reads a few points too low at some moments.
