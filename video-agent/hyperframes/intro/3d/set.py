"""The studio, the nine tiles, the cursor and the question mark in Blender (bpy), moved by motion.py.
python set.py <out folder> <frames, e.g. 0-168 or 9,41,100> [size 0..1] [samples]      writes <frame>.png"""
import math, os, sys, tempfile, time
from pathlib import Path
import bpy
import numpy as np
from scipy import ndimage
from skimage import measure
sys.path.insert(0, str(Path(__file__).resolve().parent))
import glyphs, motion as M

LAVENDER, LIME, INK, CREAM, CORAL = "#B79AF4", "#C5FF5C", "#151319", "#FFF0DC", "#FF6A40"
HZ = 1080
BASE = np.array([int(LAVENDER[i:i + 2], 16) for i in (1, 3, 5)], "f")


def lin(h): return np.array([v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))])


# ---------------------------------------------------------------- materials
def matte(name, colour, rough=.55, grain=0.0, coat=0.0, spec=.5):
    """soft-touch plastic; grain is the fine texture you'd feel with a finger"""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*np.clip(lin(colour) if isinstance(colour, str) else colour, 0, .98), 1); b.inputs["Roughness"].default_value = rough; b.inputs["Specular IOR Level"].default_value = spec
    b.inputs["Coat Weight"].default_value = coat; b.inputs["Coat Roughness"].default_value = .06
    if grain:
        n = t.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 70; n.inputs["Detail"].default_value = 2; u = t.nodes.new("ShaderNodeBump"); u.name = "grain"; u.inputs["Strength"].default_value = grain; u.inputs["Distance"].default_value = .01
        c = t.nodes.new("ShaderNodeTexCoord"); t.links.new(c.outputs["Object"], n.inputs["Vector"]); t.links.new(n.outputs["Fac"], u.inputs["Height"]); t.links.new(u.outputs["Normal"], b.inputs["Normal"])
    return m


def put(name, data, *mats):
    o = bpy.data.objects.new(name, data); bpy.context.scene.collection.objects.link(o)
    for m in mats: o.data.materials.append(m)
    return o


# ---------------------------------------------------------------- shapes
def cutout(name, outlines, depth, bevel, mat, steps=4):
    """a flat shape made solid: outlines in x, z; front face at y = -depth, back at 0; the bevel stays inside the outline"""
    c = bpy.data.curves.new(name, "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = depth / 2 - bevel; c.bevel_depth = bevel; c.bevel_resolution = steps; c.offset = -bevel
    for pts in outlines:
        q = [p for p, r in zip(pts, pts[1:] + pts[:1]) if math.dist(p, r) > 1e-5]; s = c.splines.new("POLY"); s.points.add(len(q) - 1); s.points.foreach_set("co", [v for x, y in q for v in (x, y, 0, 1)]); s.use_cyclic_u = True
    o = bpy.data.objects.new(name, c); bpy.context.scene.collection.objects.link(o); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
    v = np.empty(len(me.vertices) * 3, "f"); me.vertices.foreach_get("co", v); v = v.reshape(-1, 3); me.vertices.foreach_set("co", np.stack([v[:, 0], -v[:, 2] - depth / 2, v[:, 1]], 1).ravel()); me.materials.clear(); me.update(); smooth(me); return put(name, me, mat)


def smooth(me, angle=40):
    me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool)); me.set_sharp_from_angle(angle=math.radians(angle))


def slab(w, h, r, n=10):
    """a rectangle with round corners"""
    out = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)): out += [(cx + r * math.cos(math.radians(a0 + 90 * k / n)), cy + r * math.sin(math.radians(a0 + 90 * k / n))) for k in range(n + 1)]
    return [out]


