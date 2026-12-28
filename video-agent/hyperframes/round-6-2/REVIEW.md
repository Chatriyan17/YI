# Piece by piece: review notes

Design for AI, 72.9 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- A lavender block is always a token. The answer is the same nine blocks in the hook, the race, the counting house and at the battery.
- The surprise shot looks at the paper from the side, so its edge is the picture. The dashed places beyond it have the size of the next pieces.
- The race is five true seconds: a piece about every half second, the first one before second 1, the ninth together with Old Computer's whole answer.
  When voices come, the pause for the race is the gap of line `w1` in `src/script.js`.
- Old Computer's remaining time jumps (2 minutes, 3 hours, 4 seconds) and changes at most twice a second.
- In the counting house and at the battery the belt runs from right to left, so the words on it stand in reading order. Before, they were backwards.
- The blade hangs from one post at the back. With a post in front, a letter was hidden at the cut.
- The battery shows a level only, no amounts of money, because nobody measured any.

## Measured on the finished files

- 2,188 of 2,188 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project. No black or frozen stretch.
- Flashing: worst patch 18.0% (limit 25%), red 0%. Sound: −14.5 LUFS, true peak −1.6 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors.
- Known: the cursor covers one end of the dial's scale (SHORT or LONG) for a moment while it turns.

## For the kit

- Nothing in the kit was broken. New objects in `src/props.js`: `piece` and `answer` (the token blocks), `machine`, `paper`, `hourglass`, `stopwatch`,
  `tape`, `counter`, `battery` (level and slosh), `curtain`, `street` (a roll that unrolls), `dial`, `postcard`, `whiteboard`.
