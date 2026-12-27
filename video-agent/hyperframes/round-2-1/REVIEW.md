# Five answers: review notes

Design for AI, 64.1 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW).
**No voices yet**: they come later. The film has captions and effects only, and its timing is estimated from the script.

## Creative calls

- **No line of the script was changed.** It guessed about 56 s; at the estimated pace it comes to 64 s. The voices decide the real length.
- **The elephant is ours**, sculpted in code (`src/elephant.js`): body, bendable ears, trunk, tail, and a cloth with folds that flies off.
- **It's a draw, 1:4 before and after.** Nobody gets confetti, and the cursor lands in the middle of the board.
- **The tail joke** is PowerPoint next to the tail and the elephant looking round. The other four signs leave for that shot, so the joke is seen.
- **Gamma's steps are drawn as our own simple cards**, not as a copy of its screen.
- No section number is seen anywhere.

## Fixed in the last round

- The lavender in the ears had a ragged edge, the tusks were lumpy, the nostrils blotchy. All three are clean now.
- The cloth swallowed half of the LESS EFFORT sign, an ear cut through it, and an ear tip came through the belly.
- The first name plate fell through the headline; the plates now start below it.
- "8 NEW SLIDES" and "1 NEW CARD" were on screen too briefly, so they come in earlier.

## Changed in the kit's files, in this folder only

- `src/y-verdict.js` couldn't show a draw. With `won: []` both characters now stay, one on each side, and there's no confetti.
- Worth knowing: a see-through picture on a `card` is painted over by the card's own face unless it gets a higher `renderOrder`.

## Measured on the finished files

- `tools/deliver.mjs`: all tests passed on both files. 1,923 of 1,923 frames, 42 MB each.
- `look.mjs same`: both finished films show exactly what the project says now (385 pictures compared in each).
- Flashing: worst patch 21.6% (limit 25%), red 0.9%.
- Sound: −14.5 LUFS, true peak −1.7 dBTP, effects only. Measured, not listened to by a person.
- `hyperframes check`: no errors. The warnings are mostly the kit's fixed places (headline high, progress line low, small flags).
- Looked through on a sheet with one picture a second, and the last seconds of both versions. Nothing over a headline or caption.

## To do

- [ ] Run Gamma's steps once in the real app before posting: outline, edit a line, pick a theme, change one card with a sentence, go back.
- [ ] Voices, one recording per character, then align, build and render again; every check again.
