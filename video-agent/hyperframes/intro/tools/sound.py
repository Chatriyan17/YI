"""The intro's sound, from the free kit (SFX Kit by Wyzowl, CC0). python tools/sound.py [out.wav]
Every sound is placed by 3d/motion.py, so it follows the picture. Prints how loud each moment is, also as a phone plays it."""
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt
HERE = Path(__file__).resolve().parents[1]; sys.path.insert(0, str(HERE / "3d")); import motion as M
SR, LOUD, PEAK = 48000, -16.0, -1.5                     # short knocks with silence between them: louder than this and they all turn equally loud
KIT = dict(click="click-mouse-firm", tap="click-tap-firm", wood="foley-wood-touch", tick="impact-light-hard", light="impact-light-firm", knock="impact-medium-firm", thud="impact-medium-soft", swish="swish-soft", rise="riser-2s-soft",
           ask="pop-medium-in", back="reverse-whoosh-long-strong", slide="mechanical-slider-light", rub="foley-wood-slide", latch="mechanical-latch-heavy", snap="click-snap-firm", clip="click-clip-firm", small="pop-small-bubble", bubble="pop-medium-bubble", step="data-tick", pop="pop-large-in", ding="tone-ding-mid")
SFX = HERE / "assets/sfx"


def fetch():
    """the sounds this film uses, through the round's own script (pinned by hash)"""
    SFX.mkdir(parents=True, exist_ok=True); js = f'import {{ sounds }} from {json.dumps(str(HERE.parent / "round-1-1/tools/sounds.mjs"))}; sounds({json.dumps(sorted(set(KIT.values())))}, {json.dumps(str(SFX) + "/")});'
    subprocess.run(["node", "--input-type=module", "-e", js], check=True); info = json.loads((SFX / "sounds.json").read_text()); out = {}
    for k, i in KIT.items(): raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(SFX / (i + ".flac")), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout; out[k] = (np.frombuffer(raw, "<f4").reshape(-1, 2).astype(float), float(info[i]["sync"]))
    return out


S = fetch(); n = round(SR * M.DUR); dry, wet = np.zeros((n, 2)), np.zeros((n, 2)); LOG = []


def put(name, t, db=0.0, speed=1.0, pan=0.0, room=0.0, backwards=False, cut=None, fade=.012, note=None):
    """lay a sound so that its hit falls on time t. speed 1.06 = a half tone higher; cut = film time at which it stops dead"""
    x, sync = S[name]
    if speed != 1: q = np.arange(0, len(x) - 1, speed); i = q.astype(int); f = (q - i)[:, None]; x = x[i] * (1 - f) + x[i + 1] * f; sync = sync / speed
    if backwards: x = x[::-1]; sync = len(x) / SR - sync
    x = x * 10 ** (db / 20) * np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * 2 ** .5; a = round((t - sync) * SR); s = max(0, -a); e = min(len(x), n - a); x = x[s:e].copy(); a += s
    if cut is not None and a + len(x) > (c := round(cut * SR)): x = x[:c - a]; m = min(len(x), round(fade * SR)); x[len(x) - m:] *= np.linspace(1, 0, m)[:, None]
    dry[a:a + len(x)] += x; wet[a:a + len(x)] += x * room
    if note: LOG.append((t, note))


rnd = np.random.default_rng(11); jit = lambda k: 1 + rnd.uniform(-k, k); FZ = M.T_FREEZE
# 1  the cursor flies in and clicks
put("swish", .17, -2, 1.05, .35); put("click", M.T_CLICK, 2, note="click on U"); put("tap", M.T_CLICK, -5); put("light", M.T_CLICK, -5, 1.25)
# 2  eight hits, each a little higher, louder and further to the right, over a rise that is cut dead at the freeze
put("rise", 2.72, 1, cut=FZ, fade=.02)
for i, t in enumerate(M.hits()):
    k = i / 7; p = -.4 + .8 * k; up = 2 ** (k * 5 / 12); g = -5 + 6 * k
    put("wood", t, g + 1, .92 * up * jit(.02), p, .5, cut=FZ, note="hit " + M.WORD[i + 1]); put("tick", t, g - 1, .95 * up * jit(.03), p, .5, cut=FZ); put("knock", t, g - 4, .96 * up ** .6 * jit(.02), p, .25, cut=FZ); put("tick", t + .055 / up, g - 13, 1.3 * up, p, .4, cut=FZ)
# 3  silence. Then only a small pop, and the cursor
put("ask", M.T_ASK, -9, .95, .1, .3, note="question mark"); put("swish", 3.02, -14, 1.1, .4); put("click", M.T_TAP, 2, 1.05, .1, note="tap on D"); put("tap", M.T_TAP, -5); put("light", M.T_TAP, -5, 1.3)
# 4  backwards: a drawn-in rush, each hit played in reverse as a tile lets go, and a soft knock as it stands, going up the scale
put("back", 4.72, 0, note="everything stands")
for j, i in enumerate(range(M.N - 1, -1, -1)):
    t = float(M.STARTS[i]); k = j / 8; p = .4 - .8 * k; up = 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14][j] / 12)
    put("wood", t + .03, -9, 1.0 * up ** .5, p, .3, backwards=True); put("tick", t + .03, -9, 1.0 * up ** .5, p, .3, backwards=True); put("wood", t + .135, -7 + 4 * k, .94 * up, p, .5, note="up " + M.WORD[i]); put("tick", t + .135, -12 + 4 * k, .9 * up ** .7, p, .4)
