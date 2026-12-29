# YI — content creation to video editing studio

This repo is a content studio run by Claude. Project skills live in `.claude/skills/`
(52 skills, sources and licenses in `.claude/skills/SOURCES.md`). Pick the skill for the
stage you are in; don't improvise a workflow a skill already covers.

## Channel playbook (read first)

The channel makes UI/UX and AI-design edutainment Shorts. Before planning or scripting any video,
read `research/goofygen_chess/playbook.md` and follow its hooks, templates, pacing and the
judge-and-measure rule. It was decoded from @goofygen_chess; the full report is
`research/goofygen_chess/goofygen_decode.pdf`. Copy his strategy and structure only, never his
jokes, lines or branding.

**Topics come from the user's own content.** The user supplies what each video teaches (terms,
tools, tips, facts). The playbook is only the wrapper: one idea, a contest with a judge and a
measure, a stake, a concrete first 3 seconds, the lesson at the deciding moment, the aftermath and
the series. Don't pick topics yourself. The playbook's 30 ideas and the first week's sample scripts
are examples of the wrapper, not the plan.

**Every script follows the dopamine loop** in the playbook: stakes, the big question, the head
fake and the rehook, with the line that carries each step named under the script.

**The channel is UXplained, the series is "Design for AI", by Chatriyan** (the creator's names, 24 Dec
2026). The format is a debate, "AI vs AI" (Old AI vs New AI). Every post is a
conversational reel: characters debate, and the creator (Chatriyan) steps in as host to settle it
with the book's lesson; the round number is the book section, for our own files only (the creator
wants no section numbers in the posts). Read the series bible
`video-agent/series/rivalry.md` before writing a round, follow its rules (the section decides
the winner, every round has a checkable measure, brand characters are the companies' real logos,
kept exactly as they are, and only say true things) and its look (the style of the reel the creator
chose: one sand-coloured space without hard cuts, soft 3D objects with a personality instead of
cartoon faces, headline, captions and progress line in fixed places, the intro right after the
hook), and update its scoreboard.

**Every video is made twice:** YouTube ends on SUBSCRIBE, Instagram on FOLLOW, before the video ends.
In the intro, right after their name, the host says the series and the channel. The logo isn't picked
yet: the creator turned down the first three and has 50 new ones to choose from (24 Dec 2026). Read
`video-agent/brand/README.md` first. Never invent a name or a handle; no handle is confirmed yet.

**The channel's intro** is `video-agent/hyperframes/intro` (24 Dec 2026, made to the creator's brief): seven seconds, nine dominoes that
spell UXPLAINED fall, freeze, stand up again and become the logo with "DESIGN, DECODED.". Blender draws the 3D part, HyperFrames the
ending. Read its `README.md` before you change it. In a round it comes right after the hook; ask the creator before putting it in one,
because it's 4 seconds longer than the doors in Round 1.1. The logo at its end is a stand-in (logo B) until the creator sends theirs.

**The creator's content** is the PDF *Designing AI Products: Interaction* (UX Gym Blaze, 353
pages): 72 numbered sections in 13 chapters (1.1 to 13.4), plus an appendix A.1 to A.14. Each
numbered section is one post. The PDF is not in this repo, which is public: in a new session, ask
the creator to attach it again. On 23 Dec 2026 the creator confirmed the book is their own
material or that they have permission to turn it into posts.

**Each post gets its own chat** (the creator, 23 Dec 2026). The chat that opens the next one hands over
what isn't in this repo: the text of the section, what the section after it is about (for the teaser), and
what the creator still has to decide. Every chat works on its own branch, so when a post is finished, ask
the creator whether to merge it: the next chat starts from the main branch.

**Ten posts side by side** (the creator, 27 Dec 2026): posts 3 to 12, sections 1.3 to 3.3, each in its own chat on its own branch, from script to
finished video without stopping for approval, and without voices for now (they come later). Later that day the next five: posts 13 to 17,
sections 4.1 to 5.1. On 28 Dec 2026 five more: posts 18 to 22, sections 5.2 to 6.3, and the same day another five: posts 23 to 27, sections 6.4
to 7.1. All twenty-five are finished and merged. The same day once more: posts 28 to 32, sections 7.2 to 7.6 (28 and 29 are finished, 30 to 32
in the works). On 29 Dec 2026 two more, in the works as well: posts 33 and 34, sections 7.7 and 7.8. The one after them (35) is section 8.1.
The chat that opens such a batch checks each film (the preview sheets, then the crowded moments with `look --big`) and merges it.
How such a chat works, from the script to the handover: `video-agent/series/one-post.md`.

