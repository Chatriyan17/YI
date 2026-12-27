# Where does the AI go?: review notes

Design for AI, 76.9 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- Keyboard stands on ChatGPT's head to reach the sticker's corner. The sticker really rolls up, and MILK is still under it.
- The blocks land with weight, the stickers sail down like leaves and lie there. You only sink a little more on "after".
- The first job is the lowest block. So the torch walks from the top down and finds the sweat last, right above you, and the AI pulls the
  blocks out from under the others. What it takes turns lavender and light, and it stacks them on its own head.
- The two place signs stay where they are and only the arrow turns. Then the camera goes round to the other side, so that it reads
  SERVICE, arrow, AI PRODUCT from left to right. Both sides are printed; the arrow's far side changes its word while nobody can see it.
- The sweat on the block is brick, as in the script. On you, at the end, the drops are white, because brick on brick can't be seen.
- "Still 4 jobs" is our own count of a weekly shop, with stickers that belong to no product.

## Measured on the finished files

- 2,308 of 2,308 frames each. `deliver`: ALL TESTS PASSED. No black or frozen stretch in the YouTube file. Last second: SUBSCRIBED / FOLLOWING.
- Flashing: worst patch 16.2% (limit 25%), red 0%. The light goes out once and comes back once.
- Sound: −14.4 LUFS, true peak −1.8 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. It warns that the small total time under the progress line is a little pale while the space is dark (2.7 to 1, asked for 3 to 1).
- Between two sets the floor is almost empty for a moment while you somersault across (the kit's way).

## For the kit

- Nothing was broken. The colour of that total time in the dark comes from `tools/build.mjs` (`#40372f`); `#39312a` would pass at this NIGHT.
- Worth reusing from `src/props.js`: `peeler` (a sticker that rolls up), `block` with `torchlight` and `torch`, `sweat`, `helper` (the AI with an arm),
  `yes`, `milk`, `trolley`, `arrow` with `place` (two-sided signs), `step`, `spark`, `glitter`.
