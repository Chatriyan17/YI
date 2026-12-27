# Zoom in: review notes

Two versions, 61.2 seconds, 1080×1920, 30 fps, no voices yet. The script's words are unchanged. `STORYBOARD.md` says what each shot is for.

## Measured on the finished files

- **Files**: 1,835 of 1,835 frames, 46 MB each. YouTube ends on SUBSCRIBE, Instagram on FOLLOW. No black or frozen stretches.
- **Flashing** (`tools/flash.py`): the worst patch reaches 23.6%, limit 25%, at 0:28, the landing in the first street. Saturated red 0%. This
  is close to the limit: run the test again when the voices change the timing.
- **Sound**: effects only, −14.5 LUFS, true peak −1.8 dB.
- **Pictures** (`look.mjs same`): both files show what the project says now, 367 pictures compared in each.
- **HyperFrames' check**: 0 errors. It ran before the last camera change (0:35 to 0:37); headlines and captions haven't changed since.

## Fixed on the way

- **The dives flickered** (34.7%). Trees, hills, cities and road markings now sink before the camera falls and grow back on arrival.
- **"How deep does this go?"** was a second dive like the first. The ground now opens in terraces that get darker.
- **"Eight."** The headline touched flag 1 and the caption cut flag 4. The camera stands further back: all eight flags are clear, and the whole
  country is in the picture.

## Changed in this copy of the kit

- `src/film.js`: `scene.userData.dusk(q)` for evening light, `scene.userData.grid` to hide the floor lines.
- `tools/flash.py`: also prints which seconds fail. The test and its limits are the same.
- `tools/look.mjs`, `render.mjs`, `deliver.mjs`: the kit's newer versions, with the `same` test, copied in after the final render.

## Know this

- Between the last scenes the frame is empty for about a third of a second while the camera travels (0:49, 0:51, 0:58).