AXIS = np.array([.39, -.9208])                                   # from the cursor's tip to its tail
def arrow(mat, r=.075, thick=.40, edge=.13, st=.0125):
    """the cursor as one soft solid. Its own z axis runs from tail to tip (so it can squash along it); the back of the rounded tip is the origin"""
    p = np.array(M.ARROW) + 0.0; n = len(p); area = sum(p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1] for i in range(n)); q = []
    for i in range(n):                                              # pull every side in by r, then grow the shape again: round corners
        a, b, c = p[i - 1], p[i], p[(i + 1) % n]; e1, e2 = (b - a) / np.linalg.norm(b - a), (c - b) / np.linalg.norm(c - b); s = 1 if area > 0 else -1; n1, n2 = np.array([-e1[1], e1[0]]) * s, np.array([-e2[1], e2[0]]) * s
        q.append(b + r * (n1 + n2) / (1 + n1 @ n2))
    q = np.array(q); lo, hi = p.min(0) - .1, p.max(0) + .1; X, Z = np.meshgrid(np.arange(lo[0], hi[0], st), np.arange(lo[1], hi[1], st), indexing="ij"); G = np.stack([X, Z], -1); d = np.full(X.shape, 9.0); inside = np.zeros(X.shape, bool)
    for i in range(n):
        a, b = q[i], q[(i + 1) % n]; ab = b - a; t = np.clip(((G - a) @ ab) / (ab @ ab), 0, 1); d = np.minimum(d, np.linalg.norm(G - a - t[..., None] * ab, axis=-1)); inside ^= ((a[1] > Z) != (b[1] > Z)) & (X < (b[0] - a[0]) * (Z - a[1]) / (b[1] - a[1] + 1e-12) + a[0])
    d = np.where(inside, -d, d) - r; ys = np.arange(-thick - .06, .06 + st, st); y = np.abs(ys + thick / 2) - thick / 2; u, w = d[:, None, :] + edge, y[None, :, None] + edge
    f = np.sqrt(np.maximum(u, 0) ** 2 + np.maximum(w, 0) ** 2) + np.minimum(np.maximum(u, w), 0) - edge; V, F, N, _ = measure.marching_cubes(-f, 0.0, spacing=(st, st, st)); V = V + [lo[0], ys[0], lo[1]]
    tip = -AXIS; side = np.array([tip[1], -tip[0]]); P = V[:, [0, 2]]; V = np.stack([P @ side, V[:, 1], P @ tip], 1); V[:, 2] -= V[:, 2].max(); me = bpy.data.meshes.new("cursor"); me.from_pydata(V.tolist(), [], F[:, ::-1].tolist()); me.update(); me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool)); return put("cursor", me, mat)


def shine(ob, toward=(-.30, -.86, .42), wide=.13, high=.40, soft=.09, power=.62, pillow=.24):
    """gloss for the cursor: one soft window, mirrored in it. It slides over the shape as the cursor and the camera move. Only a layer
    in the paint: it lights nothing else and adds no noise. pillow: how round the flat front acts, so the window shows on it too"""
    m = ob.data.materials[0]; t = m.node_tree; b, out = t.nodes["Principled BSDF"], next(n for n in t.nodes if n.type == "OUTPUT_MATERIAL"); v = _co(ob.data).reshape(-1, 3); mid, half = (v.max(0) + v.min(0)) / 2, (v.max(0) - v.min(0)) / 2
    def do(kind, op, *a):
        n = t.nodes.new(kind); n.operation = op
        for i, x in enumerate(a): t.links.new(x, n.inputs[i]) if hasattr(x, "links") else setattr(n.inputs[i], "default_value", x)
        return n.outputs["Value" if "VectorMath" not in kind or op == "DOT_PRODUCT" else "Vector"]
    vec, num = (lambda op, *a: do("ShaderNodeVectorMath", op, *a)), (lambda op, *a: do("ShaderNodeMath", op, *a)); co, geo, path = (t.nodes.new(k) for k in ("ShaderNodeTexCoord", "ShaderNodeNewGeometry", "ShaderNodeLightPath"))
    bent = vec("ADD", co.outputs["Normal"], vec("MULTIPLY", vec("SUBTRACT", co.outputs["Object"], (mid[0], 0, mid[2])), (pillow / half[0], 0, pillow / half[2])))
    w = t.nodes.new("ShaderNodeVectorTransform"); w.vector_type = "NORMAL"; w.convert_from, w.convert_to = "OBJECT", "WORLD"; t.links.new(bent, w.inputs[0]); ray = vec("REFLECT", vec("MULTIPLY", geo.outputs["Incoming"], (-1, -1, -1)), vec("NORMALIZE", w.outputs[0]))
    c = np.array(toward) / np.linalg.norm(toward); u = np.cross(c, (0, 0, 1)); u /= np.linalg.norm(u); front = num("MAXIMUM", vec("DOT_PRODUCT", ray, tuple(c)), .001); light = num("GREATER_THAN", front, .05)
    for axis, size in ((u, wide), (np.cross(u, c), high)):
        n = t.nodes.new("ShaderNodeMapRange"); n.interpolation_type = "SMOOTHSTEP"; t.links.new(num("ABSOLUTE", num("DIVIDE", vec("DOT_PRODUCT", ray, tuple(axis)), front)), n.inputs[0]); n.inputs[1].default_value, n.inputs[2].default_value, n.inputs[3].default_value, n.inputs[4].default_value = size, size + soft, 1, 0; light = num("MULTIPLY", light, n.outputs[0])
    e = t.nodes.new("ShaderNodeEmission"); t.links.new(num("MULTIPLY", num("MULTIPLY", light, power), path.outputs["Is Camera Ray"]), e.inputs[1]); add = t.nodes.new("ShaderNodeAddShader"); t.links.new(b.outputs[0], add.inputs[0]); t.links.new(e.outputs[0], add.inputs[1]); t.links.new(add.outputs[0], out.inputs[0])


