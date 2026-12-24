#!/usr/bin/env python3
"""python3 tools/flash.py <video> [film second it starts at]

Checks a video against the web guideline for photosensitive viewers (WCAG 2.3.1): no more than three flashes a second.
A flash is a pair of opposite changes in brightness of 10% or more, where the darker side is under 80%. The script counts them for
every 10 px cell in every one-second window, then finds the patch of view (10 degrees: 0.77 of a phone's width, 4:3) with the largest
share of cells over three. Over 25% fails. It counts cells even when they don't flash at the same moment, so a pass is a safe pass.
Needs ffmpeg and numpy. Takes about 15 seconds for a 65-second Short."""
import subprocess, sys
import numpy as np

W, H, RW, RH = 108, 192, 83, 62
video, t0 = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf", f"scale={W}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
frames = np.frombuffer(raw, np.uint8).reshape(-1, H * W, 3)
lut = np.arange(256) / 255.0
lut = np.where(lut <= 0.04045, lut / 12.92, ((lut + 0.055) / 1.055) ** 2.4).astype(np.float32)
light = lambda t: lut[frames[t]] @ np.array([0.2126, 0.7152, 0.0722], np.float32)

n = len(frames)
turn, way, hit = light(0).copy(), np.zeros(H * W, np.int8), np.zeros((n, H * W), bool)
for t in range(1, n):
    x = light(t)
    up, down = (way <= 0) & (x - turn >= 0.1) & (turn < 0.8), (way >= 0) & (turn - x >= 0.1) & (x < 0.8)
    hit[t] = up | down
    further = ~hit[t] & (((way > 0) & (x > turn)) | ((way < 0) & (x < turn)))
    turn = np.where(hit[t] | further, x, turn)
    way = np.where(up, 1, np.where(down, -1, way)).astype(np.int8)

window = min(30, n)
count, worst = hit[:window].sum(0).astype(np.int16), []
for t in range(n - window + 1):
    if t:
        count = count + hit[t + window - 1] - hit[t - 1]
    over = (count // 2 > 3).reshape(H, W)
    s = np.pad(over.astype(np.int32).cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    s = s[RH:, RW:] - s[:-RH, RW:] - s[RH:, :-RW] + s[:-RH, :-RW]
    k = int(s.argmax())
    worst.append((s.max() / (RW * RH), over.mean(), k // s.shape[1] * 10, k % s.shape[1] * 10))
bad = [t for t, w in enumerate(worst) if w[0] > 0.25]
i = max(range(len(worst)), key=lambda t: worst[t][0])
print(f"{video.split('/')[-1]}: worst patch {100 * worst[i][0]:.1f}% (limit 25%), whole screen {100 * worst[i][1]:.1f}%, in the second from {t0 + i / 30:.2f}, patch at y {worst[i][2]}, x {worst[i][3]}")
print("OK" if not bad else f"TOO MUCH FLASHING in the seconds starting {t0 + bad[0] / 30:.2f} to {t0 + bad[-1] / 30:.2f}")
sys.exit(1 if bad else 0)
