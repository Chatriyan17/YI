"""Makes the intro, renders/uxplained-intro.mp4. python tools/make.py [3d | flat | sound | join | all] [first-last frame, for 3d]
  3d     the tiles in Blender: renders/3d/0000.png ... (about half an hour on four cores). Frames that exist are kept, so a
         stopped render carries on; after a change, name the frames it touches ("3d 40-90") and only those are drawn again
  flat   the logo and the tagline as a see-through layer: renders/flat/ (half a minute)
  sound  the mix: renders/sound.wav (tools/sound.py)
  join   the layer over the tiles, with the sound under them
Needs Python with bpy (5.x), numpy, scipy, scikit-image, imageio, fonttools, brotli and skia-pathops, and ffmpeg and node."""
import os, re, shutil, subprocess, sys, time
from pathlib import Path
import imageio.v3 as iio
import numpy as np
HERE = Path(__file__).resolve().parents[1]; sys.path.insert(0, str(HERE / "3d")); import motion as M
OUT = HERE / "renders"; TILES, FLAT = OUT / "3d", OUT / "flat"; LANES, SAMPLES = 4, 12; TOTAL = round(M.DUR * M.FPS); FROM = 162; LAST = 167      # the flat layer starts at frame 162 and hides the tiles from 167 on


def tiles(span=None):
    TILES.mkdir(parents=True, exist_ok=True)
    if span: a, b = map(int, span.split("-")); [(TILES / f"{n:04d}.png").unlink(missing_ok=True) for n in range(a, b + 1)]
    [p.unlink() for p in TILES.glob("*.part.png")]; todo = [n for n in range(LAST + 1) if not (TILES / f"{n:04d}.png").exists()]; t0 = time.time()
    ps = [subprocess.Popen([sys.executable, str(HERE / "3d/set.py"), str(TILES), ",".join(map(str, todo[k::LANES])), "1", str(SAMPLES)], env={**os.environ, "THREADS": str(max(1, (os.cpu_count() or 4) // LANES))}, stdout=open(OUT / f"3d-{k}.log", "w"), stderr=subprocess.STDOUT) for k in range(LANES) if todo[k::LANES]]
    bad = [p.wait() for p in ps]; print(f"3d: {len(todo)} frames in {(time.time() - t0) / 60:.1f} min", bad); assert not any(bad), "see renders/3d-*.log"


def flat():
    subprocess.run([sys.executable, str(HERE / "tools/logo.py")], check=True); work = OUT / "project"; shutil.rmtree(work, ignore_errors=True); shutil.rmtree(FLAT, ignore_errors=True); work.mkdir(parents=True)
    for f in ("hyperframes.json", "meta.json"): shutil.copy(HERE / f, work)
    for f in ("fonts", "js", "vendor"): shutil.copytree(HERE / "assets" / f, work / "assets" / f)
    h = (HERE / "index.html").read_text(); g = re.sub(r"(html, body \{[^}]*background: )#\w+", r"\1transparent", h); assert g != h; (work / "index.html").write_text(g)
    plug = Path.home() / ".claude/plugins/cache/hyperframes/hyperframes"; new = max(plug.iterdir(), key=lambda p: [int(v) for v in re.findall(r"\d+", p.name)]); r = subprocess.run(["node", str(new / "hyperframes/scripts/plugin-cli.mjs"), "render", "--start", str(FROM / M.FPS), "--end", str(M.DUR), "--format", "png-sequence", "-w", "2", "-o", str(FLAT)], cwd=work, env={**os.environ, "HYPERFRAMES_NO_TELEMETRY": "1"}, capture_output=True, text=True)
    n = len(list(FLAT.glob("*.png"))); print("flat:", n, "frames"); assert n == TOTAL - FROM, r.stdout[-1500:] + r.stderr[-1500:]; shutil.rmtree(work)


def join(out=OUT / "uxplained-intro.mp4"):
    layer = sorted(FLAT.glob("*.png")); cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920", "-r", str(M.FPS), "-i", "-", "-i", str(OUT / "sound.wav"), "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p",
        "-c:v", "libx264", "-preset", "slow", "-crf", "13", "-profile:v", "high", "-level", "4.2", "-g", "60", "-bf", "2", "-x264-params", "aq-mode=3:aq-strength=0.8:open-gop=0", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-c:a", "aac", "-b:a", "256k", "-t", str(M.DUR), "-movflags", "+faststart", str(out)]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for n in range(TOTAL):
        a = iio.imread(TILES / f"{min(n, LAST):04d}.png")[..., :3]
        if n >= FROM: f = iio.imread(layer[n - FROM], mode="RGBA").astype("f4"); k = f[..., 3:] / 255; a = np.rint(a * (1 - k) + f[..., :3] * k).astype("uint8")
        p.stdin.write(a.tobytes())
    p.stdin.close(); assert p.wait() == 0; print("joined:", out)


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "all"; OUT.mkdir(exist_ok=True)
    if what in ("flat", "all"): flat()
    if what in ("sound", "all"): subprocess.run([sys.executable, str(HERE / "tools/sound.py")], check=True)
    if what in ("3d", "all"): tiles(sys.argv[2] if len(sys.argv) > 2 else None)
    if what in ("join", "all"): join()