## Voice and sound

- **Voices come from ElevenLabs** (the creator asked for it on 24 Dec 2026). Keep credits low: write the whole round
  first, then one `eleven_v4` take per character, all in one flow named after the round. It costs about half a credit per
  letter (Round 1.1: 665). Never run a generation again to retry; ask before paying for a retake. Don't generate music or
  sound effects without asking.
- **Cast:** Chatriyan is the creator's own clone, "Chatriyan"; ChatGPT is Adam, Claude is River, Google Maps is Bill,
  Keyboard is Laura, YouTube is Liam. Take the `voice_id`s from the connector's list, never from memory. Don't imitate
  the products' real voices. **The host's voice isn't settled:** the creator heard the clone in
  Round 1.1 and said its pronunciation doesn't feel like them, as with the first test takes on two models. Don't make host
  lines from plain text with the clone again. Their own recording is the sure way: it replaces `assets/voice/me.mp3` and
  everything follows. `eleven_v4` can also be given the exact sounds of a word (IPA between slashes), worked out by comparing
  a recording of theirs with a take of the same text. Agree on it with them before spending credits.
- **This repo is public: no voice recordings in it.** `assets/voice/` keeps only the word times. In a new session,
  download the takes again from the flow (`creative_list_flows`, then `creative_get_flow_run_status`), which is free.
- **Captions come from the script text**, aligned to the voice's word timings, never from a raw
  transcript (Speech to Text once heard "Hick's law" as "Hitler").
- **Put big hits just after the key word, not on it**, or the word drowns. `tools/finish.mjs` names the closest moments.
- **Effects: SFX Kit by Wyzowl** (320 sounds, CC0, each with a sync point and loudness), from the npm
  package `@fastmotion/sfx`. Free, no credits, no licence limits. There's no source for music here:
  leave the bed out and say so, unless the creator sends a track.
- Check that hits carry sound above 300 Hz. A pure bass hit is silent on a phone.
- Each new cloud session signs in to ElevenLabs once with
  `claude mcp login plugin:elevenlabs:elevenlabs --no-browser` inside a pseudo-terminal (`script`);
  give the creator the link and paste back the `localhost` address they land on. If `elevenlabsusercontent.com` is
  blocked, use the `fallback_download_url`. Run Voice Isolator on its own first (chained calls paid for it three times).
- Tried and dropped: Voice Changer over the creator's recordings.

## Pipeline → skills

| Stage | Skills |
|---|---|
| 1. Strategy & research | `yt-plan`, `yt-audit`, `youtube` (channel audits, competitor research, transcripts), `content-strategy-sms`, `platform-strategy-sms`, `social-media-context-sms` (set voice/audience first) |
| 2. Ideas & hooks | `yt-viral`, `viral-hooks`, `hook-writer-sms` |
| 3. Scripting | `yt-script` (long-form), `studio-script` (Shorts/Reels/TikTok), `yt-shorts`, `yt-retention` |
| 4. Visuals | `canvas-design` (thumbnails, posters), `theme-factory`, `broll` (search own B-roll) |
| 5. Editing — talking head / screen | `editing` (router), `studio-setup` (first-time install), `short-editing`, `youtube-editing`, `yt-edit` (dead-air EDL from transcript), `clips` (long → shorts), `steal` (copy an editing style), `short-translate` |
| 6. Editing — motion graphics in code | **HyperFrames first**: `hyperframes:hyperframes` (read first), `hyperframes:hyperframes-cli`, `hyperframes:media-use`, `hyperframes:hyperframes-registry`. Backup: `remotion-best-practices` (router) and the other `remotion-*` |
| 7. Packaging & publishing | `yt-package` (titles/thumbnail text), `yt-seo`, `yt-chapters`, `caption-writer-sms`, `post-writer-sms` |
| 8. Repurposing | `content-repurposer-sms`, `thread-writer-sms`, `carousel-writer-sms`, `content-calendar-sms` |
| 9. Analytics & iteration | `performance-analyzer-sms`, `content-pattern-analyzer-sms`, `audience-growth-tracker-sms`, `optimization-advisor-sms`, `yt-comment` |

## Tooling