# ---------------------------------------------------------------- the set
LIGHT = dict(key=(-.62, -.80, .95), power=3.4, soft=12, sky=.55, rim=.75)
# what the paint has to be, so that this light turns it into the colours above: `python set.py paint` measures it and prints this line
COLOURS = dict(floor=np.array([.3490, .2423, .6634]), lime=np.array([.5216, .9800, .0694]), ink=np.array([.0006, .0006, .0006]), dark=np.array([.0025, .0021, .0029]), cream=np.array([.9515, .8822, .5483]))


def build(size=1.0, samples=64, blur=True):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; r = sc.render; r.engine = "CYCLES"; c = sc.cycles; c.device = "CPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.adaptive_min_samples = 8
    c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 0; c.sample_clamp_indirect = 4; c.use_light_tree = False; c.caustics_reflective = c.caustics_refractive = False; c.seed = 3
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, round(100 * size); r.fps = M.FPS; r.use_motion_blur = blur; r.motion_blur_shutter = .5; r.motion_blur_position = "CENTER"; r.use_persistent_data = True; r.image_settings.file_format = "PNG"; r.image_settings.color_depth = "16"; r.dither_intensity = 0; r.threads_mode, r.threads = ("FIXED", int(os.environ["THREADS"])) if "THREADS" in os.environ else ("AUTO", 1); sc.view_settings.view_transform = "Standard"
    # light that comes from far away falls evenly on the whole floor: floor and background are one colour, everywhere
    w = bpy.data.worlds.new("studio"); sc.world = w; w.use_nodes = True; t = w.node_tree; t.nodes.clear(); N, L = t.nodes.new, t.links.new; out = N("ShaderNodeOutputWorld"); mix = N("ShaderNodeMixShader"); path = N("ShaderNodeLightPath"); see, lit = N("ShaderNodeBackground"), N("ShaderNodeBackground")
    see.inputs[0].default_value = (*lin(LAVENDER), 1); co = N("ShaderNodeTexCoord"); sep = N("ShaderNodeSeparateXYZ"); ramp = N("ShaderNodeValToRGB"); mp = N("ShaderNodeMapRange"); mp.inputs[1].default_value = -1
    e = ramp.color_ramp.elements; e[0].position, e[0].color = .45, (*(lin(LAVENDER) * .75), 1); e[1].position, e[1].color = 1.0, (1, 1, 1, 1); k = e.new(.62); k.color = (.80, .76, .92, 1)
    L(co.outputs["Generated"], sep.inputs[0]); L(sep.outputs["Z"], mp.inputs[0]); L(mp.outputs[0], ramp.inputs[0]); L(ramp.outputs[0], lit.inputs[0]); lit.inputs[1].default_value = LIGHT["sky"]; L(path.outputs["Is Camera Ray"], mix.inputs[0]); L(lit.outputs[0], mix.inputs[1]); L(see.outputs[0], mix.inputs[2]); L(mix.outputs[0], out.inputs[0])
    from mathutils import Vector
    def sun(name, frm, power, soft, colour="#FFFFFF"): l = bpy.data.lights.new(name, "SUN"); l.energy = power; l.angle = math.radians(soft); l.color = lin(colour); o = put(name, l); o.rotation_euler = (-Vector(frm)).to_track_quat("-Z", "Y").to_euler(); return o
    sun("key", LIGHT["key"], LIGHT["power"], LIGHT["soft"]); sun("rim", (.75, .62, .55), LIGHT["rim"], 24, "#FFF3E6")
    fl = bpy.data.materials.new("floor"); fl.use_nodes = True; ft = fl.node_tree; ft.nodes.clear(); df = ft.nodes.new("ShaderNodeBsdfDiffuse"); df.inputs[0].default_value = (*np.clip(COLOURS["floor"], 0, .98), 1); fo = ft.nodes.new("ShaderNodeOutputMaterial"); ft.links.new(df.outputs[0], fo.inputs[0])
    me = bpy.data.meshes.new("floor"); me.from_pydata([(-900, -900, 0), (900, -900, 0), (900, 900, 0), (-900, 900, 0)], [], [(0, 1, 2, 3)]); put("floor", me, fl)
    lime, ink = matte("lime tile", COLOURS["lime"], .55, .10, spec=.3), matte("dark tile", COLOURS["ink"], .46, .10, spec=.15); dark, cream = matte("dark letter", COLOURS["dark"], .6, spec=.08), matte("cream letter", COLOURS["cream"], .55, spec=.3); coral = matte("coral", CORAL, .22, coat=.8); ask = matte("ask", LIME, .4)
    obs = {}; body = None
    for i, ch in enumerate(M.WORD):
        o = cutout("tile " + str(i), slab(M.W, M.H, M.R), M.D, .028, lime if i < 2 else ink) if body is None or i == 2 else put("tile " + str(i), body.data)
        if i in (0, 2): body = o; o.data.vertices.foreach_set("co", (lambda v: (v.reshape(-1, 3) + [0, M.D / 2, 0]).ravel())(_co(o.data)))
        g = cutout("letter " + ch + str(i), glyphs.letter(ch), .030, .008, dark if i < 2 else cream, 2); g.parent = o; g.location = (0, -M.D / 2 + .004, 0); obs["tile", i] = o
    obs["cursor"] = arrow(coral); obs["cursor"].rotation_mode = "YXZ"; shine(obs["cursor"]); q = obs["ask"] = cutout("ask", glyphs.letter("?"), .22, .035, ask, 5); q.rotation_mode = "YXZ"
    cam = bpy.data.cameras.new("cam"); cam.sensor_fit = "HORIZONTAL"; cam.sensor_width = 36; cam.clip_end = 3000; cam.clip_start = .05; cam.dof.use_dof = True; o = obs["cam"] = put("cam", cam); sc.camera = o; o.rotation_mode = "QUATERNION"; return obs


