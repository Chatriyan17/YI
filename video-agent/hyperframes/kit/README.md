# The kit: start every round here

Everything the rounds of Design for AI share: the space, the camera, the logos in 3D, the props, the doors, the host's titles, the
scoreboard, the button, the sounds and the tools. The example in it (26 s) only shows how the parts work: replace its lines and scenes.

## Start

```bash
cp -r video-agent/hyperframes/kit video-agent/hyperframes/round-X-Y && cd video-agent/hyperframes/round-X-Y
```

```bash
rm -rf node_modules renders README.md && sed -i 's/"kit"/"round-X-Y"/' package.json package-lock.json meta.json && npm ci
```

## The order of work

| Step | Command | Takes |
|---|---|---|
| 1. The table: lines, moments, headlines, flags, sounds | write `src/script.js`, then `node tools/draft-timing.mjs` | 1 s |
| 2. The scenes | write `src/a-hook.js`, `src/d-….js` and so on, list them in `src/scenes.js` | |
| 2b. One thing by itself, before it has a scene | `node tools/bench.mjs src/try.js out.png`; the file exports `views = [[x, y, z, distance, turn, tilt], …]` and `make(scene)`; distance 16 shows 4.8 units across. Don't commit it | 2 s |
| 3. Look | `node tools/look.mjs words`, `all`, `12-18/0.4`, `3.2 7.9 --big` | 5 s |
| 4. Flashing, before you render | `node tools/look.mjs flash`; `flash 5-14` = only these seconds, while you fix something | under a minute |
| 5. HyperFrames' own check | `HYPERFRAMES_NO_TELEMETRY=1 npx --yes hyperframes@0.10.66 check --json > renders/check.json` | 40 s |
| 6. Render, sound, every last test | `node tools/deliver.mjs <slug>` in the background | about 5 min for a minute of film |

- Run `draft-timing` again after **every** change to the lines or their pauses, then `look`. `look` builds by itself.
- Look at the pictures, not only at the commands: open the sheets in `renders/look/`. First `all`, then `--big` for every shot. Fix, look again.
- After a change in a scene: `node tools/deliver.mjs <slug> --changed 24,31` (from second 24 to 31; several places: `24-31,45,60-62`). After a change in
  timing or length: `--fresh`. Pieces you don't name are kept as they are, so the last test compares the finished film with the project, picture by picture.
- `check` always warns about the headline's top edge, the progress line, short counters and many timed elements. That's by design. Errors aren't.
- `deliver` must end in ALL TESTS PASSED. Then watch for black, empty or frozen frames in the finished file with a contact sheet of it.

## What you write

**`src/script.js`** is the one table. Parts marked STANDARD stay as they are: the "stop" and "me1" lines, `intro`, `titles`, `verdict`,
`button`, the doors' space, their sounds and the last headline. The line after `me1` sets `titles.GO`. The last line is called `next`.
- Captions: `|` starts the next one. One to three words, **20 letters at most**, or the build stops. Break where a person would breathe.
- Every moment hangs on a word: `J("a1", 2, 0.05)` is just after the third word of line a1. Never type film seconds by hand.
- Headlines: two short lines, the second slides in on its word. Line one up to about 11 letters, line two up to about 14. A counter = `steps`.
- Put big hits just after the key word, not on it. One sound for each thing that moves; sound names are in SFX Kit by Wyzowl.

**A scene** is a function that makes its things once and returns `{ root, from, to, views, shakes, quick, jump, update(T) }`:
- `from`, `to`: the film seconds in which it exists. `update(T)` puts everything in place for any second, in any order: no memory, no
  `Math.random` (use `hash`, `rng`), no timers.
- `views`: `[second, { look: [x, y, z], d, yaw, pitch, roll }, ease]`. The camera travels from each to the next, also between scenes. The
  first view of a set belongs 0.42 s after its IN with `E.io4`. `jump: true` = no flight, it's simply there (only behind the shut doors).
