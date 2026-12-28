# Same question, new answer: review notes

Design for AI, 71.5 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- The ways of the balls are fixed lists of six lefts and rights (`way` in `src/props.js`), so the film is the same every time it's drawn.
- The words on the slope make a small poem whichever way the ball falls. That's why it may fall either way.
- The checklist, the glass case, the bucket and the three buttons all stand in front of the one machine.
- The last picture is the next film's own square wheel, copied unchanged.

## Changed from the standard kit, in this folder only

- The sets stand closer together (about 15 units) and sink while the camera leaves. The next one is in the picture before the old one is gone.
  The somersault between sets isn't needed then. The titles, the scoreboard and the button moved too: between them the stage was empty for a blink.
- The cup and the pointer on the scoreboard jump a little lower, so they stay clear of the headline.

## Measured on the finished files

- 2,146 of 2,146 frames each. `deliver`: ALL TESTS PASSED, both files are the same as the project. No black or frozen stretch.
- Flashing: worst patch 21.2% (limit 25%, at 0:42, leaving the slope), red 0.0%. Test it again when the voices change the timing.
- Sound: −14.4 LUFS, true peak −1.5 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors.
