# Round 1.1 review notes

AI vs AI, Round 1.1: Communication, in the style of the reel the creator chose on 24 Dec 2026. Two versions, 63.4 seconds,
1080×1920, 30 fps. The script and the voices are the approved ones, word for word. `STORYBOARD.md` says what each shot is for.

## Creative calls

- **The reel's techniques, not its things.** One sand-coloured space, no hard cuts, a headline in two steps, captions in a pill, a
  progress line with flags, clay objects. Its character, road, words and branding are not in here.
- **Lettering.** The reel uses Avenir Next Heavy, which has to be bought. Gantari Black is the closest free one of about 95 measured.
- **The intro is at 0:16**, on the host's "Stop.", after a hook of six lines. An intro at the start would cost the first three seconds.
- **One button is different, nothing else.** YouTube: SUBSCRIBE, Instagram: FOLLOW. Both come up at 1:00.7, get pressed at 1:01.7, and the
  headline says why: DON'T MISS ROUND 1.2.
- **Old AI is black, New AI is lavender, and brick is you.** Brick used to be Old AI's colour. In the new look it belongs to the viewer's
  cursor and to whatever counts against you, so you can always find yourself.
- **The creator's 60-30-10 rule** is measured on the set, without the sand: the space around it is the reel's look.
- **No faces** on the apps: personality comes from movement. The two parents have glasses, which is the joke.
- **No official logos.** The apps are the channel's own objects with name tags.

## Measured on the finished files

- **The files**: `renders/round-1-1-youtube.mp4` and `renders/round-1-1-instagram.mp4`, 1,902 frames, 63.40 s, H.264 and AAC, 43 MB each. The same
  picture until 1:00.9, where the button comes up.
- **Flicker** (`tools/flash.py`, WCAG 2.3.1): the worst patch of view reaches 23%, limit 25%, where the slabs land (0:32). Both pass.
- **Sound**: −14.2 LUFS, true peak −1.2 dBTP. The voices are 18 dB over the effects in the middle, and 2 dB at the closest moment (0:42).
  A speech recogniser that didn't know the script understood 136 of the 141 words over the effects.
- **Timing**: 17 big hits, and each sound starts 24 to 26 ms after its moment in the picture.
- **Colour**, 127 frames: 77% sand. Of everything else, black and white are 72%, lavender 26%, brick 2%. Brick is below the 10% of the
  creator's rule because it's only the cursor, the button and the alerts now.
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

## Looked at

The joined film, four frames for every three seconds, then every changed shot again in the finished file, both endings, and the frames on both
sides of every join between separately rendered pieces.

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

- **The channel's name.** `CHANNEL` in `src/script.js` says "AI vs AI" until the creator sends it.
- **The host's voice.** The creator says the clone's pronunciation doesn't feel like them. Their own recording can replace it.
