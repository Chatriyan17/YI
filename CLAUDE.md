# YI — content creation to video editing studio

This repo is a content studio run by Claude. Project skills live in `.claude/skills/`
(53 skills, sources and licenses in `.claude/skills/SOURCES.md`). Pick the skill for the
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

## Voice

- **The creator records every script themselves** (audio only, on their phone). Text-to-speech
  is not used for narration: it doesn't keep the creator's English pronunciation.
- Processing, in ElevenLabs flows through the ElevenLabs plugin (enabled in
  `.claude/settings.json`): Voice Isolator to remove noise, then, if the creator keeps that
  choice after the first test, Voice Changer (`eleven_voice_changer_v2`) into their cloned voice
  **Chatriyan** (`voice_id` `ip1met5s8ql0LsVC4o7L`), which keeps their timing and pronunciation.
  Speech to Text (`eleven_scribe_v1`, with word timestamps) gives the caption timings.
  Generations spend the creator's ElevenLabs credits.
- Recordings reach this session as a chat attachment or from the creator's Google Drive.
  Upload them to a flow with `creative_create_asset_upload`, a PUT to the upload URL, and
  `creative_finalize_asset_upload`.
- Pace: time scripts at about **150 words a minute** until the first recording gives the
  creator's real pace.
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
| 6b. Motion graphics & cartoon explainers in HTML | `bang-motion` (openers, promos, kinetic typography, explainers with cartoon characters, satellite maps; GSAP/Canvas `index.html`, MP4 export) |
| 7. Packaging & publishing | `yt-package` (titles/thumbnail text), `yt-seo`, `yt-chapters`, `caption-writer-sms`, `post-writer-sms` |
| 8. Repurposing | `content-repurposer-sms`, `thread-writer-sms`, `carousel-writer-sms`, `content-calendar-sms` |
| 9. Analytics & iteration | `performance-analyzer-sms`, `content-pattern-analyzer-sms`, `audience-growth-tracker-sms`, `optimization-advisor-sms`, `yt-comment` |

## Tooling

- Required: `ffmpeg`/`ffprobe`, `node` 20+, `python3`, `yt-dlp` (`pip install yt-dlp`).
- `short-editing` engine needs a one-time `node .claude/skills/short-editing/engine/setup.mjs`
  (npm packages, Chromium, whisper.cpp + ~0.5 GB model, generated music). Check with `--check`.
- Remotion is free for individuals and teams of up to 3; bigger teams need a license (`remotion-license`).
- `bang-motion` is written in Indonesian: follow it, but reply and write all on-screen text in the
  creator's language. Its starters' demo text (e.g. "TAMAN") must be replaced. Use it for
  character explainers and one-off openers; use Remotion for reusable, templated video, and
  `short-editing` / `youtube-editing` for the creator's own footage unless they ask for `bang-motion`.
- `bang-motion` in cloud sessions: `cdnjs.cloudflare.com` is blocked, so `npm i gsap@3.12.5` in the
  work folder and point the page at a local `gsap.min.js`. Install `puppeteer` there too with
  `PUPPETEER_SKIP_DOWNLOAD=1`; set `PUPPETEER_DIR` to that folder, and `CHROME` and
  `PUPPETEER_EXECUTABLE_PATH` to a wrapper that runs `/opt/pw-browsers/chromium --no-sandbox "$@"`.
  Copy `snap.mjs` / `export-frames.mjs` into that folder before running them.
- Optional keys, never committed: YouTube Data API (`youtube`), ElevenLabs (`youtube-editing` transcription / `short-translate`).

## Conventions

- Working files go under `video-agent/` (scripts, edits, repurpose plans) — the editing skills expect it.
- Raw footage and rendered video are gitignored; commit scripts, plans, EDLs and Remotion source, not media.
- Some upstream skills mention tools not installed here (Treg, Codex); skip those branches.
