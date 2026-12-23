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

**The creator's content** is the PDF *Designing AI Products: Interaction* (UX Gym Blaze, 353
pages): 72 numbered sections in 13 chapters (1.1 to 13.4), plus an appendix A.1 to A.14. Each
numbered section is one post. The PDF is not in this repo, which is public: in a new session, ask
the creator to attach it again.

## Voice

- **Narration is text-to-speech with a standard ElevenLabs voice the creator made** (decided
  23 Dec 2026). Its name and `voice_id` are still to be confirmed: the workspace's own voices
  list only shows the clone **Chatriyan** (`ip1met5s8ql0LsVC4o7L`). Find voices with
  `voices_list_mine` or `creative_list_voices`; never guess a `voice_id`.
- Dropped routes: text-to-speech with the clone (its pronunciation didn't feel like the creator)
  and the creator recording every script through Voice Changer.
- Text-to-speech runs through the ElevenLabs plugin (enabled in `.claude/settings.json`) with
  `creative_generate_speech`, which returns word timings. Generations spend the creator's
  ElevenLabs credits.
- **Captions come from the script text**, aligned to the word timings, never from a raw
  transcript (Speech to Text once heard "Hick's law" as "Hitler").
- Time scripts at about 150 words a minute, then re-measure with the chosen voice.
- If a recording is ever processed: run Voice Isolator on its own first, then Voice Changer and
  Speech to Text. Running them in one call re-runs the isolator for each output (the first test
  paid for it three times: 1,236 credits instead of the 582 estimated).
- Each new cloud session must sign in to ElevenLabs once: run
  `claude mcp login plugin:elevenlabs:elevenlabs --no-browser` inside a pseudo-terminal
  (`script`), give the user the link, and paste back the `localhost` address they land on.
- ElevenLabs audio downloads: if `elevenlabsusercontent.com` is blocked, use the
  `fallback_download_url` on `storage.googleapis.com`.

## Pipeline → skills

| Stage | Skills |
|---|---|
| 1. Strategy & research | `yt-plan`, `yt-audit`, `youtube` (channel audits, competitor research, transcripts), `content-strategy-sms`, `platform-strategy-sms`, `social-media-context-sms` (set voice/audience first) |
| 2. Ideas & hooks | `yt-viral`, `viral-hooks`, `hook-writer-sms` |
| 3. Scripting | `yt-script` (long-form), `studio-script` (Shorts/Reels/TikTok), `yt-shorts`, `yt-retention` |
| 4. Visuals | `canvas-design` (thumbnails, posters), `theme-factory`, `broll` (search own B-roll) |
| 5. Editing — talking head / screen | `editing` (router), `studio-setup` (first-time install), `short-editing`, `youtube-editing`, `yt-edit` (dead-air EDL from transcript), `clips` (long → shorts), `steal` (copy an editing style), `short-translate` |
| 6. Editing — motion graphics in code | `remotion-best-practices` (router), `remotion-create`, `remotion-captions`, `remotion-elements`, `remotion-render`, `remotion-studio`, and the other `remotion-*` |
| 6b. Motion graphics in HTML (alternative to Remotion) | `hyperframes` plugin: `hyperframes:hyperframes` (read first), `hyperframes:hyperframes-cli`, `hyperframes:hyperframes-registry`, `hyperframes:style-sampling`, `hyperframes:reverse-any-video` |
| 7. Packaging & publishing | `yt-package` (titles/thumbnail text), `yt-seo`, `yt-chapters`, `caption-writer-sms`, `post-writer-sms` |
| 8. Repurposing | `content-repurposer-sms`, `thread-writer-sms`, `carousel-writer-sms`, `content-calendar-sms` |
| 9. Analytics & iteration | `performance-analyzer-sms`, `content-pattern-analyzer-sms`, `audience-growth-tracker-sms`, `optimization-advisor-sms`, `yt-comment` |

## Tooling

- Required: `ffmpeg`/`ffprobe`, `node` 20+, `python3`, `yt-dlp` (`pip install yt-dlp`).
- `short-editing` engine needs a one-time `node .claude/skills/short-editing/engine/setup.mjs`
  (npm packages, Chromium, whisper.cpp + ~0.5 GB model, generated music). Check with `--check`.
- Remotion is free for individuals and teams of up to 3; bigger teams need a license (`remotion-license`).
- HyperFrames (HeyGen, Apache-2.0) is a plugin enabled in `.claude/settings.json`; it needs Node 22.19+
  and ffmpeg. Start Shorts with `init <dir> --resolution portrait --skip-skills`. The template loads GSAP
  from `cdn.jsdelivr.net`, which the cloud network blocks: copy `dist/gsap.min.js` from the npm `gsap`
  package into `assets/` and point the script tag there. Set `HYPERFRAMES_NO_TELEMETRY=1` to turn off
  its usage reporting.
- Optional keys, never committed: YouTube Data API (`youtube`), ElevenLabs (`youtube-editing` transcription / `short-translate`).

## Conventions

- Working files go under `video-agent/` (scripts, edits, repurpose plans) — the editing skills expect it.
- Raw footage and rendered video are gitignored; commit scripts, plans, EDLs and Remotion source, not media.
- Some upstream skills mention tools not installed here (Treg, Codex); skip those branches.
