#!/usr/bin/env python3
"""The UXplained logo, drawn from the letters of the films' headline font (Gantari Black, OFL): three directions, a to c.

    pip install fonttools brotli skia-pathops
    python3 build_logo.py            writes options/<a|b|c>/*.svg, and options/shapes.json with the outlines for the film's 3D kit

Everything is real outlines: no font needed to open them, overlaps are joined, and letters or neighbours are cut out of a shape, not painted
over it, so each logo works on any background. Units are the font's: a capital is 668 high, y points up.
"""
import json
import math
from pathlib import Path

import pathops
from fontTools.pens.basePen import BasePen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

HERE = Path(__file__).parent
FONT = HERE.parent / "hyperframes/round-1-1/assets/fonts/Gantari-Black.woff2"
CREAM, BLACK, WHITE, LAV, BRICK = "#F7E8D5", "#0B090B", "#FFFFFF", "#A98CC7", "#A84F49"  # the films' palette
CAP = 668
PAD_X, PAD_Y, RADIUS = 118, 112, 215  # a bubble around a word: room left and right, above and below, and its corner
TAIL = 0.18                           # how far a bubble's tail drops, in bubble heights
GAP = 62                              # between a bubble and the next letter: as much as between p and l
SEAM = 34                             # the gap where one shape sits in front of another
FACE, NAMES = TTFont(FONT), "abc"
GLYPHS, CMAP = FACE.getGlyphSet(), FACE.getBestCmap()


# ------------------------------------------------------------------ outlines
def moved(p, k=1.0, dx=0.0, dy=0.0):
    q = pathops.Path(); p.draw(TransformPen(q.getPen(), (k, 0, 0, k, dx, dy))); return q


def combine(first, others, op):
    b = pathops.OpBuilder(); b.add(first, pathops.PathOp.UNION)
    for p in others: b.add(p, op)
    return b.resolve()


def join(*ps): return combine(ps[0], ps[1:], pathops.PathOp.UNION)
def cut(p, *holes): return combine(p, holes, pathops.PathOp.DIFFERENCE)


def grow(p, by):
    s = pathops.Path(p); s.stroke(by * 2, pathops.LineCap.ROUND_CAP, pathops.LineJoin.ROUND_JOIN, 4); s.convertConicsToQuads(0.1); return join(p, s)


def text(s, left, track=-8):
    """the letters of s, one outline each, the first one starting exactly at `left`"""
    out, x = [], 0
    for ch in s:
        p = pathops.Path(); GLYPHS[CMAP[ord(ch)]].draw(TransformPen(p.getPen(glyphSet=GLYPHS), (1, 0, 0, 1, x, 0))); p.simplify(); out.append(p); x += GLYPHS[CMAP[ord(ch)]].width + track
    d = left - out[0].bounds[0]; return [moved(p, 1, d) for p in out]


def right(ps): return max(p.bounds[2] for p in ps)


def soft_box(x0, y0, x1, y1, r, **tight):
    """a box with the soft corners of an app icon (the curve starts gently, without a kink). tight: another radius for bl, br, tr or tl"""
    p = pathops.Path(); q = p.getPen(); most = min(x1 - x0, y1 - y0) / 2 / 1.528665
    def corner(cx, cy, ux, uy, vx, vy, name):
        k = min(tight.get(name, r), most); at = lambda s, t: (cx + (ux * s + vx * t) * k, cy + (uy * s + vy * t) * k)
        q.lineTo(at(1.528665, 0)); q.curveTo(at(1.088493, 0), at(0.868407, 0), at(0.631494, 0.074911)); q.curveTo(at(0.372824, 0.169060), at(0.169060, 0.372824), at(0.074911, 0.631494)); q.curveTo(at(0, 0.868407), at(0, 1.088493), at(0, 1.528665))
    q.moveTo(((x0 + x1) / 2, y0)); corner(x1, y0, -1, 0, 0, 1, "br"); corner(x1, y1, 0, -1, -1, 0, "tr"); corner(x0, y1, 1, 0, 0, -1, "tl"); corner(x0, y0, 0, 1, 1, 0, "bl"); q.closePath(); return p


