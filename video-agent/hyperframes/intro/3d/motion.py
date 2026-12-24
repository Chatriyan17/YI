"""The intro's movement: every tile, the cursor, the question mark and the camera, as functions of time (seconds).

One place for all timings. The falling is a small physics model: tiles roll on their rounded bottom corner, lean on each other
without ever passing through one another, lose speed at every hit and gain it on the way down.
World: x to the right along the row, y into the picture, z up. A tile is 1 wide, 2 high. Angles are radians, clockwise is positive.
"""
import math
from functools import lru_cache
import numpy as np

FPS, DUR = 30, 7.0
WORD = "UXPLAINED"
N = len(WORD)
W, H, D, R = 1.0, 2.0, 0.5, 0.09      # a tile: width, height, depth, and the radius of its corners seen from the front
GAP, SEAM = 0.7, 0.024                # between the tiles: standing apart, and locked together
P = W + GAP
MID = P * (N - 1) / 2                 # the middle of the row

# ---------------------------------------------------------------- when things happen
T_CLICK = 0.50                        # the cursor's tip is down on the U
T_FALL = 0.60                         # the U starts to go
T_FREEZE = 2.50                       # D stands still at 45 degrees
T_ASK = 2.74                          # the question mark pops up
T_TAP = 3.40                          # the cursor taps the D, and everything runs backwards
T_SLIDE = 5.20                        # the tiles pull together
T_SNAP = 5.44                         # the last two lock
FREEZE_AT = math.radians(45)


# ---------------------------------------------------------------- one tile
def pose(x, a):
    """centre (x, z) of a tile that stands at x and has rolled over its corner by the angle a"""
    s = 1 if a >= 0 else -1; b = abs(a); u, v = W / 2 - R, H / 2 - R
    cx = x + s * (W / 2 - R + R * b)              # the middle of the round corner it rolls on
    return cx + s * (-u * math.cos(b) + v * math.sin(b)), R + u * math.sin(b) + v * math.cos(b)


def inner(x, a):
    """the tile without its rounding: four points (the tile is this, grown by R)"""
    cx, cz = pose(x, a); u, v = W / 2 - R, H / 2 - R; c, s = math.cos(a), math.sin(a)
    return [(cx + p * c + q * s, cz - p * s + q * c) for p, q in ((-u, -v), (u, -v), (u, v), (-u, v))]


def _seg(p, a, b):
    vx, vy = b[0] - a[0], b[1] - a[1]; t = max(0, min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / (vx * vx + vy * vy)))
    return math.hypot(p[0] - a[0] - t * vx, p[1] - a[1] - t * vy)


def apart(q1, q2):
    """distance between two convex quads; negative when they overlap"""
    best = -1e9
    for A, B in ((q1, q2), (q2, q1)):
        for i in range(4):
            (x0, y0), (x1, y1) = A[i], A[(i + 1) % 4]; nx, ny = y1 - y0, x0 - x1; k = math.hypot(nx, ny)
            best = max(best, min(((x - x0) * nx + (y - y0) * ny) / k for x, y in B))
    if best < 0: return best
    return min(min(_seg(p, B[i], B[(i + 1) % 4]) for p in A for i in range(4)) for A, B in ((q1, q2), (q2, q1)))


def gap(a, b, dx=P):
    """air between a tile at angle a and its right neighbour at angle b"""
    return apart(inner(0, a), inner(dx, b)) - 2 * R


@lru_cache(None)
def _lean_table():
    grid = np.radians(np.linspace(-12, 90, 409)); out = []
    for b in grid:
        lo, hi = -0.2, math.pi / 2
        if gap(hi, b) > 0: out.append(hi); continue
        for _ in range(40):
            m = (lo + hi) / 2
            if gap(m, b) > 0: lo = m
            else: hi = m
        out.append(lo)
    return grid, np.array(out)


def lean(b):
    """how far a tile can lean before it touches its right neighbour, which is at angle b"""
    g, o = _lean_table(); return float(np.interp(b, g, o))


