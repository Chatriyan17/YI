# Who lives here: review notes

Design for AI, 70.0 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only, no music. The lines are the script's, word for word.

## Creative calls

- The whole film plays in one place: your phone as a town at night. An app is a house, looking for AI is walking round with a torch.
- Houses nobody needs at the moment duck away, like apps you close: the two in front while the camera is with Gemini and Claude, the back row on the
  flight between them. Otherwise their black roofs stood in front of the note and the shop window.
- The notepad is the measure. You write every find on it, so the viewer counts along to 2 and 3. The fourth line goes right across the page.
- Claude stops at PAY. It clicks for you, but the buying stays yours.
- The three boxes and the twelve cards carry no words: `bigBox` and `powerCard` in `src/things.js` are ready for the next post.

## Changed after the check

- Rebuilt: Gemini's and Claude's scenes (roofs covered them), the morning (a second ChatGPT for a moment, a black line behind the headline), the lamp
  (Keyboard and two logos stood behind the captions, now all six are in view).
- The router with the blinking light and the line UNDERSTANDS YOU were behind the captions. Both sit higher now.
- The flash test failed at three flights. They are longer now, and small striped or lettered things shrink away before the camera leaves.

## Found by the last test

- The first render failed the picture comparison: in three scenes your pointer got its size after its move, so the first picture of a piece had the wrong
  size. The size is set first now.

## The kit

- `src/film.js`, in this copy only: at night the light keeps more of its strength and turns bluer, so things keep their colours in the dark.
- `hyperframes@0.10.66` couldn't be installed with `npx` on 28 Dec 2026: `adm-zip` 0.6.2 was missing from npm. With `adm-zip` held at 0.6.1
  (`overrides` in a `package.json` outside the project, `CLAUDE_PLUGIN_DIR` pointing to it) check and render work.

## Measured on the finished files

- 2,099 of 2,099 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project. No black or frozen stretch.
- Flashing: worst patch 22.5% (limit 25%, at 0:20, the evening), red 0.1%. Test it again when the voices change the timing.
- Sound: −14.4 LUFS, true peak −2 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors, contrast 45 of 45.
