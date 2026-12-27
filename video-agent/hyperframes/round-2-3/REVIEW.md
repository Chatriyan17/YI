# The AI scanner: review notes

Design for AI, 65.1 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- The tags turn over and show a question mark, instead of nothing being under them: the big question reads without sound.
- Keyboard says "All AI" from inside the scanner. Three lamps on the roof keep the count: two lavender, one white.
- Old Computer has two cable arms. It lifts the Theme Picker up in front of the light, then hugs it. No headline over "Hi." and the hug.
- The headline shortens step 3 to "3 WHERE'S AI"; the boarding pass says it in full.
- Post 9's teaser: eight question marks on Gamma's screen.

## Measured on the finished files

- 1,954 of 1,954 frames each. `deliver`: ALL TESTS PASSED. No black or frozen stretch found.
- Both files show the current project, picture by picture (`look.mjs same`): SAME.
- Flashing: worst patch 21.7% (limit 25%), red 0%. The first draft failed with 25.8% when Old Computer jumped to the roller: Keyboard moved
  at the same moment and the camera came closer too fast.
- Sound: −14.4 LUFS, true peak −1.7 dBTP. Measured, not listened to by a person.
- `hyperframes check`: no errors. Warnings about the safe zone, density and unread lines remain.
- Between two sets there is an almost empty floor for a moment, because things drop away before the camera leaves (the kit's way).

## For the kit

- Print lying on a card (`decal` on `card`) needs a `renderOrder`, or it disappears behind the card's face at some camera angles.
- `y-verdict.js` here has two new options, `apart` and `away`, for bigger characters and so the cup doesn't cover a logo.
