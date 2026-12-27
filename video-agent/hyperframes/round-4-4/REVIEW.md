# Name one thing: review notes

Design for AI, 69.8 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- It's night in the museum until the host speaks, and again when Gemini and the verdict come. The empty stand has the only light it needs.
- Old Computer is the museum's guard: a cap and a bunch of keys, nothing on its face.
- The Telugu line is one drawing from `src/telugu.js`. Its signs go through the star one at a time, and the English letters come out one at a time.
- Gemini says nothing. It floats and glows in its own colours. After "Gemini?!" there's only ChatGPT's lean.
- BETTER is close, warm and full. POSSIBLE is wide, white and almost empty. In the first you hold a rail, in the second you put up your own name plate.
- The plate under the shop says "LONG BEFORE AI", no year, because we have no source for one.

## Measured on the finished files

- 2,093 of 2,093 frames each. `deliver`: ALL TESTS PASSED. No black or frozen stretch in either file. Last second: SUBSCRIBED / FOLLOWING.
- Flashing: worst patch 23.8% (limit 25%, at second 6, when PowerPoint's light comes on), red 1.2%. The first draft reached 24.9% at second 30: the
  letter cards now shrink away before the camera leaves.
- Sound: −14.5 LUFS, true peak −1.6 dBTP. After "Gemini?!" the track is silent from 42.6 s to at least 44 s. Measured, not listened to by a person.
- `hyperframes check`: no errors. Its warnings are the series' usual ones: the headline touches the top edge, the progress line sits low and has small type.
- Close to the flash limit: if second 6 gets brighter, test again.

## For the kit

- A film that starts dark had black headline ink in its first frames, and sand-coloured haze behind the progress line: the starting values were only
  set by the timeline, never in the page. Fixed in `tools/build.mjs` here (first values in the CSS and on the fog).
- `y-verdict.js` showed two pointers for a moment as the camera left. It hides its own now, 0.1 s before `OUT`.
- `props.js` dims the room itself here. The kit's newer `film.js` does that too, so don't use both.
