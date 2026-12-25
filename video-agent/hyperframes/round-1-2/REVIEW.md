# Learning curve: review notes

Design for AI, second post, 65.6 s, 1080×1920, 30 fps, one version for YouTube (SUBSCRIBE) and one for Instagram (FOLLOW).
**No voices yet**: the creator asked on 25 Dec 2026 to finish the film first and add them later.

## Creative calls

- **Timing is estimated.** `tools/draft-timing.mjs` writes `src/timing.js` from the script, at the pace of post one's voices. The film
  has captions and effects only.
- **The wrong command is `dit`.** That's exactly one wrong letter; the script notes had `dri`, which is two letters swapped.
- **WhatsApp** is the symbol in the logo on whatsapp.com. Its voice note is a recording and is never shown as AI.
- **The hill has no numbers.** The book gives none. AI is almost flat, not flat.
- **No section number** is seen anywhere. The doors say AI VS AI, Design for AI, On UXplained.
- The camera leaves some sets only after everything has dropped away: flying past the message bubbles and the confetti failed the
  flashing test (27.5%, limit 25%).

## Measured on the finished files

- 1,968 frames, H.264 and AAC. Flashing (`tools/flash.py`): worst patch 21.8%, limit 25%; red 0%.
- Sound: −14.6 LUFS, true peak −1.3 dBTP, effects only. Measured, not listened to by a person.
- WhatsApp's logo against its own file, front view: 0.1% of the pixels differ, all at the edges.
- `hyperframes check`: no errors. The warnings are the progress line sitting low, as in post one, and short counters.

## To do

- [ ] Send "giv me a tomatoe soop recipy" to ChatGPT and to Claude. Both must answer with a recipe, or the test has to change.
- [ ] Voices. Put one recording per character in `assets/voice/` (`me`, `gpt`, `claude`, `wa`, `kb`, `pc`), then `tools/align.py`,
      `tools/voices.mjs`, `tools/build.mjs`, `tools/render.mjs all`, `tools/finish.mjs` and every check. The real timing replaces the
      estimate, so the whole picture is drawn again. Check that both tools accept the new names (`wa`, `pc`) first.
