# Round 1.1 review notes

AI vs AI, Round 1.1: Communication. 65 seconds, 1080×1920, 30 fps. Script: the approved lines, word for word.
Concept: the creator's "THE AI SHOWDOWN" document of 24 Dec 2026.

## Creative calls

- **Colours follow the later instruction, not the concept's table.** The concept listed orange, violet and
  cobalt blue; the creator then asked for the UXplained palette at 60-30-10. So Old AI is brick, New AI is
  lavender, and Chatriyan is black and white. No other colour appears.
- **The studio is a sports court.** It takes the colour of the team that holds it: brick while Old AI talks,
  split down the middle for the showdown, lavender once New AI is winning. That's what makes brick reach its
  share without turning every object brick.
- **Personality comes from movement**, one way of moving per character (see the series bible). No faces.
- **No official logos.** The apps are the channel's own objects with name tags.
- **Chatriyan is a referee's coin** until there's a logo or a 3D avatar to use.
- **The end loops into the start.** The end card finishes on the blinking cursor that opens the film.
- **No music.** The effects come from a free CC0 kit, which has no music in it.

## Measured

- **Colour**, 65 frames of the finished file, one per second: black and white 61.5%, lavender 27.6%, brick 10.8%,
  nothing else.
- **Layout, contrast and sound files**, `check` over the whole film and again in three ranges, against the
  Shorts and Reels safe areas: 0 errors, every contrast sample passes, no silent or missing sounds.
- **The finished file**: 1,950 frames, 65.00 s, 1080×1920, 30 fps, H.264 and AAC, 44 MB. Loudness −19.1 LUFS,
  true peak −1.2 dBTP. The big hits start within about 50 ms of the picture.
- **Flashing** (`tools/flash.py`, WCAG 2.3.1): the worst patch of view reaches 20.7%, limit 25%, at the trophy
  (47 s). Passes.

## Looked at

The joined film, two frames for every second, then every redesigned shot again in the finished file, and the
frames on both sides of every join between separately rendered pieces.

## Redesigned after the flash test

The first full render flashed too fast in the shots below. What changed:

- **The YouTube cards** (11.4 s) multiply round the player into a wall. They used to rush at the camera.
- **The light tunnel** (60.2 s) is one steady ring of streaks with white dashes running out along them.
- **The year wheel** (5.4 s) goes dim while it spins, and only 2018 lights up.
- **"COMMUNICATION."** (43.9 s) stands up in place, so it can be read the whole time, and the hit is on the full stop.
- **Impacts** are one heavy swing of the camera, not a fast rattle.
- **The cubes that turn four into zero** (40 s) make half a turn, not a full one.

## Not checked

- The sound was measured, never heard. Listen once on a phone before posting.
- The film without its captions, in case the voiceover version drops them.

## Kept on purpose

- `timeline_track_too_dense`: all 26 captions live in one generated file.
- `canvas_content_at_edge`: the 3D set fills the frame.
- The first frame is nearly black: a glowing cursor, with the year barely visible behind it. Set the cover to
  another moment when posting (0:14.5, the showdown, is the clearest).
- The quiet stretches: the freeze before "STOP.", the empty speech bubble, and the cut to black.

## Weakest shot

"AI wasn't born in 2022." (23.5 to 25 s): a small phone on a black set, and little moves until the network
appears behind it. If a shot gets another pass, it's this one.

## Next

Voiceover: put its times in `VOICE` in `src/script.js` (script second, recording second) and rebuild. The length
of the film, the captions, the pictures and the sounds follow. Then add the recording to the mix and bring the
effects down under it.
