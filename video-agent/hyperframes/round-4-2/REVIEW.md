# Still tired: review notes

Design for AI, 73.5 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word. It's longer than the 65 s of the plan.

## Creative calls

- The tilt is the sum of everything that lands in a pan, so the beam swings, overshoots and settles by itself.
- The eight pages fold up, fly into Gamma's pan and turn into CHECKING: reading is the weight.
- The twelve blocks stack from the bottom up, so the finished wall reads upwards. Each word lands when the caption shows it.
- For the turn round the scale the logos step off first, so nobody sees them from behind.
- In the airport both suitcases look light until the checking lands on them. The meter shows no numbers.
- The slide's thin heading is the same letter shapes with their edges taken off, because the series has only the heavy font.

## Measured on the finished files

- 2,204 of 2,204 frames each. `deliver`: ALL TESTS PASSED, pictures the same as the project. No black or frozen stretch in either file.
- These are the second files. In the first ones the headline sat on the scale's black beam from 0:43 to 0:50. Now the camera stands further back
  while the twelve words stack up: the beam is under the headline and both pans are in the picture. Only those seconds were rendered again.
- Flashing: worst patch 23.5% (limit 25%), red 1.0% (YouTube) and 0.9% (Instagram). The first draft failed with 27.0% where the scale comes up: now the camera moves first and
  the scale rises after it. PowerPoint sinks away instead of sliding past, for the same reason.
- Sound: −14.5 LUFS, true peak −1.8 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. It found the flag CHECKING under a pole, so the flag says CHECK.
- Last second: SUBSCRIBED / FOLLOWING.

## For the kit

- `tools/build.mjs`: the headline's first line has a sand-coloured edge, so it stays readable in front of a black thing.
- `src/props.js`: `balance` with `tilting`, `weight`, `under` (a floor that hides what's below it) and `hatch`, `lens`, `outline`, `feather`, `suitcase`, `belt`, `meter`, `stopwatch`.
- `src/scenes.js`: `turnBack`, for a camera that goes round something once and doesn't have to unwind.