# ---------------------------------------------------------------- falling
@lru_cache(None)
def fall():
    """(times 0..1, angles of all tiles, times of the hits): from the push on U until D is at 45 degrees"""
    Wd = 0.52                                      # for the forces only: as heavy at the bottom as a thinner, taller tile
    u, v = Wd / 2, H / 2; I = (Wd * Wd + H * H) / 12 + u * u + v * v
    height = lambda a: u * math.sin(a) + v * math.cos(a)

    def train(lead, f):
        a = [0.0] * N; a[lead] = f
        for i in range(lead - 1, -1, -1): a[i] = lean(a[i + 1])
        return a

    def mass(lead, f, e=1e-3):
        p, q = train(lead, f), train(lead, f + e); return I * sum(((q[i] - p[i]) / e) ** 2 for i in range(lead + 1))
    pot = lambda a: sum(height(x) for x in a) - 0
    g, dt = 1.0, 0.002; lead, f = 0, 0.0; w = 0.50; t = 0.0; T, A, hits = [0.0], [train(0, 0.0)], []
    tab = {}
    def cached(lead, f):
        k = round(f / 0.004); 
        for j in (k, k + 1):
            if (lead, j) not in tab: tab[lead, j] = (mass(lead, j * 0.004), pot(train(lead, j * 0.004)))
        s = f / 0.004 - k; (m0, v0), (m1, v1) = tab[lead, k], tab[lead, k + 1]; return m0 + (m1 - m0) * s, v0 + (v1 - v0) * s
    E = None
    while True:
        m, v_ = cached(lead, f)
        if E is None: E = 0.5 * m * w * w + g * v_
        w = math.sqrt(max(0.02, 2 * (E - g * v_) / m)); f += w * dt; t += dt
        if lead < N - 1 and f >= lean(0.0):         # it touches the next one: together they go on, a little slower
            f = lean(0.0); m, _ = cached(lead, f); k = (lean(1e-3) - lean(0.0)) / 1e-3
            w2 = m * w * k / (I + m * k * k); hits.append(t); lead += 1; f = 0.0; w = w2; E = None
        T.append(t); A.append(train(lead, f))
        if lead == N - 1 and f >= FREEZE_AT: break
    return np.array(T) / t, np.array(A), np.array(hits) / t


def ramp(t):
    """film time to falling time (0..1): it gathers speed, and stops dead at the freeze"""
    span = T_FREEZE - T_FALL; u = (t - T_FALL) / span
    if u <= 0: return 0.0
    stop = 0.045                                    # the last moments, where time brakes
    warp = lambda s: s ** 1.12                      # a little slower at first, a little faster at the end
    if u < 1 - stop: return warp(u) if u < 1 else 1.0
    a = warp(1 - stop); slope = 1.12 * (1 - stop) ** 0.12; s = min(1, (u - 1 + stop) / (2 * (1 - a) / slope))
    return min(1.0, a + (1 - a) * (1 - (1 - s) ** 2))


def fallen(t):
    T, A, _ = fall(); s = ramp(t); return np.array([np.interp(s, T, A[:, i]) for i in range(N)])


# ---------------------------------------------------------------- back up
STARTS = T_TAP + np.array([0.0, 0.17, 0.335, 0.49, 0.64, 0.785, 0.92, 1.05, 1.175])[::-1]   # U ... D: D goes first
STIFF, DAMP = 13.4, 0.62                            # each tile is a spring that wants to stand up


@lru_cache(None)
def risen_table():
    dt = 1 / 2400; ts = np.arange(T_TAP, T_SLIDE + 0.3, dt); a = fallen(T_FREEZE + 1).copy(); w = np.zeros(N); out = np.empty((len(ts), N))
    for k, t in enumerate(ts):
        for i in range(N - 1, -1, -1):
            if t >= STARTS[i]: w[i] += (-STIFF ** 2 * a[i] - 2 * DAMP * STIFF * w[i]) * dt
            new = a[i] + w[i] * dt
            if i < N - 1:
                most = lean(a[i + 1])
                if new > most: w[i] = min(w[i], (most - a[i]) / dt); new = most
            a[i] = new
        out[k] = a
    return ts, out


