# YI

A Claude-run content studio: from idea and script to an edited, captioned, published video.

Open this repo in Claude Code and ask for what you want — "plan 10 video ideas for my niche",
"write a 45-second Reel script on X", "cut the dead air from this recording", "turn this
podcast into 5 shorts", "make a Remotion intro with animated captions". The matching skill in
`.claude/skills/` loads automatically. See `CLAUDE.md` for the stage-by-stage map and
`.claude/skills/SOURCES.md` for where each skill came from.

## Setup

```bash
pip install yt-dlp
```

```bash
node .claude/skills/short-editing/engine/setup.mjs
```

You also need `ffmpeg`, Node 20+ and Python 3.
