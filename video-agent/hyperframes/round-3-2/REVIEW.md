# One switch: review notes

Design for AI, post 11, 69.5 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW).
**No voices yet**: captions and effects only, the timing is estimated.

## Creative calls

- **All lines are exactly the ones in the script.** The film is about 8 s longer than its estimate: the flips, the hanging on the switch and
  the template joke need air.
- **The switch**: ON is down, so your own weight switches the AI on. PowerPoint's landing knocks it back up to OFF.
- **THE OUTLINE** stands on two posts, not on cords: cords from above ran straight through the headline.
- **The lesson (line 14)**: the three jobs hop over the wall, from your head onto Gamma. The bubble "8 SLIDES, PLEASE" is ours, and so are the
  headings on the cards and the four points on the slide (SKETCH, TEST, LAUNCH, GROW).
- **PowerPoint's panels** are our own drawing, not the product's screens.
- "100 times better" appears nowhere.

## Changed after looking

- The boxes looked like black screens. They now have a hollow inside with walls in four shades, and wider flaps.
- The camera flew back past PowerPoint's panels and failed the flash test (30.5%, limit 25%). Now they fold in the order the light reaches
  them, so the left ones are gone before the camera passes.
- `tools/look.mjs` sometimes gave up while opening its three pages for the flash test, because they wrote the same file at once. Fixed with the newer tool from the kit, which also compared both finished films with the project: SAME.

## Measured on the finished files

- 2,084 of 2,084 frames, 69.5 s, about 40 MB each.
- Flashing (`tools/flash.py`): worst patch 18.0%, limit 25%; red 1.0%.
- Sound: -14.8 LUFS, true peak -1.6 dBTP, effects only. Measured, not listened to by a person.
- `hyperframes check`: no errors. Run again on the final version.

## To do

- [ ] Voices: Keyboard, ChatGPT, Gamma, PowerPoint, Old Computer and the host. Then follow "When the voices come" in the kit's `README.md`.