def angles(t):
    if t < T_TAP: 
        a = fallen(t)
        if t < T_FALL + 0.02:                       # the press: U gives a little, away from the cursor
            k = np.clip((t - T_CLICK) / (T_FALL - T_CLICK), 0, 1); a[0] = -math.radians(1.6) * math.sin(math.pi * k) * (1 - k * 0.3)
        return a
    ts, out = risen_table(); a = np.array([np.interp(t, ts, out[:, i]) for i in range(N)])
    calm = np.clip((t - (T_SLIDE - 0.10)) / 0.10, 0, 1); return a * (1 - calm)


def places(t):
    """where each tile stands"""
    x = np.arange(N) * P; k = np.arange(N) - (N - 1) / 2; far = np.abs(k) * (GAP - SEAM); u = max(0.0, t - T_SLIDE)
    pull = 2 * far.max() / (T_SNAP - T_SLIDE) ** 2; return x - np.sign(k) * np.minimum(far, pull * u * u / 2)


def tiles(t):
    """[(centre x, centre z, angle)] for U ... D"""
    a, x = angles(t), places(t); return [(*pose(x[i], a[i]), a[i]) for i in range(N)]


def hits():
    """film times of the eight hits"""
    _, _, h = fall(); ts = np.linspace(T_FALL, T_FREEZE, 8001); r = np.array([ramp(t) for t in ts]); return [float(np.interp(x, r, ts)) for x in h]


def closest():
    """the smallest air between neighbours over the whole film (0 = touching; below 0 they'd pass through each other)"""
    low = (9, 0, 0)
    for t in np.arange(0, T_SNAP + 0.1, 1 / 240):
        a, x = angles(t), places(t)
        for i in range(N - 1): low = min(low, (apart(inner(x[i], a[i]), inner(x[i + 1], a[i + 1])) - 2 * R, round(float(t), 3), WORD[i] + WORD[i + 1]))
    return low


# ---------------------------------------------------------------- small helpers
def ease(x, k=3.0): x = min(1.0, max(0.0, x)); return x ** k / (x ** k + (1 - x) ** k)      # slow, fast, slow
def back(x, s=1.70158): x = min(1.0, max(0.0, x)) - 1; return 1 + (s + 1) * x ** 3 + s * x * x   # arrives a little too far, then settles
def boing(u, f=2.6, d=5.0): return 0.0 if u <= 0 else 1 - math.exp(-d * u * f) * math.cos(2 * math.pi * f * u)  # pops up and wobbles


class Track:
    """a value that glides through its keys: smooth, and never past a key"""
    def __init__(self, keys, soft=0.05):
        t, v = np.array([k[0] for k in keys], float), np.array([k[1] for k in keys], float); h, d = np.diff(t), np.diff(v) / np.diff(t); m = np.zeros(len(t))
        for i in range(1, len(t) - 1):
            if d[i - 1] * d[i] > 0: a, b = 2 * h[i] + h[i - 1], h[i] + 2 * h[i - 1]; m[i] = (a + b) / (a / d[i - 1] + b / d[i])
        m[0] = d[0] * 0.5; g = np.arange(-0.6, DUR + 0.6, 1 / 480); i = np.clip(np.searchsorted(t, g, side="right") - 1, 0, len(t) - 2); s = np.clip((g - t[i]) / h[i], 0, 1)
        y = (1 + 2 * s) * (1 - s) ** 2 * v[i] + s * (1 - s) ** 2 * h[i] * m[i] + s * s * (3 - 2 * s) * v[i + 1] + s * s * (s - 1) * h[i] * m[i + 1]
        if soft: n = int(soft * 480 * 3); k = np.exp(-0.5 * (np.arange(-n, n + 1) / (soft * 480)) ** 2); y = np.convolve(np.pad(y, n, mode="edge"), k / k.sum(), "valid")
        self.g, self.y = g, y
    def __call__(self, t): return float(np.interp(t, self.g, self.y))


