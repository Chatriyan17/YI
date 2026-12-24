# Round 1.1 review notes

AI vs AI, Round 1.1: Communication, in the style of the reel the creator chose on 24 Dec 2026, with the brands' real logos (the
creator's change of the same day). Two versions, 63.4 seconds, 1080×1920, 30 fps. The script and the voices are the approved ones,
word for word. `STORYBOARD.md` says what each shot is for.

## Creative calls

- **The reel's techniques, not its things.** One sand-coloured space, no hard cuts, a headline in two steps, captions in a pill, a
  progress line with flags, soft 3D objects. Its character, road, words and branding are not in here.
- **Lettering.** The reel uses Avenir Next Heavy, which has to be bought. Gantari Black is the closest free one of about 95 measured.
- **The intro is at 0:16**, on the host's "Stop.", after a hook of six lines. An intro at the start would cost the first three seconds.
- **One button is different, nothing else.** YouTube: SUBSCRIBE, Instagram: FOLLOW. Both come up at 1:00.7, get pressed at 1:01.7, and the
  headline says why: DON'T MISS ROUND 1.2.
- **The real logos.** ChatGPT is its app icon, Claude is its logo by itself (no tile), Google Maps is its pin, YouTube is its play
  button. The keyboard stays the channel's own. They replace the clay stand-ins in every scene.
  - The outlines come from the companies: OpenAI's own package, claude.ai, youtube.com. Google changed its pin in March 2026 and
    gives no outline of the new one, so it's measured on the app's icon.
  - Nothing is drawn on them and nothing is missing. Claude's rays shoot out while it arrives, and are all there after that.
  - ChatGPT's mark clicks round by a sixth of a turn when it's pleased with itself. It looks the same after each click.
- **Claude isn't in the shot over 2022** (0:41). The host talks about 2022, and Claude itself says it "showed up right after".
- **Labels, podiums and numbers carry the teams' colours** now: black for Old AI, lavender for New AI. Brick is you, the cursor, and
  whatever counts against you, so you can always find yourself. The logos keep their own colours.
- **The creator's 60-30-10 rule** is measured without the sand and the logos: the space around the set is the reel's look, and the
  logos aren't ours to recolour.
- **No faces** on the apps: personality comes from movement. The two parents have glasses, which is the joke.

## Measured on the finished files

- **The files**: `renders/round-1-1-youtube.mp4` and `renders/round-1-1-instagram.mp4`, 1,902 frames, 63.40 s, H.264 and AAC, 45 MB each. The same
  picture until 1:00.9, where the button comes up.
- **The logos against the companies' own files** (front view, 720 px): the shape differs on 1.0% of the pixels (ChatGPT), 1.3% (Claude), 0.9%
  (Google Maps) and 0.1% (YouTube), all of them at the edges. In the finished film YouTube's red is 254, 0, 48 (theirs: 255, 0, 51).
- **Against the version before the logos**: only the seconds with a logo in them have changed. In all the others at most 0.03% of the
  pixels differ.
- **Flicker** (`tools/flash.py`, WCAG 2.3.1): the worst patch of view reaches 23%, limit 25%, where the slabs land (0:32). Flashes of
  saturated red have their own count, because YouTube's red is one: 3% at most (0:10). Both pass.
- **Sound**: −14.2 LUFS, true peak −1.4 dBTP. The voices are 18 dB over the effects in the middle, and 2 dB at the closest moment (0:42).
  A speech recogniser that didn't know the script understood 137 of the 141 words over the effects.
- **Timing**: 17 big hits, and each sound starts 24 to 26 ms after its moment in the picture.
- **Colour**, 127 frames: 77% sand, 1.5% the logos' own colours. Of everything else, black and white are 77%, lavender 20%, brick 3%.
  Lavender is less than the rule's 30% because ChatGPT and Claude used to wear it, and brick is less than 10% because it's only the
  cursor, the button and the alerts.
- **Layout, contrast and sound files**: `check` over the whole film, for the Shorts and the Reels safe areas: 0 errors.
- **Joins**: no jump where separately drawn pieces meet, no repeated frames, no one-frame flashes.

## Fixed after the first full render

Three camera moves flickered too much (30 to 40% of a patch of view, limit 25%), and three things ran into the headline:

- **The flight back to 2018** (0:06). 2022 now drops away as the pin takes off, the years on the floor fade while the camera races over
  them, and the traffic jam builds up on arrival.
- **The turn round the birthday wall** (0:23). The cake vanishes first, and you fall off it. The workers behind the wall stand closer to
  it and start bobbing when the camera has arrived.
- **The zero** (0:38). A quarter turn instead of a whole one, and the camera doesn't go so close to the dial. That also keeps your cursor
  out of the headline.
- **"0 LESSONS"** (1:00) sat half under the headline. It's under the voice note now.

## Fixed when the logos came in

- **Behind the wall** (0:24) the logos have their backs to the main light, and YouTube's white came out grey (232 of 255). They get
  1.43 times the colour there.
- **YouTube peeked in** at the edge of the keyboard's shot (0:09). It now comes with the camera.
- **ChatGPT's "hey!"** (0:37) touched the headline, and Claude was cut off at the edge while pushing the S (0:50). Both moved.

## Looked at

The joined film, four frames for every three seconds, then every changed shot again in the finished file, both endings, and the frames on both
sides of every join between separately rendered pieces.

## The logos belong to others

ChatGPT, Claude, Google Maps and YouTube are other companies' brands. The film uses their logos to name the products it talks about,
unchanged, and every line about them is true. It never says or suggests that they made it or paid for it. Keep it that way in the title,
the caption and the thumbnail.

## Not checked

- The sound was measured, never heard. Listen once on a phone before posting.
- How the apps' own buttons and captions cover the picture on a real phone. The safe zones for Shorts and Reels are respected, and
  the progress line sits below them on purpose, as in the reel: nothing in it is needed to follow the story.

## Kept on purpose

- `timeline_track_too_dense` and `composition_file_too_large`: captions, headlines and sounds are generated into one file each.
- `canvas_content_at_edge` and `escaped_container`: the 3D space fills the frame.
- The progress line, its flags and the series name are below the bottom safe line.
- No music. There's no free source for it here that the creator has approved.

## Still open

- **The channel's logo and the host's new line.** The names are UXplained and Design for AI, but the film still says "AI vs AI" and "A design
  series". The change waits in `video-agent/brand/` for the creator's pick of the logo and for the voice.
- **The host's voice.** The creator says the clone's pronunciation doesn't feel like them. Their own recording can replace it.