def polygon(pts, radii):
    """a polygon with rounded corners, one radius for each"""
    p = pathops.Path(); q = p.getPen(); n = len(pts)
    for i, b in enumerate(pts):
        (ux, uy), (vx, vy) = [((o[0] - b[0]) / math.dist(o, b), (o[1] - b[1]) / math.dist(o, b)) for o in (pts[i - 1], pts[(i + 1) % n])]
        a = math.acos(max(-1, min(1, ux * vx + uy * vy))); d = radii[i] / math.tan(a / 2); h = 4 / 3 * math.tan((math.pi - a) / 4) * radii[i]
        s, e = (b[0] + ux * d, b[1] + uy * d), (b[0] + vx * d, b[1] + vy * d); (q.lineTo if i else q.moveTo)(s)
        if d: q.curveTo((s[0] - ux * h, s[1] - uy * h), (e[0] - vx * h, e[1] - vy * h), e)
    q.closePath(); return p


def bubble(x0, x1, side="left", top=CAP + PAD_Y, bottom=-PAD_Y, r=RADIUS):
    """a speech bubble: its outer edge runs straight down and becomes the tail"""
    h = top - bottom; X = (lambda x: x0 + x) if side == "left" else (lambda x: x1 - x)
    pts, radii = [(X(0), bottom + 0.42 * h), (X(0), bottom - TAIL * h), (X(0.42 * h), bottom), (X(0.42 * h), bottom + 0.42 * h)], [0, 0.03 * h, 0, 0]
    if side == "right": pts, radii = pts[::-1], radii[::-1]
    return join(soft_box(x0, bottom, x1, top, r, **{"bl" if side == "left" else "br": 0.05 * h}), polygon(pts, radii))


def cursor(tip, k):
    """the brick pointer of the films. tip = where it points"""
    pts = [(0, 0), (0, -1.42), (0.33, -1.12), (0.55, -1.62), (0.83, -1.5), (0.61, -1.01), (1.04, -1.01)]
    return polygon([(tip[0] + x * k, tip[1] + y * k) for x, y in pts], [0.05 * k] * len(pts))


# ------------------------------------------------------------------ the three directions: [(part, outline)], first one at the back
def one_word():
    """a: your bubble of October. UX in the same size as the rest of the word"""
    ux = text("UX", PAD_X, -22); end = right(ux) + PAD_X
    return [("bubble", bubble(0, end)), *(("in", p) for p in ux), *(("word", p) for p in text("plained", end + GAP))]


def one_mark():
    ux = text("UX", PAD_X, -22); return [("bubble", bubble(0, right(ux) + PAD_X)), *(("in", p) for p in ux)]


def two_word():
    """b: UX says something, ai answers: both stand in the name"""
    ux = text("UX", PAD_X, -22); a = right(ux) + PAD_X; pl = text("pl", a + GAP); b = right(pl) + GAP; ai = text("ai", b + 96); c = right(ai) + 96
    return [("bubble", bubble(0, a)), *(("in", p) for p in ux), *(("word", p) for p in pl), ("bubble2", bubble(b, c, "right", r=190)), *(("in2", p) for p in ai), *(("word", p) for p in text("ned", c + GAP))]


def two_mark(k=0.8):
    ux = text("UX", PAD_X, -22); a = right(ux) + PAD_X; ai = text("ai", 112); w = right(ai) + 112; dx, dy = a + 40 - w * k, -86 - 784 * k  # it hangs from the corner of the UX bubble, clear of the letters
    small = moved(bubble(0, w, "right", top=784, bottom=-84, r=190), k, dx, dy)
    return [("bubble", cut(bubble(0, a), grow(small, SEAM))), *(("in", p) for p in ux), ("bubble2", small), *(("in2", moved(p, k, dx, dy)) for p in ai)]


def tag(word, bottom, track, k=640):
    left = PAD_X + 130; ps = text(word, left, track); point = cursor((left - 92 - 1.04 * k, CAP + PAD_Y + 400), k)
    return [("bubble", cut(soft_box(0, bottom, right(ps) + PAD_X, CAP + PAD_Y, 200, tl=46), grow(point, SEAM))), *(("in2" if word[i] in "ai" else "in", p) for i, p in enumerate(ps)), ("cursor", point)]


def tag_word():
    """c: the name tag of a designer's cursor, as in a shared design file"""
    return tag("UXplained", -182 - 80, -8)


def tag_mark(): return tag("UX", -PAD_Y, -22)