# ---------------------------------------------------------------- the camera
# az: which side it looks from (0 = straight on, minus = from the left); el: how high; far: distance; wide: how much of the world fits across
CAM = {
    "x":    Track([(0, 0), (0.5, 0.04), (0.66, 0.15), (1, 3.57), (1.4, 4.56), (1.85, 8.96), (2.15, 11.56), (2.5, 12.58), (3.176, 14.12), (3.46, 14.12), (3.8, 11), (4.34, 8.74), (4.75, 5.3), (5.15, MID), (7, MID)], 0.06),
    "z":    Track([(0, 1.12), (0.55, 1.2), (0.95, 1.05), (2.4, 1.05), (3.1, 1.42), (3.46, 1.42), (4.3, 1), (7, 1)], 0.06),
    "az":   Track([(0, -30.54), (0.55, -32.48), (1.01, -59), (2, -49), (2.5, -34.5), (3.32, 0), (3.46, 1), (3.8, 5.22), (4.34, -45), (4.75, -40), (5.3, 0), (7, 0)], 0.06),
    "el":   Track([(0, 9), (0.55, 3), (1, -3), (2.5, -2), (3.3, 3), (3.46, 3), (4.3, 10.96), (4.75, 10.96), (5.42, 0), (7, 0)], 0.048),
    "far":  Track([(0, 3.4), (0.55, 3.8), (1.05, 9.54), (2.5, 9.54), (3.2, 8), (3.46, 8), (4.3, 11.34), (4.8, 26), (5.42, 60), (7, 60)], 0.06),
    "wide": Track([(0, 0.58), (0.24, 0.82), (0.5, 1.18), (0.66, 1.51), (1, 6.31), (1.65, 5.64), (2.1, 5.88), (2.6, 5.2), (3.2, 4.4), (3.42, 4.4), (3.6, 5.47), (3.8, 8.71), (4.34, 10.75), (4.75, 13.69), (5.15, 15.9), (5.46, 14.26), (7, 14.26)], 0.048),
    "up":   Track([(0, 60), (0.5, 361), (0.8, 172), (1.15, 100), (1.5, 64), (2.327, -144), (3.069, 239), (3.35, 300), (3.6, 330), (3.8, 106), (4.34, 48), (4.75, 21.04), (5.3, 160), (7, 160)], 0.06),
}


def camera(t):
    """eye, target, width of the world across the picture at the target, and how many pixels the middle sits above the centre"""
    az, el, r = math.radians(CAM["az"](t)), math.radians(CAM["el"](t)), CAM["far"](t); at = np.array([CAM["x"](t), -D / 2, CAM["z"](t)])
    eye = at + r * np.array([math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)]); return eye, at, CAM["wide"](t), CAM["up"](t)


# ---------------------------------------------------------------- the cursor and the question mark
ARROW = [(0, 0), (0, -1.42), (0.33, -1.12), (0.55, -1.62), (0.83, -1.5), (0.61, -1.01), (1.04, -1.01)]   # the series' own pointer; the tip is 0,0


def on_tile(i, t, u, v):
    """a point on the front of tile i, u and v from its centre (upright), at time t: x, z"""
    cx, cz, a = tiles(t)[i]; c, s = math.cos(a), math.sin(a); return cx + u * c + v * s, cz - u * s + v * c