- `shakes`: `[second, 0.3 to 0.7]` for big landings. `quick`: `[from, to, passes]` where small things move very fast and need blur.
- Nothing stands still: at least a `sway`, a hop on a beat, somebody reacting to the speaker.

**The stage.** Sets stand on one floor at z = −82, 20 units apart along x: hook 0, titles 60, your story 80 to 300, `button` 20 further than
your last set. What the camera looks at sits at px (540, 795).

| Distance `d` | px per unit | room left and right of `look` | under 840 px (YouTube's buttons) | top, under the headline |
|---|---|---|---|---|
| 26 | 138 | −3.0 to +2.5 | to +1.7 | +1.9 |
| 32 | 112 | −3.7 to +3.1 | to +2.1 | +2.4 |
| 38 | 94 | −4.4 to +3.7 | to +2.5 | +2.8 |

The floor is about 2.3 below `look`. The captions cover everything lower than 3.1 below it (at d = 32). So put crowded shots a little to the left.

## What is there already

- **Logos** (`src/logos.js`, re-exported by `objects.js`): `chatgpt`, `claude`, `pin` (Google Maps), `youtube`, `whatsapp`, `gamma`, `powerpoint`,
  `swiggy`, `gemini`, `photos` (Google Photos). Each is the company's own file as a solid object, and a front view of it was laid over that file: 0.1 to 1.3% of
  the pixels differ, all at the edges. `userData.talk(T, 1)` moves it with its voice; `chatgpt` also `turn(T, beats)`, `claude` `spark(T, { in, flares })`, `gamma`
  `float(T)`, `photos` `spin(T, beats)`: one slow turn, and it rests the way Google draws it. Google Photos has soft gradients on the same shape since November 2025;
  that file wasn't to be had on 28 Dec 2026, so this is the one with four plain colours from Google's own logo server.
- **The cast without a logo:** `computer({ screenName: ["line", "line"] })` with `show(name)`, `keyboard()` with `press(T, 1)`, `coin()` = the host,
  `cursor(color)` = you, in every shot, `face()` it to the camera. `robot()` = our own tin robot (`who`: `robot`): `walk(T, 1)`, `arms(left, right)`,
  `reach(…)`, `look(yaw, tilt)`, `wind(T, turns)` for the key on its back. It makes the mistakes no real product may make on stage.
- **Props:** `slide(kind, { theme })` with `DECK` (eight cards), `SLIDES`, `THEME` (plain, dark, bubblegum); `promptBox(lines)` with `type` and `press`;
  `plank(word)`, `keycap(word)`, `tally([1, 2, 3], size)` with `run(T, beats)`, `standing(word, size)` + `rain`, `term("Term 03/70", …)`,
  `scoreboard(before, after)`, `bubble(text)`, `phone(draws)`, `trophy`, `badge("check" or "cross")`, `gear`, `slab`, `scale`, `cord`, `liveLine`, `crowd`, `cake`.
- **The twelve superpowers** (`src/powers.js`, shared by 7.2 to 7.8): `powerCard(i)` with its own picture and name (`POWERS`; its back is the blank card of 7.1, `light(p)` wakes it up),
  `powerBox(i)` = the three boxes YOU, SYSTEM and WORK, the same as the closed ones at the end of 7.1 (`lid(p)`, `word(p)`), and `powerIcon` for a key or a sign.
- **Notes:** a sound called `note-c4`, `note-cs4` (s = sharp) up to `note-b4` is one note of a soft little piano. `tools/sounds.mjs` makes it itself, octaves 3 to 5.
- **Whole scenes:** `t-travel.js` (you somersault over the empty floor between two sets, by itself), `b-doors.js` (AI VS AI), `c-titles.js` (the host, Design for AI, UXplained), `y-verdict.js` (the scoreboard; `won: []` is a draw, with `prize: true` nobody wins and the cup, YOU on its foot, drops next to you (7.6),
  `apart` and `away` give big characters more room, the cue `ALL` makes both sides jump again), `z-button.js` (SUBSCRIBE or FOLLOW).
- **Never an empty stage, without the somersault:** let the sets stand only 15 apart and sink while the camera leaves (`OUT + 0.08` to `OUT + 0.38`), so the next one is in the
  picture before the old one is gone. In `scenes.js`: `titlesAt({ x: 69, close: true })` instead of `titles`, `close: true` for `verdict`, no `travel()`, and `button` 14 after your
  last set. Then run `look flash`.
- **A light that goes down:** export `dusk(T)` (0 to 1) and `NIGHT` (a colour) from `src/script.js`: the space and the haze behind the progress line
  follow by themselves. One scene alone can do it too, with `scene.userData.dusk(q)` in its update; `scene.userData.grid.visible = false` hides the lines
  on the floor there. If `NIGHT` is really dark (4.4: `#43363F`), headline and progress line turn light by themselves. Black things vanish in it, so give
  them a cone of light. White and coloured things turn muddy there, and logos grey: also export `DIM = [0.12, 0.1, 0.34]` (6.7, 7.1), then the lamps stay on
  and only the space goes dark. A round with its own `room` in `props.js` (1.4, 4.1, 4.3, 4.4) dims its space itself: leave this `film.js` out of it.
- **Moves** (`src/lib.js`): `actor(add, object, { k, sh })` = a thing with its shadow: `drop`, `hop`, `walk`, `at`, `sway`. Also `pop`, `stamp`, `jolt`, `seg`, `mix`, `kf`,
  `size`, `show`, `shock`, `burst`, `card(w, h, r, draw)` for anything flat with an edge, `decal` for print on a thing, `rbox` + `mat.black()` for a thing.

New things for a round go into its own scene file, or into its own `src/props.js` if two scenes use them. **Look here first**: the finished rounds
have these, each with a line in the file that says where its origin is. Copy the function with what it needs, and change it enough to fit your story.

| Round | Where | Things |
|---|---|---|
| 1.3 | `props.js` | `block` (a heavy word), `bowtie`, `button2` (a button with a command on its back), `feedPhone` (a feed you can swipe) |
| 1.4 | `props.js` | `fan` (eight slides in an arch), `moon`, `jobs`, `chair`, `clicker` (a counter with a button), `seesaw`, `box` (closed, with three doors), `calendar`, `room` |
| 1.5 | `props.js` | `sign`, `book`, `door`, `coins`, `cloud`, `rainfall`, `umbrella`, `auto`, `cab`, `arrow` (a huge one that swings round), `date`, `tower`, `present` |
| 2.1 | `elephant.js`, `props.js` | `elephant` (it blinks, waves, walks), `cloth` (falls, is pulled off, shows what's below), `sign` (a board on a stick), `asDiagram`, `twoSided` |
| 2.2 | `props.js` | `biryani`, `steam`, `lid`, `cloud` (a thought), `bag`, `mapBoard`, `miniMap`, `house`, `restaurant`, `bell`, `tag` |
| 2.3 | `props.js` | `gate` (a scanner with a belt), `app` (a window with buttons), `picker` (the paint roller), `secCap`, `heart`, `pass` (a boarding pass), `stamper`, `wipe` (print that appears) |
| 2.4 | `map.js`, `e-year.js`, `f-photos.js`, `g-plug.js` | `country` (a land from above that opens in terraces), `cities`, `streets`, `house` (a door that opens, a lamp), `flag`, `clouds`, `path` and `rider` (a long camera dive with the cast along), a photo album on a phone, `2005` as an armchair, a plug and a socket |
| 3.1 | `props.js` | `theatre` (a stage with a curtain), `plug`, `socket`, `cable`, `screen`, `tape` (measures), `tile`, `wallSwitch` |
| 3.2 | `props.js` | `wallSwitch` with `lever`, `emptyBox`, `typed` (text that writes itself), `lightCord`, `pool` (light on the floor), `panel`, `chair`, `desk`, `undoKey` |
| 3.3 | `props.js` | `turning` (a slide that turns strip by strip), `bigKey` (keys as big as cars), `undoIcon`, `doorway` (a door with a sign that lights up), `cart` (a slide on wheels), `stone` (a tablet), `dust`, `ropes` (a boxing ring), `towel`, `dial`, `tea`, `shopping` (a list on paper), `sticker` (AI) |
| 4.1 | `props.js` | `peeler` (a sticker that rolls up), `block` with `torch` and `torchlight` (a light that walks over the words), `sweat`, `helper` (the AI as a disc with an arm that grips and lifts), `yes` (a big button), `milk`, `trolley`, `arrow` with `place` (a signpost that swings round, printed on both sides), `step`, `spark`, `glitter` |
| 4.2 | `props.js`, `scenes.js` | `balance` with `tilting` (a scale as big as a house that swings and settles by what lands in its pans), `weight` (iron, with a word), `under` and `hatch` (things come up through the floor), `feather`, `outline` (eight pages), `lens`, `suitcase`, `belt`, `meter`, `stopwatch`, `theatre`; `turnBack` (the camera goes once round something and doesn't have to unwind) |
| 4.3 | `props.js` | `bulb`, `foot`, `stem`, `lamp` (an idea in three parts that lights up), `halo`, `pool` and `pendant` (warm light), `theatre`, `paddle` (a red X that turns into a tick), `fridge` with `list12`, `thing` (twelve groceries), `cart` with a counter, `shelf` without an end, `labels`, `refill`, `table15`, `corner` |
| 4.4 | `props.js`, `telugu.js` | A museum at night: `hall` (columns, a carpet), `glassCase`, `stand` with `plate` and ropes, `spot`, `cone`, `pool` and `specks` (light with dust in it), `guard` (Old Computer with a cap and keys), `shop`, `trolley`, `cloth`, `chest` (drawers that open, empty), the reel on a phone, `step`; the Telugu line as print (`printTelugu`) or as solid signs (`telugu3`) |
| 5.1 | `props.js`, `e-top.js` | `step` (a stair with its name, rises out of the floor), `bill` (folds like a fan, a line of light reads it), `baton`, `robot`, `chat`, `stopwatch`, `screw`, `weight`, `calendar` (rings), `balance`, `phone` with three pieces, `cup` |
| 5.2 | `python.js`, `props.js` | `python` (a snake as long as you like that crawls along any path), `little` (a worm that straightens up and becomes `</>`), `bigScreen` with `deck` (eight slides on a screen as tall as a house), `seat` and `mate` (a colleague with a laptop), `lamp` (a globe with a number that lights up), `lectern`, `block` with `PILE` (a mountain of work), `stone` (slabs that fall like dominoes), `sheet8` (an outline of eight lines) with `words`, `lens`, `armchair`, `blueprint` on a `table`, `tick` (drawn by hand), `crane`, `storey` and `roof` (a house that is built), `shop` (sliding doors), `trolley` |
| 5.3 | `props.js`, `roll.js` | `onions` and `onion` (forty that roll, pour and pile up), `frontDoor` (as tall as the stage), `trolley` (wire, wheels, a squeak), `milk`, `flour`, `bread`, `carrots`, `why` with `string` (a label that says the reason), `openFridge`, `job` (three keys), `bigMilk` (a window, a level, a bell), `list` (lines lift off), `flourShelf`, `till` (as big as a shed), `hatch`, `askWindow` (ARE YOU SURE?), `page` (a calendar page that turns), `pot`, `apron`, `brain`, `veiled` (a tower under a cloth), `post`, `dolly` |
| 6.1 | `props.js`, `d-towers.js`, `e-doors.js` | `tower` (four rooms; its whole front falls over) with `nameplank` across three of them, `brain`, `cloth` (over a head), `question` (a ball that changes its print), the things in the twelve rooms, `lift` (a tray on ropes), `popcorn`, `solidBubble`, `doorTower` (four names, four doors, light or dark behind them); `mist` (what stands still turns pale while the camera travels, only the ones on the move stay clear) |
| 6.2 | `props.js`, `d-cut.js` | `piece` and `answer` (heavy printed blocks, pieces of a sentence), `machine` (a typing machine as big as a house, the paper comes out at the front), `paper` (an endless sheet), a blade over a belt that cuts words, `pillar`, `mist`, `cloth`, `steam`, `hourglass`, `stopwatch`, `tape`, `counter`, `battery` (clear, with a level that sloshes), `curtain`, `street` (an answer that rolls up), `dial`, `postcard`, `whiteboard` |
| 6.3 | `props.js` | `okButton` (round to square, as real geometry), `drawing`, `plate`, `board` (a whiteboard on wheels), `sponge`, `smear`, `curtain`, `chat` (a long paper with a torn end), `heap`, `lens`, `drawer` (as long as a corridor), `dust`, `windowPane`, `lamp` (a warning light), `summary`, `desk`, `bell` |
| 6.4 | `props.js`, `hotel-front.js` | `library` (four shelves of books that fly together) with `ice` (one clear block round it, the frost climbs up), `counter` (a number on a foot that turns), `bigDesk` with `clerk` (a small app window with one arm that writes notes), `note` (the words write themselves), `word` (a plate to throw), `dog` (walks, sits, wags, a key on its collar), `board` (a whiteboard on wheels), `desk`, `bell`, `drape`, `gradCap`, `drawer` (a chest with one as long as a corridor), `keep` (a switch as big as a door), `sash` (a window with a blind), `bin` with a lid, `hotel` |
| 6.5 | `props.js` | `hotel` and `castle` (painted fronts as thin as a board, on wooden props; they fall over you and you stand where the opening comes down), `sheetOver`, `dustRing`, `sureRobot` (the tin robot with a gauge that always says SURE; its chest is a door with an empty chair behind it), `carpet` (a map that rolls out), `sham` (a word as thin as cardboard), `stone` (a word cut in stone), `block`, `gap` (a place that is still empty), `glint`, `bigBook` (gold, its pages turn) with `moth`, `answer` (a board that turns solid, one word crossed out and corrected), `pencil`, `lens`, `star`, `land` (falls onto its spot without crossing the headline) |
| 6.6 | `props.js` | `ballMachine` with `ball` and `way` (a ball falls through pegs into a cup, for any second, from `T` alone), `cat` (as big as a house: eyes, ears, tail, a paw that pushes things off), `rail` with `money` (a ruler as a slide), `receipt`, `birthday` (cards), `yearCake`, `table` (with a drawer), `armchair`, `checklist`, `sign` (OUT OF ORDER, on strings), `perfect` (one ball in a glass case), `bucket`, `bigButton`, `shelf`, `squareWheel` with `rolling` and `tumble` (it really rolls over its corners); in `f-luck.js` the camera rides along inside the machine |
| 6.7 | `props.js`, `town.js` | `plate` with `leaning` (the whole stage on a ball: it tips and swings by what lands on it, and whatever stands in its `deck` leans along), `door` (a question as big as a garage door that swings up), `parcel` on a `belt`, `heart`, `maker` (a machine with a gate) with `chair` (thirty of them don't flicker) and `roundChair`, `weight` (an iron block with a word), `terms` (one card, two terms, one lit at a time), `cup`, `sign` |
| 7.1 | `props.js`, `things.js`, `town.js` | `phoneTown` (your phone as a town square at night, the apps are houses) with `appHouse` (light, a shadow behind the window, a roof that opens), `halo`, `pool`, `cone`; one set for nearly the whole film, the camera moves about in it. `notepad` with `hand` and `writeOn` (your handwriting appears at your tip), `snap` (printed photos), `beach` (a photo as big as a wall: a frame round a face, a stranger who vanishes), `note` (from crumpled to neat), `frame` (a picture grows in it), `shop` (a website as big as a room), `plainWords`, `router`, `torch`, `bulb`, `bigBox`, `powerCard` |
| 7.2 | `props.js`, `march.js`, `tap.js` | thick soup that runs: `stream`, `puddle`, `wave`, `swell`, `plop`, `dollop` (on a head), `march` (the robot walks and leaves a trail of it); `pizzaBox` (a lid, a floor that falls out, it soaks), `openBox` (the three boxes of `powers.js` with a front that folds down), `pot` and `bowl` (as big as bathtubs), `ladle`, `spoon`, `stove`, `bell`, `cookHat` (for the robot, never for a logo), `slip` (an order on a wire), `ask` (a question with a box to tick), `pair` (two words that belong together), `mic`, `plinth`, `cone`, `letter`, `steam` |
| 7.3 | `props.js`, `kitchen.js`, `g-jam.js` | One kitchen for nearly the whole film: `bigTap` (as tall as a house; a drop as big as a car swells, hangs and lands), `water` with `waterAt` (a calm surface that sends out rings; things float on it), `potLid` (a boat), `wall` (two halves that open a step further each time, with morning behind them), `longPaper` (comes from a roll, a word lights up), `photo` with a ring that closes round one part, `drawTap`, `tapVideo`, `washer` (as big as a swimming ring), `packet`, `pillow`, `crooked` (letters that dance), `wallClock`, `openDoor`, `scooter`, `jam` (toy cars bumper to bumper) |
| 7.4 | `props.js`, `cow.js`, `city.js`, `places.js`, `camera.js`, `hat.js` | One world for nearly the whole film, with a road through it (`way`): a bridge in a jam, a small road past `house`, `washing` on a line and a `stall`, and a wedding. `cowBig` (as big as a bus: chews, blinks, a flower in its mouth), `city` (a town from above, with cars and a route) and `glass` (the same town once more as a sheet per Saturday), `scooter`, `ring` (a gold swimming ring), `jam`, `live` (a video call on a phone), `bigClock` (a station clock, `time(minutes after nine)`), `numberDoor` (a number as big as a door that swings open), `arch` (of flowers), `couple` (CTRL with a bow tie, Z with a veil), `smallBook`, `flag` |
| 7.5 | `props.js`, `herd.js` | `topHat` (as big as a house, things come out of it), `rabbit`, `rabbits` (hundreds, each with its shadow) with `slots`, `toss` and `land` (a heap that really piles up, for any second), `clapping` and `clapWord`, `garland` (warm lamps), `carousel` (a stage that turns, three stands on it), `note` (from crumpled to neat) with `hand` (your handwriting), `hoop` (with a thin skin), `balloonRabbit`, `ruleMachine` (a horn, a lever, a spring: trigger and action), `strip` (paper without an end), `doorSwitch` (ON or OFF, as big as a door), `glove`, `sign` |
| 7.6 | `props.js`, `room.js` | `piano` (the twelve superpowers as keys as big as cars: `press`, `light`, `lift` and `spot` for each one, `PIANO.KEYS` says which is where), `clock` (an alarm clock: bells that sink, a hammer, feet), `bed` (the blanket can be pulled up), `train` (a white one, also from the side), `washer`, `fridge`, `bellPush` (a doorbell), `days` (a calendar page), `leaf`, `jam` (as a picture on the wall), `rays`, `glint`, `tone` (a note to look at), `zed`, `confetti`, `dust` |
| 7.7 | `props.js`, `laundry.js`, `rocket.js` | `washer` (a washing machine as big as a house: its door, its lamps, the dial WASH, RINSE, SPIN; what it does with whatever gets in is in `laundry.js`: `shaking`, `suds`, `squeeze`, `pour`), `chain` with `track` (a train that follows any path, also in circles), `train` (only its front, as tall as a house), `rails`, `foam`, `steam`, `hall` (a ticket window high up in a wall), `clock` (a station clock, `set(minutes after nine, seconds)`; you can hang on its second hand), `board` (departures, forty rows), `stair` (a piano key with its superpower on it, comes up out of the floor), `typewriter` (Keyboard's Mom), `saidBlock` (SAID in front, MEANT behind), `wish` (a wish in a frame), `sticker` (`peel(p, dir)`), `ticket`, `carpet` (a ticket that unrolls), `pay` (a button you decide on), `plate`, `suitcase`, `lamp`; `rocket.js` = the box of 7.8 |
| 7.8 | `props.js`, `machines.js`, `things.js`, `piano.js` | `rocketBox` (a white box as big as a car with a rocket on its back, any number on it: `fire`, `open`, `roll`), `rocket`, `snailBox` (the slow one), `loco` (the Rocket of 1829, with steam and a wagon) and `press` (a wooden printing press: `turn`, `sheet`), both also small: `miniLoco`, `miniPress`; `carriage`, `desk` (for a quiz, goes up and down through the floor) with `cutAtFloor`, `forbidden` (a crossed-out word with lamps), `book`, `stand` (a market stage), `coins` (they pour into a heap), `moth`, `trail` (smoke that stays where it was made), `slipOf` (a receipt), `cap3` (your cap), `airCon` (as big as a bus: `glow`, `lift`, `louvre`), `windowWith` (a curtain that breathes), `ctrl` (with a bow tie), `hand` (your handwriting), `falseKey` (a key that turns into a dial), `piano` (7.6) |

## Rules

- The series bible, `video-agent/series/rivalry.md`, decides. In short: no section or round numbers in anything seen or heard; only true lines;
  no number nobody measured; the logos stay exactly as they are, with nothing drawn on them, never folded, hidden or covered.
- Sand, black, white, lavender (New AI), brick (you, and what counts against you). Only logos bring other colours. Small food or weather may have a little.
- Everything important inside px 120 to 888 across and 288 to 1248 down, and left of 780 below 840. `look` draws the line.
- No voices, no music, nothing from ElevenLabs without the creator's yes. Effects come from the CC0 kit and cost nothing.
- Sound files, voices and videos never go into git (the repo is public). `.gitignore` takes care of it.

## What went wrong before

- **Flashing.** Flying past bubbles, confetti, stripes, letters or a wall of tiles fails the test. Let a set drop away (`- 7 * go`) before the camera
  leaves, and let small parts appear after it has arrived. Not too early, or the floor stands empty: `go = seg(T, OUT - 0.1, OUT + 0.26, E.in3)`, then `look flash`. No rain of small black things, no spinning words, no rattling camera.
- **A logo with a soft edge larger than its smallest curve** closes its own gaps. Compare a front view with the file, always.
- **Two things in the same place** cut into each other: stagger them by 0.7 in z.
- **A label under the headline** disappears. Keep things below the "top" of the table.
- **A headline on something black** can't be read. Move the camera back until the black thing is under it. Where that isn't possible, `export const EDGE = true;`
  in `src/script.js` gives the first line a sand-coloured edge (4.2; not for a film with `dusk`). A set taller than the space below the headline (6.1: three towers):
  `export const VEIL = () => [[from, to], …]` lays a veil of sand between the set and the headline for those seconds.
- **Something that rides on a moving thing** (a word on a falling plate, a character on a cart) must be placed after that thing in `update(T)`, or it stands where
  the thing was one picture ago. Only `deliver`'s comparison finds this (6.3).
- **A thing without its shadow:** an actor's `drop()` hides both until it lands, and `hop()` or `at()` doesn't bring the shadow back. Call `show()` after them.
  `look` draws in order and doesn't show it, the finished film does (6.5).
- **First the size, then the place:** `a.k = …` comes before `a.hop(…)`, which uses it. The other way round, the first picture of each piece has an old size (7.1).
- **Every picture follows from `T` alone.** The film is drawn in pieces, side by side: a value kept from the picture before (a snake's place on its path) is wrong at the
  start of each piece (5.2). A thing that was put somewhere once has to be put there again in every picture, also after its part is over: a piece that began after the
  soup had run out had no puddles (7.2).
- **Things that fall in from above** cross the headline. Let them start below it and grow while they fall, like the letters of a word do now (`rain` in `lib.js`), come out
  from behind its black bar, like the cup (`y-verdict.js`), or come from the side. Rounds 1.2 to 6.3 were made with the older `rain`: there the letters of DESIGN FOR AI
  pass the headline for a moment. Copy `rain` over when such a film is drawn again anyway, with its voices.
- **Running past a shelf** flickers with many narrow boxes, not with a few wide ones. A magnifier that stops at every thing flickers, one that glides doesn't.
  Small letters flicker under a camera shake: keep it under 0.15 there (4.3).
- **Swiggy's mark from the side** closes the notch of its S: let it look at the lens. **Logos in the dark** turn grey: `relit(logo, 2)` from `logos.js` (4.3).
- **Hundreds of small things in the air** fail the flash test by far (7.5: rabbits, 83%). Let about thirty fly, and the rest come up out of the floor together.
- **Foam and bubbles** shrink where they lie. Blown out of the picture they fail the flash test (7.7). The same goes for anything that shakes or blinks faster than three times a second.
- **Two setters that need each other** (how high, how bright) show the state of the picture before: let each one work out everything from the values it keeps (7.7's `stair`).
- **Something that grows out of the floor** starts a hair above it, and its print fades in, or a whole icon pops up within one picture (7.6).
- **Print on a card** vanishes behind its face from some angles: give the decal a `renderOrder`.
- **A wall seen exactly edge-on** shines through what stands in front of it as a hairline: draw the walls first and the front after them (`renderOrder` and `depthFunc`
  in 6.1's `props.js`). A `blob` can shine through a thin floor just above it (a box, a tray): switch off its `polygonOffset` there (6.1's `d-towers.js`, 7.2's `kitchen.js`).
  And a shadow on a lid lies above the lid's floor, not in it (7.3).
- **Flags on the progress line:** `build` says when two in one row lie on each other. Change a row or a side in `FLAGS`.
- **A camera that travels past a set full of stripes** (floors, shelves, windows) flickers. Let the set stand in a pale mist while the camera moves, and keep only
  the ones on the move clear: `mist` in 6.1's `d-towers.js`. It also shows who to watch.
- **Things that aren't there:** everything from `three/examples`: the preview has it, the finished film doesn't (`check` finds it, 7.4). Also `mergeVertices` in this three.js, and `tone-step-6` in the sound kit (1 to 5 only).
- **A render dies** with the shell that started it: run `deliver` as a background job and wait for its message. Finished pieces are kept.
- **The picture test names the same single picture again and again:** two surfaces at the same depth flicker there (the cab's tyres in 1.5). Drawing it
  again doesn't help, move one of them by 0.02.
- **A long dive is slow to draw:** motion blur takes up to 14 passes a picture. Round 2.4 needed 43 minutes. Trees and houses that are away during the dive save time too.
- **A bass hit alone** is silent on a phone. Every hit needs something above 300 Hz.

## When the voices come

One recording per character in `assets/voice/`, named like the keys in `WHO` (`me.mp3`, `gpt.mp3`, `gamma.mp3` …), then `pip install pocketsphinx numpy`,
`python3 tools/align.py`, `node tools/voices.mjs --dry`, `node tools/voices.mjs`, and `node tools/deliver.mjs <slug> --fresh`. Pictures, captions and sounds
follow the voices. A word the tool doesn't know gets its sounds in `PHONES` in `tools/align.py`. Rounds 1.3 to 3.3 were made
before the last fixes: copy `src/c-titles.js` from here into the round first (a shorter empty moment after the host's name) and `src/t-travel.js` (not in 3.1), add
`travel()` as the last entry of `src/scenes.js` (you somersault where the floor stood empty). Rounds 4.1 to 7.8 are up to date (6.6 and 7.2 to 7.8 need no somersault). Copy `tools/build.mjs` into
every round up to 7.5: in the older one a flag's pole can run through the flag below it (1.3, 3.3, 4.1, 4.2, 5.3), and it doesn't name flags that lie on each other (3.3, 5.2). Look at every change of set, and run
`look flash` on the new timing: 2.4, 3.1, 4.2, 4.4, 5.3, 6.1, 6.3, 6.5 and all of 7.1 to
7.8 are close to the limit (22 to 24.8% of 25%; the closest are 6.5 at 0:57, 7.6 in its first second and 7.8 at 0:39, on the way to the press's letters). In 6.2 the five seconds of the race are the `gap` of line `w1` in `src/script.js`: five true seconds, whatever the voices do.