SHAPES = {"a": (one_word, one_mark), "b": (two_word, two_mark), "c": (tag_word, tag_mark)}
# colours of the parts on each background
COLOURS = {
    "a": {CREAM: dict(bubble=LAV, **{"in": BLACK}, word=BLACK), BLACK: dict(bubble=LAV, **{"in": BLACK}, word=WHITE), LAV: dict(bubble=BLACK, **{"in": WHITE}, word=BLACK)},
    "b": {CREAM: dict(bubble=BLACK, **{"in": WHITE}, word=BLACK, bubble2=LAV, in2=BLACK), BLACK: dict(bubble=WHITE, **{"in": BLACK}, word=WHITE, bubble2=LAV, in2=BLACK), LAV: dict(bubble=BLACK, **{"in": WHITE}, word=BLACK, bubble2=WHITE, in2=BLACK)},
    "c": {CREAM: dict(bubble=BLACK, **{"in": WHITE}, in2=LAV, cursor=BRICK), BLACK: dict(bubble=LAV, **{"in": BLACK}, in2=BLACK, cursor=WHITE), LAV: dict(bubble=BLACK, **{"in": WHITE}, in2=WHITE, cursor=BLACK)},
}
PICTURE = LAV  # behind the round profile picture: on cream or black the small sizes get lost on a white or a dark screen


# ------------------------------------------------------------------ files
class Pen(BasePen):
    """an SVG path with y down, in the few commands the 3D kit reads: M L C Z"""
    def __init__(self): super().__init__(None); self.out, self.on = [], []
    def add(self, c, *pts): self.on.append(pts[-1]); self.out.append(c + " ".join(f"{round(v, 1):g}" for x, y in pts for v in (x, -y)))
    def _moveTo(self, p): self.add("M", p)
    def _lineTo(self, p): self.add("L", p)
    def _curveToOne(self, a, b, c): self.add("C", a, b, c)
    def _closePath(self): self.out.append("Z")


def d(p): pen = Pen(); p.draw(pen); return "".join(pen.out)
def box(parts): b = [p.bounds for _, p in parts]; return min(q[0] for q in b), min(q[1] for q in b), max(q[2] for q in b), max(q[3] for q in b)


def one_colour(parts):
    """the same logo in a single colour: what stands inside a bubble becomes a hole"""
    ins = [p for part, p in parts if part.startswith("in")]; return [("word", p if part in ("word", "cursor") else cut(p, *ins)) for part, p in parts if not part.startswith("in")]


def svg(parts, colours, view, size=None, back=None):
    x0, y0, x1, y1 = view; w, h = x1 - x0, y1 - y0; at = f' width="{size[0]}" height="{size[1]}"' if size else ""
    ground = f'<rect x="{x0:g}" y="{-y1:g}" width="{w:g}" height="{h:g}" fill="{back}"/>\n' if back else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.1f} {-y1:.1f} {w:.1f} {h:.1f}"{at}><title>UXplained</title>\n{ground}' + "\n".join(f'<path fill="{colours[part]}" d="{d(p)}"/>' for part, p in parts) + "\n</svg>\n"


def in_circle(parts):
    """the square whose inscribed circle (what YouTube and Instagram show) holds every point, with 7% air"""
    pen = Pen(); [p.draw(pen) for _, p in parts]; pts = pen.on; x, y, k = sum(q[0] for q in pts) / len(pts), sum(q[1] for q in pts) / len(pts), 0.5
    for _ in range(3000): f = max(pts, key=lambda q: math.dist(q, (x, y))); x += (f[0] - x) * k; y += (f[1] - y) * k; k *= 0.996
    r = max(math.dist(q, (x, y)) for q in pts) / 0.93; return x - r, y - r, x + r, y + r


def main():
    shapes = {}
    for name in NAMES:
        word, mark = (f() for f in SHAPES[name]); out = HERE / "options" / name; out.mkdir(parents=True, exist_ok=True)
        for where, ground in (("cream", CREAM), ("black", BLACK), ("lavender", LAV)):
            (out / f"wordmark-on-{where}.svg").write_text(svg(word, COLOURS[name][ground], box(word))); (out / f"mark-on-{where}.svg").write_text(svg(mark, COLOURS[name][ground], box(mark)))
        (out / "wordmark-one-colour.svg").write_text(svg(one_colour(word), {"word": BLACK}, box(word)))
        (out / "profile.svg").write_text(svg(mark, COLOURS[name][PICTURE], in_circle(mark), (1080, 1080), PICTURE))
        shapes[name] = {k: {"box": [round(v, 1) for v in box(ps)], "parts": [[part, d(p)] for part, p in ps]} for k, ps in (("word", word), ("mark", mark))}
        x0, y0, x1, y1 = box(word); print(f"{name}: wordmark {x1 - x0:.0f} x {y1 - y0:.0f}, {len(word)} parts; mark {len(mark)} parts")
    (HERE / "options/shapes.json").write_text(json.dumps(shapes, separators=(",", ":")))


if __name__ == "__main__":
    main()