# 5  they slide together and lock
put("slide", M.T_SNAP, -3); put("rub", M.T_SLIDE + .02, -9, 1.25, cut=M.T_SNAP); put("latch", M.T_SNAP, 4, 1.05, note="snap"); put("snap", M.T_SNAP, -1); put("clip", M.T_SNAP, 0); put("knock", M.T_SNAP, 3, .95, 0, .4); put("thud", M.T_SNAP, 0, 1)
# 6  the logo: two bubbles, the tagline's letters, and the last soft pop
put("small", M.T_SNAP + .16, -12, .95, -.2, .3); put("bubble", M.T_SNAP + .26, -13, 1.05, .1, .3, note="ai bubble")
for i in range(0, 15, 2): put("step", M.T_SNAP + .19 + i * .013 + .11, -8, 1 + i * .02, -.25 + i / 28, .2)
END = M.T_SNAP + .19 + 14 * .013 + .16; put("pop", END, -7, 1.0, 0, .5, note="last pop"); put("ding", END + .01, -17, 1.0, 0, .3)

# the studio around it: a short, bright room, cut off with everything else at the freeze
t = np.arange(round(.42 * SR)) / SR; ir = np.stack([np.random.default_rng(s).standard_normal(len(t)) for s in (1, 2)], 1) * np.exp(-t / .075)[:, None]; ir[:round(.004 * SR)] = 0; ir = sosfilt(butter(2, [350, 6500], "band", fs=SR, output="sos"), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0))
def room(x): return np.stack([fftconvolve(x[:, c], ir[:, c])[:n] for c in (0, 1)], 1) * .42
f = round(FZ * SR); one = wet.copy(); one[f:] = 0; two = wet.copy(); two[:f] = 0; one = room(one); g = np.ones(n); g[f:] = 0; m = round(.02 * SR); g[f - m:f] = np.linspace(1, 0, m); mix = dry + one * g[:, None] + room(two)
mix = sosfilt(butter(2, 38, "high", fs=SR, output="sos"), mix, axis=0); m = round(.25 * SR); mix[-m:] *= np.linspace(1, 0, m)[:, None]


def ff(args, **k): return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *args], capture_output=True, text=True, **k)
def level(p): s = ff(["-i", p, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr; s = s[s.rindex("Summary:"):]; return float(re.search(r"I:\s+(-?[\d.]+) LUFS", s)[1]), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", s)[1])


out = str(Path(sys.argv[1] if len(sys.argv) > 1 else HERE / "renders/sound.wav").resolve()); Path(out).parent.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as d:
    (Path(d) / "x.f32").write_bytes(mix.astype("<f4").tobytes()); raw = ["-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", d + "/x.f32"]; ff([*raw, "-c:a", "pcm_f32le", d + "/x.wav"]); I, P = level(d + "/x.wav"); gain = LOUD - I
    for _ in range(5):                                              # very short peaks are rounded off first (nobody hears that), so the limiter has little left to do
        z = mix * 10 ** (gain / 20); top = 10 ** ((PEAK - .3) / 20); knee = top * .6; q = np.abs(z); z = np.where(q > knee, np.sign(z) * (knee + (top - knee) * np.tanh((q - knee) / (top - knee))), z); (Path(d) / "x.f32").write_bytes(z.astype("<f4").tobytes())
        ff([*raw, "-af", f"aresample=192000,alimiter=limit={10 ** (PEAK / 20):.4f}:attack=1.5:release=60:level=false,aresample={SR}", "-c:a", "pcm_f32le", out]); got = level(out)
        if abs(got[0] - LOUD) < .15: break
        gain += LOUD - got[0]
    y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", out, "-f", "f32le", "-"], capture_output=True).stdout, "<f4").reshape(-1, 2)
print(f"{out}: {len(y) / SR:.3f} s, {got[0]} LUFS, true peak {got[1]} dBTP; before: {I} LUFS, peak {P}; raised {gain:.1f} dB")
ph = sosfilt(butter(4, [300, 6000], "band", fs=SR, output="sos"), y, axis=0); db = lambda x: 10 * np.log10((x ** 2).mean() + 1e-12)
for t, name in sorted(LOG): a = round(t * SR); w = slice(a - 240, a + 2400); print(f"  {t:5.3f} s  {name:18s} {db(y[w]):6.1f} dB, on a phone {db(ph[w]):6.1f} dB, peak {20 * np.log10(np.abs(y[w]).max() + 1e-9):5.1f}")
for a, b, name in ((FZ + .02, M.T_ASK - .02, "the silence"), (M.T_ASK + .12, 2.95, "after the pop"), (6.5, 6.75, "the hold")): print(f"  {name}: {db(y[round(a * SR):round(b * SR)]):.1f} dB")