def cursor(t):
    """tip (x, y, z), turn in the picture, tip-over, squash along its length, size; None when it isn't there"""
    face = -D / 2 - 0.02
    if t < 1.3:                                                      # it flies in, goes too far, comes back, clicks and gives the U a push
        size = 0.50; u, v = 0.10, 0.66
        if t < 0.05: return None
        x = back((t - 0.05) / 0.33, 2.2); start = np.array([1.35, -1.9, -0.05]); hover = np.array([u, face - 0.24, H / 2 + v + 0.02]); tip = start + (hover - start) * x
        press = ease((t - 0.43) / (T_CLICK - 0.43), 2.2); hold = np.array([on_tile(0, t, u, v)[0], face, on_tile(0, t, u, v)[1]]); tip = tip + (hold - tip) * press
        off = max(0.0, t - (T_FALL + 0.13)); go = ease(off / 0.5, 2)
        if off > 0: x0, z0 = on_tile(0, T_FALL + 0.13, u, v); tip = np.array([x0 + 0.30 * back(off / 0.3), face - 1.3 * go, z0 + 0.55 * go + 0.25 * back(off / 0.3)])
        down = math.exp(-((t - T_CLICK - 0.015) / 0.035) ** 2); sq = 1 - 0.20 * down + 0.10 * math.exp(-((t - 0.60) / 0.04) ** 2) + 0.08 * math.exp(-((t - 0.20) / 0.07) ** 2)
        turn = 0.30 * (1 - x) - 0.10 * down; return tip, turn, 0.32 - 0.18 * press + 0.2 * go, sq, size
    if 2.86 < t < 4.0:                                               # it comes back and taps the D from below, where it points
        size = 0.50; a = FREEZE_AT; x = back((t - 2.86) / 0.34, 1.9)
        under = lambda tt, s: (lambda q: np.array([q[0], -0.12, q[1]]))(on_tile(N - 1, tt, W / 2, -H / 2 + s))
        rest = under(T_FREEZE + 0.1, 1.66); aim = np.array([-math.cos(a), 0, math.sin(a)]); start = rest + np.array([2.6, -1.0, -0.35])
        tip = start + (rest - aim * 0.34 - start) * x; wind = math.sin(math.pi * ease((t - 3.22) / 0.13, 1.5)); tip = tip - aim * 0.16 * wind
        go = ease((t - 3.31) / (T_TAP - 3.31), 2.0); tip = tip + (rest - tip) * go
        off = max(0.0, t - T_TAP - 0.02)
        if t > T_TAP: tip = rest + aim * 0.16 * math.sin(min(1.0, (t - T_TAP) / 0.12) * math.pi) - aim * 1.0 * ease(off / 0.5, 2) + np.array([1.5, -2.5, -0.1]) * ease((off - 0.12) / 0.45, 2)
        down = math.exp(-((t - T_TAP - 0.01) / 0.035) ** 2); sq = 1 - 0.22 * down + 0.12 * math.exp(-((t - T_TAP - 0.10) / 0.045) ** 2) + 0.06 * wind
        return tip, 0.38, 0.16, sq, size * (1 - ease((off - 0.25) / 0.3, 2))
    return None


def question(t):
    """centre (x, y, z), size, turn"""
    if t < T_ASK or t > T_TAP + 0.16: return None
    s = boing(t - T_ASK); away = ease((t - T_TAP) / 0.14, 2); u = t - T_ASK
    return np.array([14.82, -0.1, 2.98 + 0.03 * math.sin(u * 5) + 0.35 * away]), max(0.0, s * (1 - away)), math.radians(9) * math.cos(u * 9) * math.exp(-u * 3) + math.radians(6)


if __name__ == "__main__":
    h = hits(); print("hits", [round(x, 3) for x in h], "steps", [round(b - a, 3) for a, b in zip([T_FALL] + h, h)])
    print("at the freeze", [round(math.degrees(a), 1) for a in angles(T_FREEZE + 0.1)])
    for t in (3.45, 3.55, 3.7, 3.9, 4.1, 4.3, 4.5, 4.7, 4.9, 5.1): print(t, [round(math.degrees(a), 1) for a in angles(t)])
    print("closest", closest())
