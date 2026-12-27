# Unplug it: review notes

Design for AI, tenth post, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW).
**No voices yet:** the timing is estimated, the film has captions and sound effects only.

## Creative calls

- **The plug says AI.** Its cable leads to the stage, so the pull and what stops are in one picture.
- **The need sits behind the curtain.** When the curtain falls, the sign I NEED A PRESENTATION was glowing there all along. Later the sign
  turns over and is the presentation.
- **You keep the four jobs on your head** while you push the plug back in. They lift off when it's in.
- **1 SENTENCE** is what's left for you with the AI, from the film's first line. The gap above it is THE AI'S WORK. The tape has no numbers.
- **The apps** at the end are our own drawings, not real products: replies, searches, picks, answers.
- **"I preferred magic."** has its own set: Gamma alone in front of the fallen curtain, half a second of silence before "magic." and after it.
- **You somersault across** the empty space whenever one set has gone and the next isn't there yet (`src/t-travel.js`).
- No line was changed.


## Measured on the finished files

| | YouTube | Instagram |
|---|---|---|
| Picture | 1080×1920, 2134 of 2134 frames, 71.1 s, 40 MB | the same |
| Sound | -14.6 LUFS, peak -1.6 dB | the same |
| Flashing, brightness (limit 25%) | 24.3%, passed | 24.3%, passed |
| Flashing, red (limit 25%) | 0.6%, passed | 0.7%, passed |
| Last button | SUBSCRIBE | FOLLOW |

- `hyperframes check`: passed, no errors. Its warnings are 16 outside_safe_zone, 5 escaped_container, 4 line_unread, 2 timeline_track_too_dense,
  1 canvas_content_at_edge and 1 text_below_floor.
- `look.mjs same`: 427 pictures of each finished film compared with the project, both SAME. No old scene was left in.
- No black or frozen stretch (looked for in the YouTube file). Both endings and a frame every 1.25 seconds of the YouTube film were looked at.
- **The flash result is close to the limit**, at about 39 seconds, when the plug goes back in. Test it again after any change there, and when the
  voices move the timing.
- **Nobody has listened to the sound.** It's only measured.
- The film is about 9 seconds longer than the script's estimate, because of the pauses around the pull and the jokes.

## Changed in this copy of the kit

- `tools/look.mjs`, `render.mjs` and `deliver.mjs` are the kit's newer ones, taken over after the films were finished.
- `src/y-verdict.js`: both sides jump on "Four all" (cue `ALL`).
- `src/t-travel.js` is new: it fills the empty floor between two sets.
