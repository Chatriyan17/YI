# No way back: review notes

Design for AI, 66.7 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW).
**No voices yet**: timing is estimated by `tools/draft-timing.mjs`; captions and effects only, no music.

## Creative calls

- All lines are word for word as in `video-agent/scripts/week-2027-01-11.md`.
- The arrow is the star: YOU ADJUST points at the computer, the date lands, and it swings round to IT ADJUSTS.
- UPI is only a word, the cab app is a plain map, Copilot is a word on a block. No payment, cab or Copilot logo, no real website.
- The auto and the cab are our own small models.
- After "Traitor." there is a silence in which Old Computer turns its back.

## Fixed on the way

- The cloud sat behind the headline in the first finished file; it is now smaller and lower.
- The cab's wheel tops flickered (tyre and body at the same depth): the wheels now stand out a little.
- `mergeVertices` isn't in the bundled three.js: the umbrella's skin is indexed by hand in `src/props.js`.
- Kit fix, only in this copy: in `tools/build.mjs`, flags that turn into an answer use `autoAlpha` instead of `opacity`.
  With `opacity` the hidden answer counts as a layout error in `check`.

## Measured on the finished files

- `tools/deliver.mjs`: ALL TESTS PASSED on both. 2,002 frames, 38 MB each.
- Flashing: worst patch 21.2% (limit 25%), red 0.8%.
- Sound: −14.5 LUFS, true peak −1.9 dBTP, effects only. Measured, not listened to by a person.
- `hyperframes check`: no errors, warnings only.
- Looked at both endings (SUBSCRIBE, FOLLOW) and at a picture of every second: no black frames, nothing cut off at rest.

## Known

- Between sets the stage is empty for a few tenths of a second (about 27.5, 51.5 and 56.5 s) while the camera flies, as in the kit.
- The falling phone (27.5 s), zero (35 s) and date (43.4 s) pass behind the headline for a moment as they drop in.

## To do

- [ ] Voices: one recording per character in `assets/voice/`, then `tools/align.py`, `tools/voices.mjs`, `tools/deliver.mjs no-way-back --fresh`.
