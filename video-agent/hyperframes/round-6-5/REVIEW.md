# Five stars: review notes

Design for AI, 69.4 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW). **No voices yet:** the timing is
estimated, with captions and effects only. The lines are the script's, word for word.

## Creative calls

- Everything made up is a flat painted board on two props: the hotel, SYDNEY, the castle. Everything true is solid: CANBERRA is stone.
- The hotel and the castle fall the same way, over you, and you stand where the opening comes down both times. The second time it's the joke.
- The gauge on the robot's chest says SURE and stays on full in every scene, also when it's wrong.
- Two whole seconds belong to the viewer: the gap after LITTLE and the gap after IS.
- In the lesson the answer starts as a thin board. When it's been checked and corrected, it turns solid.
- The pin never bends and nothing is drawn on it. It says no by turning, like a head.
- The map is ours: no real street names, no real building.
- The ball machine and the cat are copied from the next film (`src/p25.js`), not redrawn. If they change there, copy them again.

## Changed after looking at the whole film

- Rebuilt: SYDNEY and CANBERRA. The stone hid half of SYDNEY, just when you should compare them. Now both words can be read, one behind the other.
- The robot stands clear of the words it pushes in, so PARKED can be read.
- The cobweb no longer lies over the F of FACT CHECKER, and you no longer stand in front of the H of Hallucination.
- The pencil stays in your hand. Before, it hung in the air.
- Less dust when the answer turns solid: the flash test was very close to its limit there.

## Known

- `check` has no errors. Its warnings are the usual ones: big 3D words and captions fading in, small flags on the progress line.

## Found by the last test

- In the finished film the pin had lost its shadow after its flight behind the board (second 11). `drop()` hides an actor's shadow before it lands and
  `hop()` doesn't bring it back: call `show()` after them. Fixed, and that part drawn again.

## Tests on both finished files

All passed: size, 2083 of 2083 frames, sound length, loudness -14.4 LUFS, peak -1.5 dB, pictures the same as the project. Flashing: worst patch 24.8% of
the 25% allowed, second 57.5, so it passes with little room. Don't add anything bright there. The last second says SUBSCRIBED in one and FOLLOWING in the other.
