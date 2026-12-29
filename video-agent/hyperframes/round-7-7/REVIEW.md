# Catch the train: review notes

Design for AI, 77.9 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word; "And…" is typed with three dots, the lettering has no "…".

## Creative calls

- The washing machine has no face. It talks with its door and its lamps, and its way with things is in one file (`src/laundry.js`), so the joke in the
  first scene and the last one looks the same.
- One minute, shown twice in the same hall: same clock, same window. Old steps are plates that lie there before, new steps are stairs that come up.
- `typewriter` (Keyboard's Mom), `washer`, `clock`, `board`, `chain`, `track`, `foam`, `ticket` and `sticker` are in `src/props.js`. Each says in one
  line how to use it. Copy them as they are.
- The box with the rocket is the next film's own (`src/rocket.js`, copied from its branch, nothing changed).

## Changed from the standard kit, in this folder only

- The sets stand 15 to 20 units apart and sink while the camera leaves. The last one holds two places: the washing machine and the box, 17 apart.
- The washing machine and Mom stand on the button at the end, made small by `small()` in `src/scenes.js`.

## Rebuilt after looking

- The wish in the second minute: Keyboard, the picture, ChatGPT and you stood on top of each other. Now Keyboard and the picture are on the right,
  ChatGPT lands free on INTENT, and you watch from Old Computer's head.

## Measured on the finished files

- 2,337 of 2,337 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project.
- Flashing: worst patch 22.0% (limit 25%, at 0:18, where the block lands), red 0.2%. Test it again when the voices change the timing.
- Sound: -14.4 LUFS, true peak -2 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. Warnings: the small upper headline and the progress line stand in the kit's fixed places, a little outside the safe
  zone. NO STEP HERE is readable for 0.7 s only, because the line under it is that short; the voices will change that.

## Good to know

- Flashing: a machine that shakes faster than three times a second fails the test, because all its edges move. `shaking` stays below that, and foam
  covers the train while it spins. Keep both when the voices change the timing, and run `look flash` again.
- Foam shrinks where it lies when it's blown away. Flying across the picture it failed the test.
- Only six other visitors run for the window. Twelve in two colours failed.
- The block with SAID lands a tenth of a second after its word, when the camera has arrived.
- The picture test found a real mistake in the first render: `stair` showed its icon by the light of the picture before. `up` and `light` both set it
  now, in any order. If you copy `stair`, take this version.
