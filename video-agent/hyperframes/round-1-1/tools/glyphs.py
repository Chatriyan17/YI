import json, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont, OverlapMode
from fontTools.pens.recordingPen import DecomposingRecordingPen
# python3 tools/glyphs.py : turns the font's letters into outlines the 3D scenes can extrude (needs fonttools and brotli)
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SRC = os.path.join(ROOT, "assets/fonts/MonaSans-Variable.woff2")
CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.!?,>_'+-\u2019"
ASCII = "".join(chr(c) for c in range(33, 127)) + "\u2019\u2022"
OUT = os.path.join(ROOT, "src/glyphs.json")
out = {}
for name, wg, w, chars in (("wide", 900, 125, CAPS), ("mid", 900, 100, CAPS), ("slim", 900, 75, CAPS), ("text", 700, 100, ASCII)):
    f = instantiateVariableFont(TTFont(SRC), {"wght": wg, "wdth": w}, inplace=False, overlap=OverlapMode.REMOVE)
    gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm
    d = {}
    for c in chars:
        g = cmap.get(ord(c))
        if not g: continue
        pen = DecomposingRecordingPen(gs); gs[g].draw(pen)
        cmds = []
        for op, pts in pen.value:
            if op == "moveTo": cmds.append(["M", *pts[0]])
            elif op == "lineTo": cmds.append(["L", *pts[0]])
            elif op == "curveTo": cmds.append(["C", *[v for p in pts for v in p]])
            elif op == "qCurveTo":
                ps = list(pts)
                for i in range(len(ps) - 1):
                    q = ps[i]
                    e = ps[i + 1] if i == len(ps) - 2 else ((ps[i][0] + ps[i + 1][0]) / 2, (ps[i][1] + ps[i + 1][1]) / 2)
                    cmds.append(["Q", *q, *e])
            elif op in ("closePath", "endPath"): cmds.append(["Z"])
        d[c] = {"w": round(gs[g].width / upm, 4), "p": [[k[0]] + [round(v / upm, 4) for v in k[1:]] for k in cmds]}
    d[" "] = {"w": round(gs[cmap[32]].width / upm, 4), "p": []}
    out[name] = d
json.dump(out, open(OUT, "w"), separators=(",", ":"))
print({k: len(v) for k, v in out.items()}, os.path.getsize(OUT))
