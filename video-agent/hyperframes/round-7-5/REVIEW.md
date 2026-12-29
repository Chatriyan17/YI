# Don't clap: review notes

Design for AI, 77.9 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- The volcano throws about thirty rabbits. The rest of the sea comes up out of the floor together, while you stand on the scoreboard. All of them in the air at once
  failed the flash test by three times the limit.
- While the camera flies past the sea, the fur gets lighter for a moment (`by` in `src/e-finale.js`). That's for the flash test too.
- Keyboard, Old Computer, ChatGPT and Gamma clap with white magician's gloves that float over them. Nothing is put on the logos.
- There's no cup at the scoreboard: everybody claps instead, because that's what sets off the hat.
- The piano comes up out of the floor under the rabbit.

## Changed from the standard kit, in this folder only

- `tools/sounds.mjs`: it stopped with "no sound note-g4" when the note and a normal sound were both missing. One line, the same slip as in the kit.
- The sets stand about 15 to 25 units apart and sink while the camera leaves. The titles, the scoreboard and the button moved with them.

## Measured on the finished files

- 2,338 of 2,338 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project.
- Flashing: worst patch 22.9% (limit 25%, at 1:11, the jump to the piano), red 0.0%. Test it again when the voices change the timing.
- Sound: −14.5 LUFS, true peak −1.9 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. It ran before the last changes to the finale's 3D pictures.

## Known

- In the first two seconds some rabbits fly behind the headline.
