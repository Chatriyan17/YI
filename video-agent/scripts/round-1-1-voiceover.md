# Round 1.1 voice sheet

The approved script, word for word, with where each line sits in the film
(`video-agent/hyperframes/round-1-1`). Voices by ElevenLabs, asked for by the creator on 24 Dec 2026.

| # | Film time | Who | Line | How it plays |
|---|---|---|---|---|
| 1 | 0:00.3 to 0:02.7 | ChatGPT | I'm the superpower of 2022. | Certain, a little too big |
| 2 | 0:02.8 to 0:04.6 | Claude | And I showed up right after. | Calm, dry |
| 3 | 0:05.0 to 0:08.4 | Google Maps | Superpower? I predicted your traffic in 2018. | The veteran, unimpressed. The pin slams down just before the first word |
| 4 | 0:08.5 to 0:10.0 | Keyboard | I was guessing your next word. | Fast, clipped |
| 5 | 0:10.1 to 0:11.7 | YouTube | I picked your next video. | The showman |
| 6 | 0:12.0 to 0:13.5 | Google Maps | We were AI first. | Flat fact. The three land just after "first" |
| 7 | 0:13.8 to 0:15.8 | Keyboard | So why do people love you? | Annoyed |
| 8 | 0:15.9 to 0:16.5 | Chatriyan | Stop. | One word. Everybody freezes, and the doors of the intro shut on its p |
| 9 | 0:18.2 to 0:20.5 | Chatriyan | I'm Chatriyan, and both teams are right. | Unhurried. The doors open on "and", the seesaw comes level on "right" |
| 10 | 0:20.8 to 0:23.0 | Chatriyan | AI wasn't born in 2022. | The candles go out on "wasn't", the numbers fall on "2022" |
| 11 | 0:23.3 to 0:25.6 | Chatriyan | They were AI, working in the background. | The camera goes behind the wall |
| 12 | 0:25.9 to 0:27.5 | Chatriyan | But nobody ever talked to them. | The gears stop on "But" |
| 13 | 0:28.0 to 0:30.8 | Chatriyan | Today's measure: what you must learn first. | The scale lands just after "measure" |
| 14 | 0:31.0 to 0:34.2 | Keyboard | Learn our menus, buttons, commands and the right order. | A slab lands on each: menus, buttons, commands, order |
| 15 | 0:34.5 to 0:35.8 | Chatriyan | That's four things to learn. | The needle trembles on "four" |
| 16 | 0:36.2 to 0:37.5 | ChatGPT | Just talk to me like a friend. | Easy, friendly |
| 17 | 0:38.0 to 0:38.4 | Chatriyan | Zero. | The hero moment: the 0 comes out on it, the hit lands just after it |
| 18 | 0:39.0 to 0:40.6 | Chatriyan | You already know how to talk. | One, four, now: a bubble on "already", "know" and "talk" |
| 19 | 0:40.9 to 0:43.5 | Chatriyan | That's what changed in 2022: communication. | Words fly to and fro while he sets it up. The line across the scene moves with this recording |
| 20 | 0:44.0 to 0:46.3 | Chatriyan | Round 1.1 goes to New AI. | New AI goes up on "New", the cup lands just after "AI" |
| 21 | 0:47.1 to 0:48.6 | ChatGPT | Told you. Superpower. | Smug |
| 22 | 0:48.8 to 0:50.9 | Claude | Superpowers. Plural. | Deadpan. The missing S clicks in between the two words |
| 23 | 0:51.3 to 0:54.2 | Chatriyan | Designing that conversation is now a designer's job. | Three bubbles are dragged into place; the cursor gets its name tag on "designer's" |
| 24 | 0:54.5 to 0:57.2 | Keyboard | Your parents needed lessons just to open WhatsApp. | One last jab. One step of the lesson for each word |
| 25 | 0:57.6 to 1:00.5 | Chatriyan | Next round: why nobody taught them voice notes. | The lessons blow away on "Next". After it, the button is silent |

## The cast

| Who | ElevenLabs voice | Speed in the film |
|---|---|---|
| Chatriyan | the creator's own clone, "Chatriyan" | 1.1× |
| ChatGPT | Adam | 1.06× |
| Claude | River | 1× |
| Google Maps | Bill | 1.1× |
| Keyboard | Laura | 1.04× |
| YouTube | Liam | 1× |

Model `eleven_v4`, one take per character, 665 credits for the round. The takes are in the ElevenLabs flow
"AI vs AI - Round 1.1 voices" and can be downloaded again for free. The sound files stay out of this repo, which is
public; only the word times (`assets/voice/words.json`) are in it.

## To change a voice, or to record your own lines

1. Put the new recording in `assets/voice/` under the character's name: `me.mp3` for Chatriyan, `gpt`, `claude`,
   `maps`, `kb`, `yt` (mp3, wav or m4a). One file per character, their lines in script order, about a second of silence
   between lines. Speak naturally and don't chase the times above.
2. `python3 tools/align.py`, `node tools/voices.mjs`, `node tools/build.mjs`. The film, the captions, the sounds and the way
   the characters move follow the new recording.
3. Render and finish, as in `CLAUDE.md`. Where the timing moved, the 3D picture has to be drawn again.
