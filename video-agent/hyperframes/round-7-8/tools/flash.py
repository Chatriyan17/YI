#!/usr/bin/env python3
"""python3 tools/flash.py <video> [film second it starts at]

Checks a video against the web guideline for photosensitive viewers (WCAG 2.3.1): no more than three flashes a second.
A flash is a pair of opposite changes in brightness of 10% or more, where the darker side is under 80%. A red flash is a pair of
opposite changes to or from a saturated red (YouTube's is one), and has the same limit. The script counts them for every 10 px cell in
every one-second window, then finds the patch of view (10 degrees: 0.77 of a phone's width, 4:3) with the largest share of cells over
three. Over 25% fails. It counts cells even when they don't flash at the same moment, so a pass is a safe pass.
Needs ffmpeg and numpy. Takes about 25 seconds for a 65-second Short."""
import subprocess, sys
import numpy as np

W, H, RW, RH = 108, 192, 83, 62
video, t0 = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf", f"scale={W}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
frames = np.frombuffer(raw, np.uint8).reshape(-1, H * W, 3)
lut = np.arange(256) / 255.0
lut = np.where(lut <= 0.04045, lut / 12.92, ((lut + 0.055) / 1.055) ** 2.4).astype(np.float32)
n, window = len(frames), min(30, len(frames))


def light(t):
    """how bright each cell is, 0 to 1"""
    v = lut[frames[t]] @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    return v, v


def red(t):
    """how red each cell is, and whether that is a saturated red"""
    c = lut[frames[t]]
    return 320 * np.maximum(0, c[:, 0] - c[:, 1] - c[:, 2]), c[:, 0] >= 0.8 * np.maximum(1e-4, c.sum(1))


def turns(signal, step, matters):
    """for every frame, the cells that have turned round by a full step since their last turning point"""
    (turn, was), way, hit = signal(0), np.zeros(H * W, np.int8), np.zeros((n, H * W), bool)
    for t in range(1, n):
        x, now = signal(t)
        ok = matters(was, now)
        up, down = (way <= 0) & (x - turn >= step) & ok, (way >= 0) & (turn - x >= step) & ok
        hit[t] = up | down
        moved = hit[t] | ((way > 0) & (x > turn)) | ((way < 0) & (x < turn))
        turn, was = np.where(moved, x, turn), np.where(moved, now, was)
        way = np.where(up, 1, np.where(down, -1, way)).astype(np.int8)
    return hit


def worst_patch(hit):
    count, out = hit[:window].sum(0).astype(np.int16), []
    for t in range(n - window + 1):
        if t:
            count = count + hit[t + window - 1] - hit[t - 1]
        over = (count // 2 > 3).reshape(H, W)
        s = np.pad(over.astype(np.int32).cumsum(0).cumsum(1), ((1, 0), (1, 0)))
        s = s[RH:, RW:] - s[:-RH, RW:] - s[RH:, :-RW] + s[:-RH, :-RW]
        k = int(s.argmax())
        out.append((s.max() / (RW * RH), over.mean(), k // s.shape[1] * 10, k % s.shape[1] * 10))
    return out


failed = False
for name, hit in (("light", turns(light, 0.1, lambda a, b: np.minimum(a, b) < 0.8)), ("red", turns(red, 20, lambda a, b: a | b))):
    worst = worst_patch(hit)
    bad = [t for t, w in enumerate(worst) if w[0] > 0.25]
    i = max(range(len(worst)), key=lambda t: worst[t][0])
    print(f"{video.split('/')[-1]}, {name}: worst patch {100 * worst[i][0]:.1f}% (limit 25%), whole screen {100 * worst[i][1]:.1f}%, in the second from {t0 + i / 30:.2f}, patch at y {worst[i][2]}, x {worst[i][3]}")
    if bad:
        failed = True
        runs = [[bad[0], bad[0]]]
        for t in bad[1:]:
            runs[-1][1] = t if t - runs[-1][1] < 15 else runs[-1][1]
            if t - runs[-1][1] >= 15: runs.append([t, t])
        print("windows that fail: " + ", ".join(f"{t0 + a / 30:.2f}-{t0 + b / 30 + 1:.2f} ({100 * max(worst[t][0] for t in range(a, b + 1)):.0f}%)" for a, b in runs))
        print(f"TOO MUCH FLASHING in the seconds starting {t0 + bad[0] / 30:.2f} to {t0 + bad[-1] / 30:.2f}")
print("FAILED" if failed else "OK")
sys.exit(failed)
