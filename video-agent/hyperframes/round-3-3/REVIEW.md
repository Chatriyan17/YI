# Four ways out: review notes

Design for AI, 62.6 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- The slide turns strip by strip. Every jump on CTRL or Z turns the strips one notch back, until DECIDED snaps them shut.
- ChatGPT lands on the CTRL key itself, so nobody can undo any more.
- The camera goes to two doors at a time, so that signs and things are readable, and back to all four for the answer.
- The two ways Gamma names light up lavender, the two of the old team white.
- Number 3 on the stone is lit, because it's the third of Nielsen's ten. The other nine are only lines.
- The headline says "Older than these chatbots", never "older than AI".
- Your pointer tries the AI sticker on the shopping list and doesn't leave it anywhere: that's the next post.

## Measured on the finished files

- 1,877 of 1,877 frames each. `deliver`: ALL TESTS PASSED. No black or frozen stretch in the YouTube file. Last second: SUBSCRIBED / FOLLOWING.
- `look.mjs same` (new in the kit) found three pictures between 8.0 and 9.0 s: ChatGPT's height on CTRL depended on the picture before, because it
  was worked out before the key sank. Put right, and that part drawn again.
- Flashing: worst patch 21.7% (limit 25%), red 0%. The first draft failed with 27.1% at second 7, when the strips swung back and forth with
  every jump. Now they turn one notch and stay.
- Sound: −14.5 LUFS, true peak −2 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. It found flag 1 hidden under flag 2, so 2 now hangs in the lower row.
- Between two sets there is an almost empty floor for a moment (the kit's way). The stone and the list pass behind the headline while they fall.

## For the kit

- `tools/look.mjs flash` sometimes stopped with a 30 s timeout: its three browsers wrote the same page file. Each has its own now, and the one run since then passed.
- `y-verdict.js` is the copy from `round-2-3`, with `apart` and `away`.
