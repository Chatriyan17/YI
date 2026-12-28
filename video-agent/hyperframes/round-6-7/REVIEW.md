# The square wheel: review notes

Design for AI, 67.9 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- The wheel is square outside and round inside, with diagonal spokes. With a square opening and upright spokes it looked like a window.
- It really rolls over its soft corner (`rolling` in `src/props.js`): nothing slides, nothing sinks into the floor. `tumble` gives the time: slow up to
  the corner, fast down, a tiny bounce.
- Everything on the plate is a child of the plate's own floor, so it leans along by itself.
- ARE YOU SURE? swings up out of the plate like a gate. Dropped from above, it would have crossed the headline.
- The table stands on both blocks, FOR and AGAINST: the decision rests on both sides. Nobody says so.
- The chair scene has 29 big black chairs with one thick foot each. Yours is the only round one, with a sign: LIKE THIS, PLEASE.
- The term card has both words and lights up one at a time: Sycophancy at 0:30, Bias at 0:47.

## Known

- The town on the phone is post 27's (`src/town.js` is a copy of its `src/props.js` at `0de1a1a`). If the town changes there, copy it again.
- The night at the end is post 27's (`NIGHT` and `dusk` in `src/script.js`, the lamps in `src/film.js`), and the last view of the town is post 27's first one, so the two films join. Headline and progress line turn light by themselves.

## Measured on both finished files

| | YouTube | Instagram |
|---|---|---|
| Frames, length | 2038 of 2038, 67.9 s | 2038 of 2038, 67.9 s |
| Loudness, peak | -14.6 LUFS, -1.8 dBTP | -14.6 LUFS, -1.8 dBTP |
| Flashing, worst patch (limit 25%) | 20.8% at 0:40, red 0.0% | 20.8% at 0:40, red 0.0% |
| Pictures the same as the project | yes, 408 compared | yes, 408 compared |
| Ends on | SUBSCRIBE, then SUBSCRIBED | FOLLOW, then FOLLOWING |

`hyperframes check`: no errors, 2 warnings (many timed elements on one track, by design).
