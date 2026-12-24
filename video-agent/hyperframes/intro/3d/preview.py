"""A quick flat drawing of the film (no light, no blur) to judge timing and camera in seconds: python3 preview.py <out folder> [from,to] [step]"""
import math, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
import motion as M, glyphs
BG, LIME, INK, CREAM, CORAL = (183, 154, 244), (197, 255, 92), (21, 19, 25), (255, 240, 220), (255, 107, 74)
WD, HT, Q = 270, 480, 2
LET = [glyphs.letter(c, 4) for c in M.WORD]; ASK = glyphs.letter("?", 4)
shade = lambda c, k: tuple(int(max(0, min(255, v * k + (30 if c == INK else 0) * (k - 1)))) for v in c)


def view(t):
    eye, at, wide, up = M.camera(t); f = at - eye; r = np.linalg.norm(f); f = f / r; rt = np.cross(f, [0, 0, 1.0]); rt /= np.linalg.norm(rt); u = np.cross(rt, f); F = 1080 * r / wide
    def proj(p):
        d = np.asarray(p, float) - eye; z = d @ f; z = np.maximum(z, 0.05); return np.stack([540 + F * (d @ rt) / z, 960 - up - F * (d @ u) / z], -1)
    return eye, proj, f


def frame(t):
    eye, proj, ahead = view(t); im = Image.new("RGB", (WD * Q, HT * Q), BG); dr = ImageDraw.Draw(im, "RGBA"); k = WD * Q / 1080
    poly = lambda pts, c: dr.polygon([tuple(q) for q in proj(pts) * k], fill=c)
    ts = M.tiles(t); y0, y1 = -M.D / 2, M.D / 2
    for cx, cz, a in ts:                                                         # shadows, straight down
        if (np.array([cx, 0, cz]) - eye) @ ahead < 1.2: continue
        c, s = math.cos(a), math.sin(a); xs = [cx + u * M.W / 2 * c + v * M.H / 2 * s for u in (-1, 1) for v in (-1, 1)]
        poly([(min(xs), y0, 0), (max(xs) + .25, y0, 0), (max(xs) + .25, y1 + .2, 0), (min(xs), y1 + .2, 0)], (90, 60, 150, 90))
    for i in sorted(range(M.N), key=lambda i: -abs(ts[i][0] - eye[0])):
        cx, cz, a = ts[i]; c, s = math.cos(a), math.sin(a); col = LIME if i < 2 else INK
        if (np.array([cx, 0, cz]) - eye) @ ahead < 1.2: continue                 # beside or behind the camera
        w = lambda u, v, y: (cx + u * c + v * s, y, cz - u * s + v * c); hw, hh = M.W / 2, M.H / 2; q = [(-hw, -hh), (hw, -hh), (hw, hh), (-hw, hh)]
        for e in range(4):
            (u0, v0), (u1, v1) = q[e], q[(e + 1) % 4]; nx, nz = (v1 - v0), -(u1 - u0); n = np.array([nx * c + nz * s, 0, -nx * s + nz * c]); mid = np.array(w((u0 + u1) / 2, (v0 + v1) / 2, 0))
            if n @ (eye - mid) > 0: poly([w(u0, v0, y0), w(u1, v1, y0), w(u1, v1, y1), w(u0, v0, y1)], shade(col, 1.12 if n[2] > 0.5 else 0.72 if n[2] > -0.5 else 0.55))
        poly([w(u, v, y0) for u, v in q], col); cs = LET[i]; ink = INK if i < 2 else CREAM
        for j, cc in enumerate(cs): poly([w(u, v, y0 - .01) for u, v in cc], ink if j == 0 else col)
    b = M.question(t)
    if b and b[1] > 0.02:
        (x, y, z), sz, turn = b; c, s = math.cos(turn), math.sin(turn)
        for cc in ASK: poly([(x + (u * c + v * s) * sz, y, z + (-u * s + v * c) * sz) for u, v in cc], LIME)
    q = M.cursor(t)
    if q and q[4] > 0.02:
        (x, y, z), turn, tip, sq, size = q; c, s = math.cos(turn), math.sin(turn); wide = 1 / math.sqrt(sq); pts = []
        for px, py in M.ARROW:                                                   # squash along the arrow's own axis
            ax = np.array([0.39, -0.92]); al = px * ax[0] + py * ax[1]; ac = px * 0.92 + py * 0.39; px, py = al * sq * ax[0] + ac * wide * 0.92, al * sq * ax[1] + ac * wide * 0.39
            u, v = px * size, py * size; pts.append((x + u * c - v * s, y - tip * (-v), z + u * s + v * c))
        poly(pts, CORAL)
    return im.resize((WD, HT), Image.LANCZOS)


LIN = np.where((np.arange(256) / 255) <= .04045, np.arange(256) / 255 / 12.92, ((np.arange(256) / 255 + .055) / 1.055) ** 2.4).astype("f")
def blurred(n, shutter=0.4, k=5):
    """the same with motion blur: the light of k moments, added up"""
    v = sum(LIN[np.asarray(frame(max(0, (n + shutter * (j + .5) / k - shutter / 2) / M.FPS)))] for j in range(k)) / k; return Image.fromarray((np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - .055) * 255 + .5).astype("uint8"))


if __name__ == "__main__":
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); a, b = (float(v) for v in (sys.argv[2] if len(sys.argv) > 2 else "0,5.6").split(",")); step = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    fs = list(range(round(a * M.FPS), round(b * M.FPS), step)); 
    if step == 1:
        from multiprocessing import Pool
        with Pool(4) as pool: ims = pool.map(blurred, fs, chunksize=8)
    else: ims = [frame(n / M.FPS) for n in fs]
    if step == 1:
        p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{WD}x{HT}", "-r", "30", "-i", "-", "-c:v", "libx264", "-crf", "14", "-pix_fmt", "yuv420p", str(out / "quick.mp4")], stdin=subprocess.PIPE)
        for im in ims: p.stdin.write(im.tobytes())
        p.stdin.close(); p.wait()
    pick = [i for i in range(len(fs)) if step > 1 or i % 6 == 0]; C = 10; rows = math.ceil(len(pick) / C); w, h = 180, 320; sheet = Image.new("RGB", (C * w, rows * (h + 14)), "#fff"); d = ImageDraw.Draw(sheet)
    for k, i in enumerate(pick): x, y = k % C * w, k // C * (h + 14); sheet.paste(ims[i].resize((w, h)), (x, y + 14)); d.text((x + 4, y + 1), f"{fs[i] / 30:.2f}s", fill="#000")
    sheet.save(out / "quick.png")
