# Forty onions: review notes

Design for AI, 68.7 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- There are exactly forty onions. 39 roll in, the counter stops at 39, and number 40 lands on your head. The tower at the till is forty again.
- The onions' paths are worked out once, before the film draws, so nothing cuts through anything and every film second always looks the same.
- The question is our own old window, as wide as the stage. It falls like a garage door and pushes the robot out of the picture.
- At home the question pops up and shrinks into its own YES button. In the script it goes up. Going up, it flashed too much (35%, the limit is 25%).
- YES and NO stand close together, so Old Computer and ChatGPT can lean on the window without covering them.
- Only the onion label is brick. It's the one with the bad reason.
- After "Nobody likes forty onions." nobody speaks for a moment, and only the onion rolls.

## Measured on the finished files

- 2,061 of 2,061 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project. No black or frozen stretch in the YouTube file.
- Flashing: worst patch about 22% (limit 25%), at 0:59, when the camera leaves the basket. Sound: −14.6 LUFS, true peak −1.8 dBTP (YouTube).
  Measured, not listened to by a person.
- `hyperframes check`: no errors, before the last change (two sounds at 0:59).
- Known: ChatGPT stands partly under the phone's own buttons at 0:47 to 0:54. For a moment at 0:28 and 0:56 the camera flies past empty floor.
  The numbers of the onion counter change every third of a second, as a counter does.

## For the kit

- `src/roll.js`: round things that roll in, pile up and carry you.
- `src/props.js`: `onions`, `frontDoor`, `trolley`, `openFridge`, `why` (a label with its reason, on a string), `list`, `flourShelf`, `till`,
  `hatch`, `askWindow`, `apron`, `pot`, `veiled` (a tower under a cloth you can pull).
- A camera that flies past labels flashes. Let them fold away first, and let the next big thing pop up on arrival.
