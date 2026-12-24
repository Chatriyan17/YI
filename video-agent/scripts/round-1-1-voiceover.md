# Round 1.1 voice sheet

The approved script, word for word, with where each line sits in the film
(`video-agent/hyperframes/round-1-1`). Voices by ElevenLabs, asked for by the creator on 24 Dec 2026.

| # | Film time | Who | Line | How it plays |
|---|---|---|---|---|
| 1 | 0:00.3 to 0:02.7 | ChatGPT | I'm the superpower of 2022. | Certain, a little too big |
| 2 | 0:02.8 to 0:04.6 | Claude | And I showed up right after. | Calm, dry |
| 3 | 0:04.8 to 0:08.2 | Google Maps | Superpower? I predicted your traffic in 2018. | The veteran, unimpressed |
| 4 | 0:08.3 to 0:09.7 | Keyboard | I was guessing your next word. | Fast, clipped |
| 5 | 0:10.1 to 0:11.6 | YouTube | I picked your next video. | The showman |
| 6 | 0:12.3 to 0:13.8 | Google Maps | We were AI first. | Flat fact. The VS lands just after "first" |
| 7 | 0:14.8 to 0:16.8 | Keyboard | So why do people love you? | Annoyed; the shouting builds under it |
| 8 | 0:17.6 to 0:18.2 | Chatriyan | Stop. | One word. The lights go out on it |
| 9 | 0:19.9 to 0:22.1 | Chatriyan | I'm Chatriyan, and both teams are right. | Unhurried |
| 10 | 0:22.4 to 0:24.7 | Chatriyan | AI wasn't born in 2022. | A big 2018 jumps out of the phone on "2022" |
| 11 | 0:24.9 to 0:27.3 | Chatriyan | They were AI, working in the background. | The phone opens here |
| 12 | 0:27.8 to 0:29.4 | Chatriyan | But nobody ever talked to them. | Then a gap: an empty bubble waits, and the screen says "AI was always there. The conversation wasn't." |
| 13 | 0:31.8 to 0:34.4 | Chatriyan | Today's measure: what you must learn first. | The scale lands just after "first" |
| 14 | 0:34.8 to 0:38.0 | Keyboard | Learn our menus, buttons, commands and the right order. | A block lands on each: menus, buttons, commands, order |
| 15 | 0:38.4 to 0:39.8 | Chatriyan | That's four things to learn. | The giant 4 lands on "four" |
| 16 | 0:40.3 to 0:41.6 | ChatGPT | Just talk to me like a friend. | Easy, friendly |
| 17 | 0:43.4 to 0:43.8 | Chatriyan | Zero. | The hero moment: the giant 0 lands on it |
| 18 | 0:44.2 to 0:45.8 | Chatriyan | You already know how to talk. | The zero turns into a speech bubble on "talk" |
| 19 | 0:46.1 to 0:48.8 | Chatriyan | That's what changed in 2022: communication. | The bubble types while he sets up the word, then the word fills the screen |
| 20 | 0:49.4 to 0:51.7 | Chatriyan | Round 1.1 goes to New AI. | The card flips on "AI", the trophy lands just after it |
| 21 | 0:51.8 to 0:53.3 | ChatGPT | Told you. Superpower. | Smug |
| 22 | 0:53.5 to 0:55.6 | Claude | Superpowers. Plural. | Deadpan. The missing S docks just after the word |
| 23 | 0:55.9 to 0:58.7 | Chatriyan | Designing that conversation is now a designer's job. |  |
| 24 | 0:58.9 to 1:01.6 | Keyboard | Your parents needed lessons just to open WhatsApp. | One last jab |
| 25 | 1:02.2 to 1:05.1 | Chatriyan | Next round: why nobody taught them voice notes. | The ring round the button is drawn from this recording. After it, the end card is silent |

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
