"""Pairs the closed row of tiles with the logo, so the ending can turn one into the other. Writes assets/js/logo.js and assets/logo.svg.
The logo is logo B of video-agent/brand, letter for letter: only its colours are the intro's. Needs fonttools, brotli, skia-pathops, numpy.
Another logo? Change parts() and COLOURS here; the rest of the film stays as it is."""
import json, sys
from pathlib import Path
import numpy as np
HERE = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(HERE / "3d"), str(HERE.parents[1] / "brand")]
import build_logo as B, glyphs, motion as M
from fontTools.pens.recordingPen import DecomposingRecordingPen, RecordingPen
COLOURS = dict(ux="#C5FF5C", ink="#151319", cream="#FFF0DC", ai="#E6DAFF")
WIDE, CX, CY, N = 700, 540, 800, 220                              # the logo's width and middle in the picture; points per outline


def contours(p, steps=24):
    """a pathops path as closed lists of points, y up"""
    pen = RecordingPen(); p.draw(pen); out, cur = [], []
    for op, a in pen.value:
        if op == "moveTo": cur = [a[0]]
        elif op == "lineTo": cur.append(a[0])
        elif op in ("curveTo", "qCurveTo"):
            if a[-1] is None: a = (*a[:-1], ((a[-2][0] + a[0][0]) / 2, (a[-2][1] + a[0][1]) / 2)); cur = [a[-1]]            # a circle without corner points
            p0 = cur[-1]; pts = list(a)
            if op == "curveTo": segs = [(p0, *pts)]
            else: on = [((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2) for i in range(len(pts) - 2)] + [pts[-1]]; q = [p0] + on; segs = [(q[i], pts[i], q[i + 1]) for i in range(len(on))]
            for s in segs:
                for k in range(1, steps + 1):
                    t = k / steps; c = [np.array(v, float) for v in s]
                    while len(c) > 1: c = [c[i] * (1 - t) + c[i + 1] * t for i in range(len(c) - 1)]
                    cur.append(tuple(c[0]))
        elif op in ("closePath", "endPath"): out.append(cur)
    return [np.array(c[:-1] if np.allclose(c[0], c[-1]) else c, float) for c in out]


def area(c): x, y = c[:, 0], c[:, 1]; return .5 * float(np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y))
def even(c, n=N, cw=True):
    """n points at equal steps along the outline, always turning the same way"""
    c = c if (area(c) > 0) == cw else c[::-1]; q = np.vstack([c, c[:1]]); d = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; t = np.linspace(0, d[-1], n, endpoint=False); return np.stack([np.interp(t, d, q[:, 0]), np.interp(t, d, q[:, 1])], 1)


def pair(a, b):
    """turn b's starting point so that every point travels the least"""
    a, b = even(a), even(b); norm = lambda c: (c - (c.min(0) + c.max(0)) / 2) / np.maximum(np.ptp(c, axis=0), 1); x, y = norm(a), norm(b); k = min(range(N), key=lambda k: float(((x - np.roll(y, -k, 0)) ** 2).sum())); return a, np.roll(b, -k, 0)


def field(cs, X, Y):
    """distance to a shape made of outlines (holes included), minus inside"""
    d, inn = np.full(X.shape, 1e9), np.zeros(X.shape, bool)
    for c in cs:
        for a, b in zip(c, np.roll(c, -1, 0)):
            e = b - a; q = e @ e
            if q < 1e-12: continue
            t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1]) / q, 0, 1); d = np.minimum(d, np.hypot(X - a[0] - t * e[0], Y - a[1] - t * e[1]))
            if (a[1] > Y.min()) or (b[1] > Y.min()): inn ^= ((a[1] > Y) != (b[1] > Y)) & (X < e[0] * (Y - a[1]) / (e[1] or 1e-12) + a[0])
    return np.where(inn, -d, d)


def melt(a, b, steps=29, top=1.12, st=.6):
    """shape a turning into shape b, both around 0,0: the edge closes in on the letter from all sides, holes open by themselves. SVG paths, from 0 to 1.12 (a little too far)"""
    from skimage.measure import approximate_polygon, find_contours
    lo, hi = box(a + b); xs, ys = np.arange(lo[0] - 8, hi[0] + 8, st), np.arange(lo[1] - 8, hi[1] + 8, st); X, Y = np.meshgrid(xs, ys); fa, fb = field(a, X, Y), field(b, X, Y); out = []
    for s in np.linspace(0, top, steps): out.append("".join("M" + "L".join(f"{xs[0] + q[1] * st:.2f} {ys[0] + q[0] * st:.2f}" for q in approximate_polygon(c, .05)[:-1]) + "Z" for c in find_contours(fa * (1 - s) + fb * s, 0) if len(c) > 6))
    return out


