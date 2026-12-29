# Faster at what: review notes

Design for AI, 75.9 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- One box runs through the whole film: sold, empty, copied, and good for something once you write on it what it does. In the wall of copies it's
  the only one with a colour.
- The robot's product is our own invention, without a logo. × 1,000 is what the robot claims, not a measurement.
- "Control, C": the bow tie and the marriage to Z come from 7.4. Keyboard speaks, its two keys act.
- The last picture gets a little evening (`dusk`, `NIGHT`, `DIM` in `src/script.js`), so the light under the flap can be seen.

## For other films to copy

- `src/props.js`: `rocketBox` (also with another number, or without the rocket), `moth`, `coins`, `trail` (steam, smoke), `heart`.
- `src/machines.js`: `loco` (the Rocket of 1829), `press` (the wooden printing press), `carriage`, `desk` (a buzzer desk that goes up and down through
  the floor), `forbidden` (a sign with lamps and a crossed-out word), `book`.
- `src/things.js`: `airCon` with `glow`, `lift` and `louvre` (the next film's first picture), `windowWith` (a curtain that breathes), `snailBox`,
  `shell`, `ctrl`, and `hand` from 7.1. `src/piano.js`: the piano of 7.6 with `falseKey`.
- `node tools/bench.mjs <file.js> [out.png]` draws single things in a row, to look at a prop before it has a scene. Only in this folder so far.

## Changed from the standard kit, in this folder only

- The sets stand 12 to 18 units apart and sink while the camera leaves. The air conditioner's wall slides in like a stage set.
- The headline has its veil of sand while the wooden press stands behind it (`VEIL`).

## Measured on the finished files

@@

## Good to know

- Two moments failed the flash test at first: the way into the lead letters (spokes sweeping past the left edge) and the wall of numbers. They pass
  because the camera leaves the engine early and slowly, the wall moves back without a turn of the camera, and its numbers fade. Keep that, and
  test again when the voices change the timing.