def _co(me): v = np.empty(len(me.vertices) * 3, "f"); me.vertices.foreach_get("co", v); return v


# ---------------------------------------------------------------- movement
SHARP = M.Track([(0, 0), (.6, 0), (.95, 1.4), (1.5, 5.2), (2.0, 10.0), (2.35, 13.6), (3.5, 13.8), (3.85, 10.2), (4.14, 7.2), (4.42, 4.2), (4.7, 3.0), (5.1, M.MID), (7, M.MID)], .06)   # the lens follows this place in the row: the tile that moves
SOFT = M.Track([(0, 15), (.5, 13), (1.0, 10), (1.5, 11), (2.0, 12), (2.6, 12), (3.0, 11), (3.4, 10), (3.8, 8), (4.2, 5), (4.9, 1.5), (5.3, 0), (7, 0)], .06)   # blur in pixels, 3 units behind the sharp place


def pose(obs, t, key=None):
    """put everything where it belongs at time t; key = write it down for this frame"""
    from mathutils import Matrix, Vector
    w = lambda o, *props: [o.keyframe_insert(p, frame=key) for p in props] if key is not None else None
    for i, (x, z, a) in enumerate(M.tiles(t)): o = obs["tile", i]; o.location = (x, 0, z); o.rotation_euler = (0, a, 0); w(o, "location", "rotation_euler")
    o = obs["cursor"]; c = M.cursor(t); o.hide_render = c is None or c[4] < .02; w(o, "hide_render")
    if c: (x, y, z), turn, tip, sq, s = c; o.location = (x, y, z); o.rotation_euler = (-math.atan(tip), -math.asin(AXIS[0]) - turn, 0); g = s / math.sqrt(sq); o.scale = (g, g, s * sq); w(o, "location", "rotation_euler", "scale")
    o = obs["ask"]; q = M.question(t); o.hide_render = q is None or q[1] < .02; w(o, "hide_render")
    if q: o.location = (q[0][0], q[0][1] + .11 * q[1], q[0][2]); o.rotation_euler = (0, q[2], 0); o.scale = (q[1],) * 3; w(o, "location", "rotation_euler", "scale")
    o = obs["cam"]; eye, at, wide, up = M.camera(t); f = Vector(at - eye); far = f.length; f.normalize(); rt = f.cross(Vector((0, 0, 1))).normalized(); u = rt.cross(f); qn = Matrix((rt, u, -f)).transposed().to_quaternion(); prev = o.rotation_quaternion.copy()
    if qn.dot(prev) < 0: qn.negate()
    o.location = eye; o.rotation_quaternion = qn; d = o.data; d.lens = 36 * far / wide; d.shift_y = -up / HZ; near = max(.4, float((np.array([SHARP(t), -M.D / 2, 1.0]) - eye) @ np.array(f))); d.dof.focus_distance = near
    F = HZ * far / wide; soft = SOFT(t); a = soft / (F * (1 / near - 1 / (near + 3))); d.dof.aperture_fstop = d.lens / 1000 / a if a > 1e-7 else 1e6
    w(o, "location", "rotation_quaternion"); w(d, "lens", "shift_y", "dof.focus_distance", "dof.aperture_fstop")


