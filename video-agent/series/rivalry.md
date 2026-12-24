# Series bible: AI vs AI, a design series by Chatriyan

Every post is a conversational reel: a debate between characters, and the creator, Chatriyan,
steps in as host to settle it with the lesson. The round number is the book section the post
comes from (Round 1.1, Round 1.2 …). Format chosen by the creator on 23 Dec 2026, for all 72
sections. Read this before writing a round, and update the scoreboard after it.

**Names on screen** (the creator's concept, 24 Dec 2026): the series is **AI vs AI**, with the line
"A design series by Chatriyan". The teams read **OLD AI** and **NEW AI**. Older scripts say "Old
Tech" for the same team. Rounds the creator has named: 1.1 Communication, 1.2 Intuitiveness, 1.3
Discoverability, 1.4 Cognitive load, 1.5 Trust, 1.6 Human behaviour.

## The two teams and the host

- **OLD AI**: the technology people used before 2022. Members are cast per round from the
  section: GOOGLE MAPS, KEYBOARD, YOUTUBE, OLD COMPUTER (menus, buttons, typed commands),
  TOUCH SCREEN and others. Proud, a bit grumpy, defensive about their place; they lose
  with jokes at their own expense. They are right more often than they get credit for.
- **NEW AI**: the AI that arrived with the 2022 chat products. Members are cast per round:
  CHATGPT and CLAUDE by default, and later the AI types from the book (generative, agentic, automation, AI in
  the background). Confident, a little smug ("the superpower of 2022"). Not perfect: the book's
  later sections give Old AI real wins (prediction and hallucination 6.5, non-determinism 6.6,
  bias and sycophancy 6.7, user control 3.3 and 10.4, designing for when the AI is wrong 10.5).
  From chapter 9 on, New AI members can also debate each other.
- **CHATRIYAN** (the host): the only human, and the creator himself. Lets the debate run, then
  steps in at the deciding moment with the book's lesson and term, sets the round's measure, calls
  the result and keeps score. Calm, funny, on the viewer's side. On screen: a referee's coin (see
  Look) until the creator sends a logo or 3D avatar.

## Characters and real brands

The creator chose real product names as characters (23 Dec 2026): ChatGPT, Claude, Google Maps
and YouTube by name, Keyboard as a generic character. Two guardrails keep that safe:

1. **Every line a brand character says must be true about that product**: facts from the book,
   or public facts such as launch dates (ChatGPT launched in November 2022, Claude in March 2023).
   No made-up features, no false claims against another product. Banter stays friendly.
2. **Name tags and the channel's own objects, never the official logos or app icons**, which are
   protected artwork.

## Rules for every round

1. **The book section decides the winner.** Never force a result the section doesn't support. A
   section with no fair contest becomes a draw, or an exhibition round where both teams act out
   the lesson.
2. **Every round has a measure the viewer can check**: a count, a number of steps, a time. It
   comes from the section itself or from a real test. Never show a number nobody measured.
3. Chatriyan names the section's term at the deciding moment, with its term card
   (for example "Term 01/70").
4. The dopamine loop still applies: stakes (the debate and the scoreboard), the big question
   (who's right, and why), the head fake, and a rehook into the next round.
5. Jokes come from the characters, mostly at the losing team's expense; never at the viewer or a
   real person.
6. The characters, lines and look are the channel's own. Nothing is copied from Goofygen.

## Scoreboard

| Round | Section | Measure | Winner | Score (Old AI–New AI) |
|---|---|---|---|---|
| 1.1 | AI before 2022, and the change in communication | things to learn before it helps you: 4 vs 0 | New AI | 0–1 |

## Look

Set by Round 1.1 (`video-agent/hyperframes/round-1-1`). Keep all of it in every round.

**Objects with a personality, no cartoon faces.** Each app is a 3D object, and its character is in how
it moves.

| Character | Object | Moves like |
|---|---|---|
| ChatGPT | Lavender chat bubble with three dots that talk | Overconfident: arrives too big, lands hard, bounces |
| Claude | Pale lavender bubble with three lines that write themselves | Calm and sarcastic: one smooth slide, barely moves in a fight |
| Google Maps | Brick map pin | The veteran: lands on its point, follows paths |
| Keyboard | Black keyboard, white keys, brick space bar | Fast and argumentative: stuttering steps, rattling keys |
| YouTube | Black player with a brick play button | Attention seeker: springs up, pumps, crowds the camera |
| Chatriyan | A referee's coin, black and white stripes with a C | Controlled: one toss, lands square, never wobbles |

**Colour, 60-30-10**, from the UXplained palette. Black and white count as one colour.

| Share | Colour | Means |
|---|---|---|
| 60% | `#0B090B` and `#FFFFFF` | The studio, the type, Chatriyan |
| 30% | Lavender `#A98CC7` | New AI, and the court it plays on |
| 10% | Brick `#A84F49` | Old AI, and its home court |

Nothing else gets a colour. Measure the split on the finished film (Round 1.1: 61.5, 27.6, 10.8).

**The set** is a sports court with white lines and the round number painted on the floor. It takes the
colour of the team that holds it, and splits down the middle when they meet. Dark scenes are black
sets with one light. Type is Mona Sans.

**No strobing.** Flashing can trigger seizures in photosensitive viewers, so nothing may flash more than three
times a second over a quarter of the view. Impacts are one heavy swing, not a rattle. Things that spin or
rush past go dim, slow down, or hold still on screen. `tools/flash.py` in the round's project measures it.

**In every round:** the chrome VS drop; the lights going out on STOP.; the coin-toss entrance; the hanging
sign with the round and its measure; the scoreboard whose card flips; and the end card (the next round, "To
be continued.", the series line), which ends on the cursor the film opened with, so the video loops.

**Three signature transitions:** a scene turns into the next object (city, keyboard, player); the measure
resolves in one move (four blocks, zero, speech bubble); the last object dives into the next episode.

**Sound:** mechanical clicks, short hits, digital pops, and real silence. The argument's build-up stops
dead just before STOP., and the cut to black is silent. Chatriyan has a two-note signature: it plays when he
enters and again on the end card.

## Voices

ElevenLabs voices, asked for by the creator on 24 Dec 2026. Keep the same voice for a character in every round.

| Character | Voice | Sounds like |
|---|---|---|
| Chatriyan | the creator's own clone, "Chatriyan", for now: its pronunciation doesn't feel like them, so ask before using it | The host: calm, clear, unhurried |
| ChatGPT | Adam | Certain, a little too big |
| Claude | River | Calm and dry; never raises its voice |
| Google Maps | Bill | The veteran, unimpressed |
| Keyboard | Laura | Quick, annoyed, clipped |
| YouTube | Liam | The showman |

These are the channel's own readings, not imitations of the products' real voices. Whoever speaks moves with their
own voice: bubbles, pin and player swell with each syllable, the keyboard's space bar goes down, and the light round
Chatriyan's coin pulses. If the creator records a part, the recording replaces that voice.
