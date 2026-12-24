"""Letters as outlines, from the series' headline font (Gantari Black, OFL)."""
from pathlib import Path
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
FONT = Path(__file__).resolve().parents[2] / "round-1-1/assets/fonts/Gantari-Black.woff2"
_f = TTFont(FONT); _g, _c = _f.getGlyphSet(), _f.getBestCmap()


def outline(ch, steps=16):
    """[[(x, y), ...], ...] in font units, y up"""
    pen = DecomposingRecordingPen(_g); _g[_c[ord(ch)]].draw(pen); out, cur = [], []
    for op, a in pen.value:
        if op == "moveTo": cur = [a[0]]
        elif op == "lineTo": cur.append(a[0])
        elif op == "qCurveTo":
            p0 = cur[-1]; pts = list(a); on = []
            for i in range(len(pts) - 1): on.append((pts[i], pts[i + 1] if i == len(pts) - 2 else ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)))
            for c, p1 in on:
                for k in range(1, steps + 1): t = k / steps; cur.append(tuple((1 - t) ** 2 * p0[j] + 2 * t * (1 - t) * c[j] + t * t * p1[j] for j in (0, 1)))
                p0 = p1
        elif op == "curveTo":
            p0, (c1, c2, p1) = cur[-1], a
            for k in range(1, steps + 1): t = k / steps; cur.append(tuple((1 - t) ** 3 * p0[j] + 3 * t * (1 - t) ** 2 * c1[j] + 3 * t * t * (1 - t) * c2[j] + t ** 3 * p1[j] for j in (0, 1)))
        elif op in ("closePath", "endPath"):
            if cur[0] == cur[-1]: cur = cur[:-1]
            out.append(cur)
    return out


def box(cs): xs = [x for c in cs for x, _ in c]; ys = [y for c in cs for _, y in c]; return min(xs), min(ys), max(xs), max(ys)


CAP = 668
SIZE = 0.80 / (lambda b: b[2] - b[0])(box(outline("X")))            # on a tile 1 wide, the X is 0.80 wide


def letter(ch, steps=16):
    """the letter's outline on its tile: centred, in tile units, y up"""
    cs = outline(ch, steps); x0, _, x1, _ = box(cs); return [[((x - (x0 + x1) / 2) * SIZE, (y - CAP / 2) * SIZE) for x, y in c] for c in cs]


if __name__ == "__main__":
    for ch in "UXPLAINED?": b = box(outline(ch)); print(ch, [round(v) for v in b], "on the tile", round((b[2] - b[0]) * SIZE, 2), "x", round((b[3] - b[1]) * SIZE, 2))
