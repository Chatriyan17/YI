# Round buttons: review notes

Design for AI, 67.9 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- The first line falls past the side of the board, not straight down behind it: that way its words stay readable the whole way. It then drops flat
  behind the board, where line 15 needs it.
- MAKE IT BLUE became MAKE IT BIG. In this series only logos bring other colours, so a blue button couldn't be shown, and a big one could: it's why the
  button is as big as a car. The AI followed the newer message and lost the older rule.
- The round button hangs right next to its rule, so the rule and the button read as a pair. It's one object with real corners in 18 steps, no swap.
- The window lists the same five lines as the board. ROUND BUTTONS isn't among them. On the fresh board it is.
- The rows are equally wide on purpose: they are weights in a stack, not chat bubbles.
- The window is as empty as the board until the short note lands.

## Known

- When the camera follows you to the classroom, the board drops away first and the classroom rises after it: a flight past lettering flickered too
  much. The button stays in the picture the whole time, small and far away, so the stage is never without the joke.

## Changed after the check

- The new button rolls in from the right, below the headline, and stops. Before, it fell from above, behind NEW BUTTON.
- It then rolls away into the distance, and you run after it. Both are still there when the classroom arrives.
- The warning lamp is brick now, with a pale shine. It was signal red, and only logos bring other colours.

## Found by the last test

- The first render failed the picture comparison at 35.5 to 36.0 s: your pointer took the drawer's place from the picture before, so it jumped while the
  drawer came out. The drawer now moves first. Whatever rides on something must be placed after it in `update(T)`.

## Measured on the finished files

- 2,036 of 2,036 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project. No black or frozen stretch.
- Flashing: worst patch 22.5% (limit 25%, at 0:31, the push), red 1.0%. Test it again when the voices change the timing.
- Sound: −14.6 (YouTube) and −14.5 LUFS (Instagram), true peak −1.5 dBTP or lower. Measured, not listened to by a person.
- `hyperframes check`: no errors. Run again after the changes above; only the lamp became a little darker since.
