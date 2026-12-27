# Seven commands: review notes

Design for AI, third post, 71.0 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW).
**No voices yet**: they come later, so the timing is estimated and the film has captions and effects only.

## Creative calls

- No line was changed. The seven spoken commands (layout, box, drag ...) have no caption: the blocks carry the words, and a caption hid them.
- The bow ties are only on our own COMMAND blocks, never on a company's logo.
- The lesson runs on two tracks: you take three steps, Old Computer repeats exactly those three.

## Measured on the finished files

- Both files: 2,130 of 2,130 frames. −14.7 LUFS, true peak −1.6 dBTP. The sound was measured, not listened to by a person.
- Flashing (`tools/flash.py`): worst patch 17.5%, limit 25%; red 1.9% (YouTube) and 1.8% (Instagram).
- `hyperframes check`: no errors, only warnings.
- Looked at one picture a second of the YouTube file, and the end of both files: SUBSCRIBE in one, FOLLOW in the other.
- `tools/look.mjs same`: both finished files show what the project says now (426 pictures compared in each).
- No black pictures. Nine short moments show the headline without objects while the camera changes sets: 0.2 s at most, except
  0.43 s right after the intro (21.4 s).
- Falling objects (the trophy, the menus) pass behind the headline for a moment. It stays readable.
- The logos come unchanged from the kit. They were not compared with the companies' files again.

## To do

- [ ] Voices: one recording per character in `assets/voice/`, then the steps in the kit's `README.md` and `deliver.mjs --fresh`.
