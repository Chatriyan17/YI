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

- **Colour**, 65 frames, one per second: black and white 60.1%, lavender 28.0%, brick 11.9%, nothing else.
- **Layout, contrast and sound files**, `check` over the whole film in three ranges, against the Shorts and
  Reels safe areas: 0 errors, every contrast sample passes, no silent or missing sounds.
- **The finished file** (length, frame count, loudness, peaks, sound against picture): still to measure. The
  full render is running.

## Looked at

One frame per caption on the finished design, 28 frames. The finished file still has to be looked at.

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

To name once the finished file has been watched through.

## Next

Voiceover: put its times in `VOICE` in `src/script.js` (script second, recording second) and rebuild. The length
of the film, the captions, the pictures and the sounds follow. Then add the recording to the mix and bring the
effects down under it.
