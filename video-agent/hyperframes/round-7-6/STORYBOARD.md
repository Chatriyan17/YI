# One note: storyboard

Same space, camera, lettering and progress line as every round (see the kit). **No voices yet:** the times are estimates.
New here (`src/props.js`): `piano` (one octave, twelve keys as big as cars, each a superpower), `clock` (the alarm clock), `bed` with a blanket that can be
pulled up, `leaf` (a calendar page), `jam` (a window with a traffic jam), `fridge`, `bellPush`, `washer`, `train`.
The rabbits of post 31 (`src/rabbits.js`, their code unchanged) sleep off the party: on the bed, on the rail behind the keys, and again the next Sunday.
The train is long enough to be seen from the side: `train()`, origin on the floor under its nose, `userData.lamps(0..1)`.

The piano in one line: `const p = piano(), u = p.userData; u.press(i, 0..1); u.light(i, 0..1); u.lift(i, 0..1); u.spot(i)` = the place on top of key i
(0 C to 11 B). Origin on the floor, in the middle of its front edge; 17.4 wide, 8.9 deep. Fog starts at 48: a wide shot of all twelve (camera 68 to 74 away)
needs `scene.fog.near = 95; scene.fog.far = 190`.

| Line | What you see | What it's for |
|---|---|---|
| a1 | Sunday, seven o'clock. An alarm clock as big as a wardrobe jumps on one and the same spot behind a bed: RING! Keyboard shoots out of the blanket | The cover, and the stake |
| a2, a3 | A calendar page: SUNDAY. The clock stops in the middle of a ring and tilts | It really doesn't know |
| a4, a5 | Keyboard pulls the blanket over its keys. Very softly: ring? | The big question: can it do anything else? |
| stop, me1 | The doors, then the host's titles | The series |
| q1 | The camera pulls back: it's standing on a piano. Twelve keys, twelve superpowers | The measure |
| k1 | Keyboard slides along the piano and cuddles up. Both play a wave with their keys | The joke: two keyboards |
| c1, n1 | The clock lands on AUTOMATION, and it lights up. You run over all the others: only dust | 1 of 12 |
| k2, n2 | The sign 1 OF 12, and the bells sink. You lift a silent key, and light falls out | Head fake: that's good news |
| m1 | Google Maps on PREDICTION, a window with a jam, the hands turn back | Idea one |
| l1 | Claude on PATTERNS, three thumps on the snooze button, three days in a row | Idea two |
| k3 | Keyboard on SYSTEM with its calendar page. Four notes make a tune | Idea three |
| r1 | The robot throws itself onto all twelve, and everybody flies, the rabbits too. The ugliest sound of the series | Danger: everything at once |
| n3 | You pull it off by one leg. Four keys stay lit, and the tune comes back | The rule |
| les | You hold a small row of keys against a fridge, a doorbell, a washing machine, each on its own stand. The dark keys begin to glimmer | What you do with it |
| win | 13 : 13, and the cup comes down to you | Nobody wins, you do |
| s1 | The next Sunday. The clock takes a breath, sees the calendar, and tiptoes out | Payoff |
| next | Four keys go down by themselves. You wait on the rail, and a train rolls in from the right behind the piano | Rehook |
| end | SUBSCRIBE or FOLLOW, and you press it | |
