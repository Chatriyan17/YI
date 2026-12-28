# One post, one chat: from the script to two finished videos

For a chat that makes one post on its own, side by side with other chats. Work straight through to the end. The creator doesn't want to be
asked for approval on the way: decide, and say at the end what you decided.

## 1. Read this, and only this

1. `video-agent/series/rivalry.md`: the rules, the look, who the characters are and how they move.
2. Your post in its week file (`video-agent/scripts/week-….md`): the lines, who wins and why, the score, the shots, the facts, titles and captions.
3. `video-agent/hyperframes/kit/README.md`: the order of work, the commands, the measures of the stage, what went wrong before.
4. The kit's `src/script.js`, `src/a-hook.js`, `src/d-story.js` in full (short, they show how it's done), then `src/objects.js` and `src/lib.js` as you need them.
   A finished film made of the same parts is in `video-agent/hyperframes/round-1-2/src/`: look there when you want to see how a bigger scene is built.

## 2. Your own place

One folder, `video-agent/hyperframes/round-X-Y`, and one branch, the one this chat was opened with. Change nothing outside that folder: other
chats work next to you, and the chat that opened you brings everything together (the kit, the bible, the week files, `CLAUDE.md`). If something
in the kit is broken, fix it in your copy and report it. No pull request. Don't start other agents or chats.

## 3. What it has to be

- **The first picture is the cover.** At second 0 the stage is already full: a character stands there and something is happening or about to. Never
  an empty floor, never a blurred first frame. What's at stake is clear within three seconds, with the sound off.
- **Things, not slides.** Every idea is an object you could push, stack, drop, open or unplug. Never a talking logo next to a text.
- **Big.** The main picture in your script is the star: build it larger than feels right, let it land with weight, let the floor answer.
- **Something new every two to three seconds:** a new thing, a move of the camera, a reaction. Whoever is spoken to reacts. Nobody stands still.
- **You're in every shot.** The brick-coloured cursor is the viewer: it does the work, gets into trouble and wins at the end.
- **Jokes need air:** half a second after the punchline in which only a face, a tilt or a drop answers.
- **The headline stays readable.** It's black, so nothing black may stand or move behind it, not even for a moment. Move the camera back, lower the thing or light
  the place (`dusk`, `NIGHT` in the kit). One film had to be drawn twice for this.
- **With the sound off** the pictures and the headline alone still tell the lesson. Say it once in plain words, on the host's line.
- The shots in the script file are a plan. If you see a stronger picture for the same line, build that one. The lines, the facts, the winner, the
  measure and the score stay as they are. If a line truly doesn't work, change as few words as you can and report it.
- **Length:** a script of 130 to 140 words comes out at 70 to 78 seconds. Not longer: short pauses, except after a joke.

## 4. The order of work

1. Copy the kit, fill the table in `src/script.js`, write `STORYBOARD.md` (one line per shot: what happens, what it's for). **Commit and push.**
2. Build the scenes one after the other. Look at each one as soon as it runs. **Commit and push after every scene:** the machine can disappear and
   the plan's limit can stop you in the middle, and only what's pushed is safe.
3. Look at the whole film (`look.mjs all`), then at every shot once in large. Fix, look again. Ask yourself for each picture: is it full, is it clear, is it
   funny or beautiful, would I stop scrolling? Rebuild the weakest shot at least once.
4. `look.mjs flash`, then `check`, then `deliver.mjs <slug>` in the background. All three have to pass; never soften a test.
5. Make a contact sheet of the finished file and look at it: no empty or black frames, nothing cut off, nothing over the headline or the captions, logos exact.
   Look at the last second of both versions: SUBSCRIBE in one, FOLLOW in the other.
6. Write `REVIEW.md`: a few lines on what you checked and what came out. **Commit and push.**

Use the plan sparingly, others share it: read a file once, open sheets instead of single pictures, one render at a time, and don't polish what nobody can see.

## 5. Handing over

1. Send both videos in your chat, shown as videos, with the YouTube title and description and the Instagram caption ready to copy.
2. Report to the chat that opened you with `send_message` (session `@parent`): the branch and its last commit, the length, the results of the tests, which lines
   you changed, what you had to fix in the kit, and what you couldn't do.
3. End your chat with a few short sentences in plain English for the creator: what happens in the film, that the voices come later, and anything they have to know. No
   technical words, and no question about merging: the chat that opened you does that.

## 6. Not now

- No voices, no music, no ElevenLabs, no sign-ins. Captions and sound effects only; the timing is estimated and follows the voices later.
- No questions about the logo, a handle or the voices. The opening stays the two doors from the kit (the seven-second domino intro isn't used yet).
- No section or round numbers in anything a viewer sees or hears. Cards like "Term 03/70" are fine.
- The text of the book section is private: understand it, then leave it in the chat. Nothing of it goes into a file, a commit or a message, beyond what the script already says.
- Videos and sound files never go into git.
