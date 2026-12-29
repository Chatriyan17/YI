# Pizza box: review notes

Design for AI, 77.1 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only, no music. The lines are the script's, word for word. Score 12:11, a draw: nothing changes.

## Creative calls

- The first picture comes back in the middle of the film: the same robot, the same box, the same soup. The second time box two stands shut behind it.
- Soup is thick everywhere: streams as fat as an arm, puddles with a round rim, one low wave. No spray.
- Box two is a storeroom: pizza goes in a box, ice cream in a cone, soup in a bowl.
- After "I understand you're hungry." nothing happens for half a second. The stove stays cold.
- Nothing is drawn on ChatGPT's logo and nothing stands in front of it for longer than a jump. Only the robot wears a cook's hat.
- The last picture is the tap of the next post (`src/tap.js`, copied from its branch unchanged).

## Changed after the check

- Flashing failed at five flights. The camera flies more directly now, words on the boxes fade for that moment, and the three question boards leave
  before the camera does.
- The pointer stood in front of ChatGPT, in the rim of the bowl and on a tick. It stands beside them now.
- "0 DINNERS" was on screen for 0.3 s. Now it's about a second.

## Found by the last test

- The first render failed the picture comparison. `src/march.js` stopped placing its puddles once the soup had run out, so a piece of film that
  started later had none. They are placed in every picture now.
- The soft shadow under an open box shone through its floor, more or less by the size of the picture. `src/kitchen.js` switches the shadow's
  `polygonOffset` off for the three boxes. The kit's `blob()` does this under anything with a thin floor.

## The kit

- `src/y-verdict.js`, in this copy only: the scoreboard sinks while the camera leaves, not before, so the stage is never empty.

## Measured on the finished files

- 2,312 of 2,312 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project.
- Flashing: worst patch 22.7% (limit 25%, at 0:36), red 1.2%. Test it again when the voices change the timing.
- Sound: −14.3 LUFS, true peak −1.2 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. Contrast 47 of 48: the one is a caption word that isn't spoken yet (2.95 instead of 3).
