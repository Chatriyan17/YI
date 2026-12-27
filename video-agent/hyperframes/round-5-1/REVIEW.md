# Four steps: review notes

Design for AI, 74.0 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- The staircase faces the viewer instead of standing sideways, so 1 SERVICE, 2 WORK, 3 AI and 4 DESIGN are four big lines, one above the other.
  Each step has the colour of whoever does it: Old AI black, New AI lavender, yours white with a brick number.
- The picture to save is at 0:51 to 0:52: all four names, the card, no caption over it.
- The headline says AI and the step says AI (the script had AI MAKES IT BETTER), so both use the same word.
- The two weights stand on a plank on your head. They hang off balance until the second one lands.
- The balance says BY HAND and WITH AI. It shows heavier and lighter only, no numbers, because nobody measured any.
- Keyboard carries the bill's baton and Claude unfolds it, so the relay is one object. The date and the number on the bill are made up.
- For New AI only Claude stands on step 3. ChatGPT waits at the scrap heap for its jump.

## Measured on the finished files

- 2,221 of 2,221 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project. No black or frozen stretch in the YouTube file.
- Flashing: worst patch 18.1% (limit 25%), red 0%. Sound: −14.4 LUFS, true peak −1.7 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. It ran before three last small moves (cup, baton, where ChatGPT lands).
- Known: about 12 s longer than the script's estimate. The floor is empty for a moment at 0:20, between the host's titles and the first step (the
  kit's way). While both teams speak, the caption covers part of 1 SERVICE. At its highest point the cup passes behind the headline.

## For the kit

- `src/lib.js`: `localClippingEnabled`, so things can rise out of the floor and what's below it isn't drawn (see `step` in `src/props.js`).
- `src/props.js`: `step`, `bill` (folds like a fan, a line of light reads it), `baton`, `robot`, `chat`, `stopwatch`, `screw`, `weight`, `calendar`
  (rings by itself), `balance`, `phone` with three pieces, `cup`.
