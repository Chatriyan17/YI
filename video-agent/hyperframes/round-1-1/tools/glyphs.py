"""python3 tools/glyphs.py : turns the two fonts' letters into outlines (src/glyphs.json), so the 3D scenes can extrude them and
print them on labels without waiting for a font to load. Needs fonttools and brotli."""
import json, os
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FONTS = {"head": "Gantari-Black.woff2", "mono": "JetBrainsMono-Bold.woff2"}
CHARS = "".join(chr(c) for c in range(33, 127)) + "\u2019\u2022\u2026\u00d7"
OUT = os.path.join(ROOT, "src/glyphs.json")
out = {}
for name, file in FONTS.items():
    f = TTFont(os.path.join(ROOT, "assets/fonts", file))
    gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm
    d = {}
    for c in CHARS:
        g = cmap.get(ord(c))
        if not g:
            continue
        pen = DecomposingRecordingPen(gs)
        gs[g].draw(pen)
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
    os2 = f["OS/2"]
    out[name] = {"cap": round(getattr(os2, "sCapHeight", 0) / upm, 4), "x": round(getattr(os2, "sxHeight", 0) / upm, 4), "g": d}
json.dump(out, open(OUT, "w"), separators=(",", ":"))
print({k: (len(v["g"]), v["cap"], v["x"]) for k, v in out.items()}, os.path.getsize(OUT))
