# Five minutes: review notes

Design for AI, 73.6 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- Bridge, street and wedding stand in one world, one behind the other. So the robot really drives there, and the undo is the same drive with the
  time turned round. Everything at the wedding follows from one number, `party(T)` in `src/b-rider.js`.
- One clock in the whole film. It shows 9:17 on the bridge, runs through the 43 minutes during the ride, and stands at 10:00.
- The cow isn't in the picture before "No idea.", and nobody ever explains it. After the undo the jam pops up again, car by car, and there it lies.
- CTRL and Z are missing on Keyboard in every scene. The couple carry the two answers on their heads: 5 falls off, 43 stays.
- The four cards are always in a row under the headline. The one Google Maps is talking about comes forward.
- The last picture is the next film's own hat, with the same code (`src/hat.js`, from round 7.5). Change it there first.

## Changed from the standard kit, in this folder only

- The scoreboard sinks while the camera leaves (as in 6.6), so the stage is never empty.
- The flower heads are joined by a few lines of our own: the finished build only carries the core of three.js, the preview carries all of it.
  Whatever is imported from `three/examples` works in `look` and is missing in the film. `check` finds it.
- Streets, the lifted road and the jam grow out of the floor and shrink back on the spot, before or after the camera moves. Flying past them flickered.

## Measured on the finished files

- 2,208 of 2,208 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project. No black or frozen stretch.
- Flashing: worst patch 22.2% (limit 25%, at 0:19, through the door into the city), red 0.1%. Test it again when the voices change the timing.
- Sound: −14.6 LUFS, true peak −1.8 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors.
