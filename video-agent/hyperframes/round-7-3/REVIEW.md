# The thing: review notes

Design for AI, 77.4 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word; "the…" is typed with three dots, the lettering has no "…".

## Creative calls

- One kitchen for the hook and all five superpowers. The wall opens a step further with each, and what goes through always fits exactly.
- It's a friendly night until the gate opens, and dim once more for the last drop. `dusk`, `NIGHT` and `DIM` are in `src/script.js`.
- The memory paper comes from a roll that hangs below the headline, so that nothing falls through the lettering.
- The last picture is the next film's first. Its branch didn't exist yet, so `jam`, `CAR`, `scooter` and `DECK` were built here, at the end of
  `src/props.js`. Each says in one line how to use it, and the next film can copy them as they are. `src/g-jam.js` shows them in use.

## Changed from the standard kit, in this folder only

- The sets stand 15 to 20 units apart and sink while the camera leaves. The next one is in the picture before the old one is gone.
- "SHOW IT" on the progress line is in the lower row and "WHO WINS ?" in the upper one, otherwise the pole of one crosses the other.
- In `src/y-verdict.js` you only appear once the scoreboard is there, otherwise there are two of you for a moment.

## Measured on the finished files

- 2,322 of 2,322 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project.
- Flashing: worst patch 22.5% (limit 25%, at 1:09, on the way to the door), red 1.0%. Test it again when the voices change the timing.
- Sound: -14.3 LUFS, true peak -1.9 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors.

## Good to know

- The flight to the jam failed the flash test at first. It passes because the door is already open, sinks as the camera leaves, only one car stands
  behind the scooter in its lane, and the car windows and wheels are a soft purple grey. Keep that when the scene changes.
- A shadow on a pot lid must lie above the lid's floor (0.105 at this size). At 0.05 the lid cut it with a hard edge, and the picture test found it.
