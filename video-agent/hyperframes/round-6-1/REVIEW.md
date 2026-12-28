# Three heads: review notes

Design for AI, 67.8 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- One set carries the film: three towers whose fronts all fall over at once. IN, WORK, MEMORY and OUT are planks across all three, and the
  headline and the flags use the same words.
- The picture to save is at 0:42 to 0:44: all twelve rooms and all four names, no headline over them.
- While the camera travels from floor to floor the towers stand in a sandy mist, and only the ones on the move stay clear. That began as the
  cure for flashing (stripes rushing past), and it also shows who to watch.
- In the second run the camera stays back, so you see the question fall through the gap where the memory was. Then it goes in on the empty bubble.
- The typing machine at the end is the one the next film opens with, so the two films join.
- The draw is shown by the scoreboard behind the roofs, 8:8 before and after, so the kit's verdict scene isn't used.
- The seats, the calendar, the ticket and 9:30 are made up. The four parts are a simple picture, not anatomy.

## Measured on the finished files

- 2,034 of 2,034 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project.
- Flashing: worst patch 22.7% (limit 25%), red 0%. The closest second starts at 52.9, when Keyboard throws the ball in again.
- Sound: −14.5 LUFS, true peak −1.8 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors.
- Known: the end of the row OUT is close to the captions at 0:42 to 0:44, but all three rooms can be read. When the arm of the typing machine
  swings back, it passes behind the headline for a moment.

## For the kit

- `tools/build.mjs`: `VEIL` in `src/script.js` lays a veil of sand behind the headline, for sets taller than the space below it.
- `src/d-towers.js`: `mist`, made with the scene's own fog. Things with `fog: false` stay clear.
- A wall seen exactly edge-on shines through what stands in front of it as a hairline: draw the walls first and the front part after
  them (`renderOrder` and `depthFunc` in `src/props.js`).
- `src/z-button.js`: the brain sits on the button too.
- `src/props.js`: `brain`, `cloth`, `question`, twelve rooms, `tower`, `nameplank`, `lift`, `popcorn`, `doorTower`. `machine`, `paper` and `carried` are
  copied from the next film.
- A `blob` under a set can shine through a floor just above it (`polygonOffset`): switch that off for such a shadow, as `src/d-towers.js` does.
