# The wrong python: review notes

Design for AI, 73.3 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word. Score 7:7 to 7:8, New AI wins.

## Creative calls

- The wrong python is an object: it crawls out of the first slide, round the screen and down to the team that writes code.
- The snake slides are our robot's work. Gamma only arrives when they lie in a heap.
- The exam is four lamps. Each one lights slowly and stays lit, and brings some light back into the room.
- The lesson is one tap: line one wriggles, the tap bends it into `</>`, and the eight heavy slabs behind it fall over unused.
- The crane may only start after your tick on the plan.

## Rebuilt after looking at it

- The sweep of the slides (it flashed too much), the crane, the word line on the sheet, the big python's path.
- Nothing black passes behind a headline: Keyboard, Old Computer, the cup and the black blocks fall from lower down.
- The snake's place depended on the picture drawn before it. The last test found it; it now depends on the second alone.

## Measured on the finished files

- `deliver`: ALL TESTS PASSED, 2,198 of 2,198 frames each, both files the same as the project. No black or frozen stretch in the YouTube file.
- Flashing: worst patch 20.7% (limit 25%, the sweep at 0:07), red 0%. Sound: -14.4 LUFS, peak -1.8 dB. Measured, not listened to by a person.
- `hyperframes check`: no errors.
- Known: at 0:17 the falling letters of the series title pass in front of the headline for a moment (the kit's titles, the same in every round).

## For the kit

- `src/y-verdict.js`: the cup falls from 2.6 instead of 7 and the pointer jumps lower, so neither touches the headline.
- `src/python.js`: a snake that crawls along any path (`crawl` takes a function when it needs the path's length), and a little one that becomes `</>`.
- `src/props.js`: `bigScreen`, `deck`, `lamp`, `lens`, `sheet8`, `crane`, `storey`, `shop`, `trolley`.