- Required: `ffmpeg`/`ffprobe`, `node` 20+, `python3`, `yt-dlp` (`pip install yt-dlp`).
- `short-editing` engine needs a one-time `node .claude/skills/short-editing/engine/setup.mjs`
  (npm packages, Chromium, whisper.cpp + ~0.5 GB model, generated music). Check with `--check`.
- **Motion graphics: HyperFrames** (HTML, CSS and GSAP rendered to MP4; Apache 2.0), installed as
  the project plugin `hyperframes@hyperframes` (enabled in `.claude/settings.json`). Projects live
  in `video-agent/hyperframes/<name>/`. Run the CLI through the plugin launcher, from the project
  folder, with telemetry off unless the creator opts in:
  `HYPERFRAMES_NO_TELEMETRY=1 node /root/.claude/plugins/cache/hyperframes/hyperframes/<version>/hyperframes/scripts/plugin-cli.mjs <command>`.
- **Start each round as a copy of `video-agent/hyperframes/kit`**, the series' 3D kit (three.js inside HyperFrames), and read its `README.md`
  first: the commands, the stage's measures, the ready-made logos, props and scenes, the rules and what went wrong before. In short:
  - `src/script.js` is the one table: who says what, `CUE` (which word sets off which moment; the scenes and the sounds both read it), the
    headlines, the flags on the progress line, and every sound. The scene files draw, `src/scenes.js` is the running order. `STORYBOARD.md`
    says what each shot is for.
  - `node tools/look.mjs all` shows the film as sheets of pictures in seconds, `look.mjs flash` tests it for flashing in under a minute, both
    before anything is rendered. `node tools/deliver.mjs <slug>` renders, mixes the sound and runs every last test on both finished files
    (about 5 minutes for a minute of film, in the background; a stopped render carries on).
  - **A new brand's logo** goes into `src/logos.js` of the kit: the company's own current file, as a solid object. Nothing is redrawn or added.
    Lay a front view of it over the file before you use it. That check found a closed notch in Swiggy's: a soft edge must be smaller than
    the smallest curve.
  - **Without voices** `tools/draft-timing.mjs` estimates when each word is spoken. **With voices:** one recording per character in `assets/voice/`, named
    like the keys in `WHO`, then `python3 tools/align.py` (needs `pip install pocketsphinx numpy`), `node tools/voices.mjs` and `deliver.mjs --fresh`.
    Pictures, captions, sounds and the characters' movement follow the recording.
  - Never edit `index.html`, `compositions/`, `assets/js/world.js` or `src/timing.js` by hand: `tools/build.mjs` and the tools above write them.
- Work loop: `check --json` (safe zones `shorts` and `reels`), `snapshot --at …` (look at the frames, with the
  captions on), render, finish, then `ffprobe`, `audio --json` and `python3 tools/flash.py <file>` on the final file.
  The flash test is a must-pass: no more than three flashes a second (WCAG 2.3.1), counted for brightness and for saturated
  red. Fast streams of high-contrast objects, spinning type and fast camera shakes all failed it in Round 1.1, and so did
  camera flights past striped or lettered things: let those drop or shrink away as the camera leaves, and let small parts
  appear on arrival. Test the joined picture before you finish the sound.
- HyperFrames notes for this sandbox:
  - The scaffold loads GSAP from a CDN that is blocked here, so each project ships
    `assets/vendor/gsap.min.js` (from `npm pack gsap@3.15.0`, free under GSAP's standard license).
  - 3D draws in software here, and motion blur takes up to 14 passes a frame. That's why `tools/render.mjs` works in short
    pieces, three at a time. Run it in the background: a render stops when the shell that started it exits.
  - Shorts are 1080×1920; keep text and characters inside the safe zone (288 to 1248 px down, 120 to
    888 px across, 780 px below 840 px down).
- Remotion is the backup renderer; it's free for individuals and teams of up to 3, and bigger
  teams need a license (`remotion-license`).
- Optional keys, never committed: YouTube Data API (`youtube`), ElevenLabs (`youtube-editing` transcription / `short-translate`).

## Conventions

- Working files go under `video-agent/` (scripts, edits, repurpose plans) — the editing skills expect it.
- Raw footage and rendered video are gitignored; commit scripts, plans, EDLs and Remotion source, not media.
- Some upstream skills mention tools not installed here (Treg, Codex); skip those branches.