def box(cs): q = np.vstack(cs); return q.min(0), q.max(0)
def rect(x0, y0, x1, y1, r=(0, 0, 0, 0), n=10):
    """round rectangle; r = corners top left, top right, bottom right, bottom left (y down)"""
    out = []
    for (cx, cy, a0), q in zip(((x0, y0, 180), (x1, y0, 270), (x1, y1, 0), (x0, y1, 90)), r):
        sx, sy = (1 if cx == x0 else -1), (1 if cy == y0 else -1); a = np.radians(a0 + 90 * np.arange(n + 1) / n); out.append(np.stack([cx + sx * q + q * np.cos(a), cy + sy * q + q * np.sin(a)], 1) if q else np.array([[cx, cy]]))
    return np.vstack(out)


def build():
    logo = B.two_word(); x0, y0, x1, y1 = B.box(logo); k = WIDE / (x1 - x0); put = lambda c: np.stack([CX + (c[:, 0] - (x0 + x1) / 2) * k, CY - (c[:, 1] - (y0 + y1) / 2) * k], 1); by = {}
    for n, p in logo: by.setdefault(n, []).append([put(c) for c in contours(p)])
    # the tiles, exactly where the 3D camera leaves them
    eye, at, wide, up = M.camera(M.T_SNAP + .2); s = 1080 / wide; tile = [(CX + (M.places(M.T_SNAP + .2)[i] - at[0]) * s, 960 - up - (M.H / 2 - at[2]) * s) for i in range(M.N)]; w, h, r = M.W * s, M.H * s, M.R * s
    cap = lambda i: [np.array([(tile[i][0] + x * s, tile[i][1] - y * s) for x, y in c]) for c in glyphs.letter(M.WORD[i])]; T = lambda i: rect(tile[i][0] - w / 2, tile[i][1] - h / 2, tile[i][0] + w / 2, tile[i][1] + h / 2, (r,) * 4)
    letters = dict(zip("plned", by["word"])); letters.update(zip("ai", by["in2"])); out = []
    for i, ch in enumerate("plained", 2):
        cs = [c for c in letters[ch] if abs(area(c)) > .5]; lo, hi = box(cs); mid = (lo + hi) / 2; holes = [c for c in cs if any(inside(c, o) for o in cs if o is not c)]; gap = box([max(holes, key=lambda c: abs(area(c)))]) if holes else (lo, hi)
        out.append(dict(id=ch + str(i), steps=melt([T(i) - tile[i]], [c - mid for c in cs]), cap=cap(i), at=tile[i], to=mid, home=(gap[0] + gap[1]) / 2))
    ux = pair(rect(tile[0][0] - w / 2, tile[0][1] - h / 2, tile[1][0] + w / 2, tile[1][1] + h / 2, (r,) * 4), by["bubble"][0][0]); big = []
    for i in (0, 1): lo, hi = box(cap(i)); l2, h2 = box(by["in"][i]); big.append(dict(cap=by["in"][i], frm=[*((lo + hi) / 2), float((hi - lo)[1] / (h2 - l2)[1])], to=[*((l2 + h2) / 2), 1]))
    return dict(tiles=[dict(x=x, y=y, w=w, h=h, r=r, cap=cap(i)) for i, (x, y) in enumerate(tile)], ux=ux, big=big, ai=by["bubble2"][0][0], dark=out, box=[CX - WIDE / 2, CY - (y1 - y0) * k / 2, CX + WIDE / 2, CY + (y1 - y0) * k / 2]), logo, (x0, y0, x1, y1), k


def inside(c, o):
    x, y = c.mean(0); a, b = o, np.roll(o, -1, 0); hit = ((a[:, 1] > y) != (b[:, 1] > y)) & (x < (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / (b[:, 1] - a[:, 1] + 1e-12) + a[:, 0]); return bool(hit.sum() % 2)


if __name__ == "__main__":
    d, logo, (x0, y0, x1, y1), k = build(); rnd = lambda v: v if isinstance(v, (str, int)) else [rnd(a) for a in v] if isinstance(v, (list, tuple)) else {a: rnd(b) for a, b in v.items()} if isinstance(v, dict) else [[round(float(a), 2) for a in p] for p in v] if isinstance(v, np.ndarray) and v.ndim == 2 else [round(float(a), 2) for a in v] if isinstance(v, np.ndarray) else round(float(v), 4)
    paint = dict(bubble=COLOURS["ux"], bubble2=COLOURS["ai"]); body = "".join(f'<path d="{B.d(p)}" fill="{paint.get(n, COLOURS["ink"])}"/>' for n, p in logo)
    (HERE / "assets/logo.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:g} {-y1:g} {x1 - x0:g} {y1 - y0:g}" role="img" aria-label="UXplained">{body}</svg>\n'); (HERE / "assets/js/logo.js").write_text("// made by tools/logo.py: the closed row of tiles, the logo, and which point goes where\nwindow.LOGO = " + json.dumps(rnd({**d, "colours": COLOURS, "snap": M.T_SNAP, "svg": body, "view": [float(x0), float(-y1), float(x1 - x0), float(y1 - y0)]}), separators=(",", ":")) + ";\n")
    print("tiles", [round(float(v), 1) for v in d["tiles"][0].values() if not isinstance(v, list)], "logo box", [round(float(v), 1) for v in d["box"]], "file", (HERE / "assets/js/logo.js").stat().st_size // 1024, "KB")
