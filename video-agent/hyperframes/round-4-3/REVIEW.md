# Pitch it: review notes

Design for AI, 78 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- An idea is a light bulb. It stays dark until all three parts stand on top of each other: foot THE SERVICE, stem BY HAND, bulb WITH AI.
  Then it warms up slowly and lights the floor, the board and the logos. Nothing switches on in one frame.
- The hook and the result are dusk, so that the light has something to do. The part in between is day.
- By hand you run along a shelf without an end, twelve things, faster and faster, and the cart counts to 24. With AI the frame closes round the
  list with a soft click, and the same twelve things jump into the cart. The photo has no flash.
- It's a pitch: nothing says that Swiggy already has it.
- The ChatGPT icon stays whole. The phone and the things float next to it.
- The last picture is the next post's question: a dark corner with an empty stand.

## Measured on the finished files

- 2,340 of 2,340 frames each. `deliver`: ALL TESTS PASSED. No black or frozen stretch in the Instagram file. Last second: SUBSCRIBED / FOLLOWING.
- Flashing: worst patch 17.9% (limit 25%), red under 1%. The first draft failed with 35.3% at second 24 and 30% on the shelf run (see below).
- Sound: −14.5 LUFS, true peak −2 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. Its warnings are the series' usual ones: small flags on the progress line, and things that leave the frame on purpose.

## For the kit

- **Haze at the start:** a film that begins at dusk had bright haze fading in, because `tools/build.mjs` wrote its first colour from the day.
  In this copy it takes `dusk(0)` when the round has one.
- This round dims its own space (`room` in `src/props.js`). Don't add the kit's newer `src/film.js` to it, or it gets dark twice.
- **Swiggy's mark** has to look at the lens (`atan2` to the camera). From the side the thickness closes the notch of its S.
- **Logos in the dark** need `relit(logo, k)`, or they turn grey.
- **Running past a shelf:** many narrow boxes flicker, a few wide ones don't. A magnifier that stops at every thing flickers too, one that glides doesn't.
- **Small letters under a camera shake** flicker. Keep the shake under 0.15 there, and take the letters away before the set drops.