def animate(obs, a, b):
    for n in range(a, b + 1): pose(obs, max(0.0, n / M.FPS), n + 1)
    for o in list(obs.values()) + [obs["cam"].data]:
        an = o.animation_data
        if an and an.action:
            for fc in (an.action.fcurves if hasattr(an.action, "fcurves") else [fc for l in an.action.layers for s in l.strips for b_ in s.channelbags for fc in b_.fcurves]):
                for k in fc.keyframe_points: k.interpolation = "CONSTANT" if fc.data_path == "hide_render" else "LINEAR"


def paint(size=.3, rounds=4):
    """find the paint: photograph the closed row from the front, compare with the colours we want, correct, repeat"""
    want = dict(floor=LAVENDER, lime=LIME, ink=INK, dark=INK, cream=CREAM); out = str(Path(tempfile.gettempdir()) / "paint.png"); t = M.T_SNAP + .12; x0 = M.MID - 4 * (M.W + M.SEAM)
    spots = dict(floor=(M.MID, -2.6), lime=(x0, .24), ink=(x0 + 4 * (M.W + M.SEAM), .24), dark=(x0 - .24, 1.1), cream=(x0 + 5 * (M.W + M.SEAM), 1.0))
    for k in range(rounds):
        obs = build(size, 48, False); pose(obs, t); sc = bpy.context.scene; o = obs["cam"]; o.data.dof.use_dof = False; eye, at, wide, up = M.camera(t)
        if k == 0: print("light", LIGHT)
        sc.render.filepath = out; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(out); im.colorspace_settings.name = "Non-Color"; W_, H_ = im.size; a = np.array(im.pixels[:]).reshape(H_, W_, 4)[::-1, :, :3]; F = W_ / wide; got = {}
        for n, (x, z) in spots.items(): px, py = W_ / 2 + (x - at[0]) * F, H_ / 2 - up * size - (z - at[2]) * F; q = a[int(py) - 1:int(py) + 2, int(px) - 1:int(px) + 2].reshape(-1, 3).mean(0); got[n] = np.where(q <= .04045, q / 12.92, ((q + .055) / 1.055) ** 2.4)
        print(k, {n: "#" + "".join(f"{round(255 * (v * 12.92 if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055)):02x}" for v in np.clip(g, 0, 1)) for n, g in got.items()}, flush=True)
        for n, g in got.items(): COLOURS[n] = np.clip(COLOURS[n] * lin(want[n]) / np.maximum(g, 1e-4), 0, .98) if n in ("floor", "lime", "cream") else np.clip(COLOURS[n] + (lin(want[n]) - g) * .9, .0006, 1)
    print("COLOURS = dict(" + ", ".join(f"{n}=np.array([{', '.join(f'{v:.4f}' for v in c)}])" for n, c in COLOURS.items()) + ")")


