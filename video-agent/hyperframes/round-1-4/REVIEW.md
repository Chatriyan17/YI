# One sentence: review notes

Design for AI, fourth post, 73.3 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW).
**No voices yet:** the timing is estimated, with captions and effects only.

## Creative calls

- All lines are as in the script. The seven commands on the blocks are the ones post three counts.
- **The slides are pink from the start**, and nobody says a word until Old Computer asks who picked that colour. Behind the third door you change it.
- **The light goes down twice**, with the evening and with the closed box. The room stays light enough for the black headline.
- The boss's chair is the answer to "Who gave those commands?": it turns round and is empty.
- PowerPoint is shown working by hand and never says that it can't do it another way.
- Gamma never lands, and its logo has nothing drawn on it.

## Measured on the finished files

- 2,199 of 2,199 frames. Flashing: worst patch 13.9% (limit 25%), red 0.8%.
- Sound: -14.6 LUFS, true peak -1.3 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. The warnings are about safe zones, short counters and dense tracks.
- Compared with the project picture by picture (`look.mjs same`): 440 pictures per file, both SAME.
- Looked at as a contact sheet, with the first and last pictures of the film in large. No black or frozen stretches found.

## Changed in this copy of the kit

- `tools/build.mjs`: the haze behind the progress line was always sand and showed as a bright band when the room goes dark. It now follows `dusk()` in
  `src/script.js`. The grey of the running time is a little darker.

## To do

- [ ] Voices: `me`, `ppt`, `gamma`, `pc`, then as in the kit's README, and `deliver.mjs one-sentence --fresh`.
