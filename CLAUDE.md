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

**Series format: "AI vs AI", a design series by Chatriyan** (Old AI vs New AI). Every post is a
conversational reel: characters debate, and the creator (Chatriyan) steps in as host to settle it
with the book's lesson; the round number is the book section. Read the series bible
`video-agent/series/rivalry.md` before writing a round, follow its rules (the section decides
the winner, every round has a checkable measure, brand characters only say true things and never
use official logos) and its look (objects with a personality instead of cartoon faces, the 60-30-10
palette, the same set, referee entrance and ending), and update its scoreboard.

**The creator's content** is the PDF *Designing AI Products: Interaction* (UX Gym Blaze, 353
pages): 72 numbered sections in 13 chapters (1.1 to 13.4), plus an appendix A.1 to A.14. Each
numbered section is one post. The PDF is not in this repo, which is public: in a new session, ask
the creator to attach it again. On 23 Dec 2026 the creator confirmed the book is their own
material or that they have permission to turn it into posts.

## Voice and sound

- **The creator supplies the voiceover** (decided 24 Dec 2026). Don't generate speech, music or
  effects with ElevenLabs and don't spend its credits. The creator allows downloading ready-made
  sounds from its library, but its connector can't browse or download that library.
- Give the creator a recording sheet for each round, like `video-agent/scripts/round-1-1-voiceover.md`.
  When the recording arrives, re-time the film to it (see Tooling), not the other way round.
- **Captions come from the script text**, aligned to the voice's word timings, never from a raw
  transcript (Speech to Text once heard "Hick's law" as "Hitler").
- Until there's a recording, time scripts at about 150 words a minute.
- **Effects: SFX Kit by Wyzowl** (320 sounds, CC0, each with a sync point and loudness), from the npm
  package `@fastmotion/sfx`. Free, no credits, no licence limits. There's no source for music here:
  leave the bed out and say so, unless the creator sends a track.
- Check that hits carry sound above 300 Hz. A pure bass hit is silent on a phone.
- Tried and dropped: text-to-speech with the clone **Chatriyan** (its pronunciation didn't feel like
  the creator), Voice Changer over the creator's recordings, and a standard ElevenLabs voice.
- Only if the creator brings ElevenLabs back: each new cloud session signs in once with
  `claude mcp login plugin:elevenlabs:elevenlabs --no-browser` inside a pseudo-terminal (`script`);
  give the creator the link and paste back the `localhost` address they land on. Never guess a
  `voice_id`. If `elevenlabsusercontent.com` is blocked, use the `fallback_download_url`. Run Voice
  Isolator on its own first (chained calls paid for it three times).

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
- **Start each round from `video-agent/hyperframes/round-1-1`**, the series' 3D kit (three.js inside
  HyperFrames). `npm ci`, then:
  - `src/script.js` is the one table: who says what and when, and every sound (moment, sound,
    loudness). `src/lib.js`, `objects.js` and `acting.js` are the studio, the characters and how they
    move; `src/s*.js` are the scenes and `src/film.js` the running order.
  - `node tools/build.mjs` writes `index.html`, the captions and `assets/js/world.js` (never edit
    those by hand) and fetches the sounds.
  - Voiceover: put `[script second, recording second]` pairs in `VOICE` and rebuild. Pictures,
    captions and sounds move together.
  - `node tools/finish.mjs <render or folder of parts> <out.mp4>` mixes the sound from the lossless
    files, holds the peaks and joins it to the picture without re-encoding it.
- Work loop: `check --json` (safe zones `shorts` and `reels`), `snapshot --at …` (look at the frames),
  render, finish, then `ffprobe`, `audio --json` and `python3 tools/flash.py <file>` on the final file.
  The flash test is a must-pass: no more than three flashes a second (WCAG 2.3.1). Fast streams of
  high-contrast objects, spinning type and fast camera shakes all failed it in Round 1.1.
- HyperFrames notes for this sandbox:
  - The scaffold loads GSAP from a CDN that is blocked here, so each project ships
    `assets/vendor/gsap.min.js` (from `npm pack gsap@3.15.0`, free under GSAP's standard license).
  - 3D draws in software here: about 0.3 s per pass, and motion blur takes 5 to 16 passes. Render
    scene by scene (`--start`/`--end`), a few scenes at a time with `-w 2` each and
    `HYPERFRAMES_RENDER_LOCK=off`, in the background. A render stops when the shell that started it
    exits.
  - Shorts are 1080×1920; keep text and characters inside the safe zone (288 to 1248 px down, 120 to
    888 px across, 780 px below 840 px down).
- Remotion is the backup renderer; it's free for individuals and teams of up to 3, and bigger
  teams need a license (`remotion-license`).
- Optional keys, never committed: YouTube Data API (`youtube`), ElevenLabs (`youtube-editing` transcription / `short-translate`).

## Conventions

- Working files go under `video-agent/` (scripts, edits, repurpose plans) — the editing skills expect it.
- Raw footage and rendered video are gitignored; commit scripts, plans, EDLs and Remotion source, not media.
- Some upstream skills mention tools not installed here (Treg, Codex); skip those branches.