# ---------------------------------------------------------------- only what is needed
def snap(path, percent):
    r = bpy.context.scene.render; r.resolution_percentage = percent; r.filepath = str(path); bpy.ops.render.render(write_still=True); im = bpy.data.images.load(str(path)); im.colorspace_settings.name = "Non-Color"; w, h = im.size
    a = np.empty(w * h * 4, "f"); im.pixels.foreach_get(a); bpy.data.images.remove(im); Path(path).unlink(); return a.reshape(h, w, 4)[::-1, :, :3] * 255


def window(tmp, small=12):
    """the part of the picture where something is or throws a shadow, in pixels of 1080 x 1920: a tiny picture shows where it isn't plain lavender"""
    sc = bpy.context.scene; sc.render.use_border = sc.cycles.use_denoising = False; a = snap(tmp, small); sc.cycles.use_denoising = True; off = lambda n: np.abs(ndimage.uniform_filter(a - BASE, (n, n, 1))).max(-1); on = (off(3) > 14) | (off(11) > 2.8); ys, xs = np.where(on.any(1))[0], np.where(on.any(0))[0]
    if not len(ys): return 0, 0, 8, 8
    k = 1080 / a.shape[1]; e = lambda v, top: int(min(top, max(0, 2 * round(v / 2)))); return e(xs[0] * k - 40, 1080), e(ys[0] * k - 40, 1920), e((xs[-1] + 1) * k + 40, 1080), e((ys[-1] + 1) * k + 40, 1920)


def shoot(path, t, size):
    """draw the window, lay it on plain lavender (its edge fades over 50 px), keep 8 bits with a little noise so that soft shadows don't band"""
    r = bpy.context.scene.render; tmp = path.with_suffix(".part.png"); x0, y0, x1, y1 = window(tmp); r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / 1080, x1 / 1080, 1 - y1 / 1920, 1 - y0 / 1920
    a = snap(tmp, round(100 * size)); h, w = a.shape[:2]
    W_, H_ = round(1080 * size), round(1920 * size); X, Y = round(x0 * size), round(y0 * size); base = BASE; f = 50 * size; e = lambda n, a_, b_: np.minimum(np.clip((np.arange(n) + .5) / f, 0, 1) if a_ else 1, np.clip((n - np.arange(n) - .5) / f, 0, 1) if b_ else 1) * np.ones(n)
    k = (e(h, y0 > 0, y1 < 1920)[:, None] * e(w, x0 > 0, x1 < 1080))[..., None]; k = k * k * (3 - 2 * k); out = np.empty((H_, W_, 3), "f"); out[:] = base; part = base + (a - base) * k; noise = np.random.default_rng(round(t * 1000)).random(part.shape, "f") - .5
    out[Y:Y + h, X:X + w] = (part + noise * (np.abs(part - base).max(-1, keepdims=True) > .3))[:H_ - Y, :W_ - X]; import imageio.v3 as iio; iio.imwrite(tmp, np.clip(np.rint(out), 0, 255).astype("uint8")); tmp.rename(path); return (x1 - x0) * (y1 - y0) / 1080 / 1920


def frames(text): return [int(v) for v in text.split(",")] if "-" not in text else list(range(int(text.split("-")[0]), int(text.split("-")[1]) + 1))


if __name__ == "__main__":
    if sys.argv[1] == "paint": paint(); sys.exit()
    out = Path(sys.argv[1]).resolve(); out.mkdir(parents=True, exist_ok=True); ns = frames(sys.argv[2]); size = float(sys.argv[3]) if len(sys.argv) > 3 else 1; smp = int(sys.argv[4]) if len(sys.argv) > 4 else 64
    t0 = time.time(); obs = build(size, smp); animate(obs, min(ns) - 1, max(ns) + 1); sc = bpy.context.scene; print("set", round(time.time() - t0, 1), "s", flush=True)
    for n in ns:
        p = out / f"{n:04d}.png"
        if p.exists(): continue
        t0 = time.time(); sc.frame_set(n + 1); far = np.clip((M.CAM["wide"](n / M.FPS) - 4.6) / 1.6, 0, 1)
        for m in bpy.data.materials:                               # the grain is only for close-ups: from far away it would shimmer
            if "grain" in m.node_tree.nodes: g = m.node_tree.nodes["grain"]; g.inputs["Strength"].default_value = .10 * (1 - far); g.mute = bool(far == 1)
        part = shoot(p, n / M.FPS, size); print(n, round(time.time() - t0, 1), "s", f"{100 * part:.0f}% of the picture", flush=True)
