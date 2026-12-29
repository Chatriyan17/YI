# One note: review notes

Design for AI, 75.0 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only, no music. The lines are the script's, word for word.

## Creative calls

- One thing carries the film: a piano with twelve keys as big as cars, one per superpower. The alarm clock stands on it from the first picture,
  and you only find out when the camera pulls back.
- The clock has no face. It speaks with its body: bells that sink, a hammer that hesitates, feet on tiptoe.
- The keys are the measure. One lit key, then four, then all twelve at once (too much), then only the four that help.
- The rabbits of post 31 sleep off the party, on the bed and on the rail behind the keys. The robot's crash throws them too.
- Nobody wins (13 : 13 stays), and the cup comes down to you.

## Changed after the check

- Rebuilt: the three things (the key row hid them, now each has its own stand), the train (it came in behind the headline, now it rolls in from the right),
  the verdict (you stood behind the board, and the stage was empty for a moment at the end).
- After the crash the alarm clock was cut off at the edge, and Google Maps and Keyboard flew through each other. Both have their own way now.
- Three jumps of the clock touched the headline. They are lower.
- The flash test failed twice: at the quick move along the keys (0:23) and at the crash (0:47). The camera is calmer in both places.
- LET ME SLEEP was too short to read and comes earlier. The flag YOU WIN hangs to the left, away from the pole of NEXT ?.

## Found by the last test

- The first two renders failed the picture comparison at 0:17: the icon of a growing key popped in at full strength within a single picture, level with
  the floor of the case. Keys start a hair higher now, and their icons fade in as they rise.

## The kit

- `tools/sounds.mjs`: it stopped when a piano note and a normal sound were both missing. Fixed here, and already in the kit.
- `tools/build.mjs` is the kit's newer one (lower flags hang in front of the poles).
- For the next post: `train()` in `src/props.js`, long enough to be seen from the side.

## Measured on the finished files

(the last run is still going)
