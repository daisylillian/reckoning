#!/usr/bin/env python3
"""Turn Daisy's pictures (tools/art-src) into flat vector screen-prints for the site: src/art/40-screenprints.js.

Each picture is reduced to a few flat colours, every colour is traced to smooth curves (potrace), and every colour
snaps to one of the print inks (xk ink, xb blue, xr red, xg gold, xo rose, xp paper, xd dusk), so the prints are inked
by the lighting like everything else. Layers stack largest first, each filled solid under the next, so there are no
gaps. Nothing raster reaches the page.

    pip install opencv-python-headless potracer pillow numpy
    python3 tools/trace-art.py            # then npm run build
"""
import colorsys, json, os, sys
import cv2, numpy as np, potrace
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "art-src")
OUT = os.path.join(ROOT, "src", "art", "40-screenprints.js")

INKS = {"xk": (42, 18, 25), "xb": (52, 80, 111), "xr": (176, 38, 58), "xg": (232, 172, 69),
        "xo": (230, 177, 166), "xp": (243, 230, 207), "xd": (110, 61, 82)}

# key: (file, colours, size, crop box as fractions or None, mode)  mode "print" keeps every colour; "icon" keeps ink only
JOBS = {
  # the five ideas, Eva's story, Trace
  "idea.R": ("i-thread-hands", 6, 420, None, "print"), "idea.C": ("i-ladder", 5, 420, None, "print"),
  "idea.W": ("i-ring-cage", 4, 420, None, "print"), "idea.Y": ("i-mirror-crack", 5, 420, None, "print"),
  "idea.H": ("i-gilt-mirror", 4, 420, None, "print"), "chain": ("i-torn-photo", 5, 420, None, "print"),
  "trace": ("i-path-loop", 3, 420, None, "print"), "steps": ("l-school-door", 4, 400, None, "print"),
  # each person in their scene, lower down their page
  "collage.birling": ("i-titanic-coupe", 4, 420, None, "print"), "collage.sybil": ("i-coin-lift", 5, 420, None, "print"),
  "collage.sheila": ("i-sheila-mirror", 5, 420, None, "print"), "collage.gerald": ("i-gate", 4, 420, None, "print"),
  "collage.eric": ("i-wall-roots", 5, 420, None, "print"), "collage.inspector": ("i-lamp-door", 5, 420, None, "print"),
  "collage.eva": ("i-chair-shadow", 3, 420, None, "print"), "collage.edna": ("i-house-workers", 5, 420, None, "print"),
  # the acts and the eras
  "cover.1": ("t-door-shadow", 0, 520, None, ("engrave", None, (0, 120))), "cover.2": ("i-stage-chair", 5, 420, None, "print"),
  "cover.3": ("i-mirror-crack", 5, 420, None, "print"), "cover.end": ("t-phone", 0, 480, None, ("engrave", "xp", (230, 100))),
  "era.1912": ("t-factory-street", 0, 560, (0, .55, .66, 1), ("engrave", "xd", (215, 110))), "era.1945": ("l-family-sunrise", 5, 400, None, "print"),
  "era.priestley": ("t-desk-lamp", 0, 560, None, ("engrave", "xp", (225, 100))), "era.form": ("t-auditorium", 0, 600, None, ("engrave", "xg", (215, 100))),
  "era.after": ("t-theatre", 0, 560, None, ("engrave", "xb", (225, 105))),
  # the context tiles
  "ctx.c-titanic": ("i-titanic-coupe", 4, 300, None, "print"),
  "ctx.c-class": ("i-ladder", 5, 300, None, "print"),
  "ctx.c-labour": ("t-factory-street", 0, 400, (0, .55, .66, 1), ("engrave", "xd", (215, 110))),
  "ctx.c-vote": ("l-ballot", 4, 300, None, "print"),
  "ctx.c-welfare": ("l-red-cross", 4, 300, None, "print"),
  "ctx.c-charity": ("i-coin-lift", 5, 300, None, "print"),
  "ctx.c-respect": ("t-lady-1912", 0, 420, None, ("engrave", "xo", (215, 105))),
  "ctx.c-unmarried": ("i-chair-shadow", 3, 300, None, "print"),
  "ctx.c-service": ("i-house-workers", 5, 300, None, "print"),
  "ctx.c-written": ("t-quill", 0, 380, None, ("engrave", "xp", (225, 100))),
  "ctx.c-beveridge": ("l-hands-roof", 4, 300, None, "print"),
  "ctx.c-women-war": ("l-woman-work", 5, 300, None, "print"),
  "ctx.c-journey": ("l-railway", 4, 300, None, "print"),
  "ctx.c-commonwealth": ("l-sticks", 4, 300, None, "print"),
  "ctx.c-bradford": ("l-shuttle-rose", 5, 300, None, "print"),
  "ctx.c-morality": ("t-chair-spot", 0, 380, None, ("engrave", "xg", (215, 100))),
  "ctx.c-wellmade": ("t-backstage", 0, 400, None, ("engrave", "xg", (215, 100))),
  "ctx.c-thriller": ("t-door-shadow", 0, 380, None, ("engrave", None, (0, 120))),
  "ctx.c-domestic": ("t-decanter", 0, 380, None, ("engrave", "xr", (200, 80))),
  "ctx.c-three-times": ("i-path-loop", 3, 300, None, "print"),
  "ctx.c-1946": ("t-theatre", 0, 400, None, ("engrave", "xb", (225, 105))),
  "ctx.c-wars": ("t-people-1945", 0, 400, None, ("engrave", "xr", (200, 100))),
  # the 1945 poster maker's motifs
  "motif.sun": ("l-railway", 4, 340, None, "print"), "motif.door": ("l-school-door", 4, 340, None, "print"),
  "motif.roof": ("l-hands-roof", 4, 340, None, "print"), "motif.sticks": ("l-sticks", 4, 340, None, "print"),
  "motif.shuttle": ("l-shuttle-rose", 5, 340, None, "print"), "motif.homes": ("l-homes-trowel", 4, 340, None, "print"),
  "motif.flag": ("l-red-flag", 4, 340, None, "print"), "motif.ballot": ("l-ballot", 4, 340, None, "print"),
  "motif.crowd": ("t-people-1945", 0, 420, None, ("engrave", "xr", (200, 100))), "motif.worker": ("l-woman-work", 5, 340, None, "print"),
  "motif.push": ("l-door-push", 5, 340, None, "print"), "motif.cross": ("l-red-cross", 4, 340, None, "print"),
  # emblems: engravings cut down to a single ink
  "emb.play": ("t-spotlight", 0, 300, None, ("glyph", 140)), "emb.people": ("t-people-1945", 0, 300, None, ("glyph", 140)),
  "emb.ideas": ("t-masks", 0, 300, None, ("glyph", 140)), "emb.context": ("t-factory-street", 0, 300, (0, .55, .66, 1), ("glyph", 140)),
  "emb.quotes": ("t-quill", 0, 300, None, ("glyph", 140)), "emb.games": ("t-card-hand", 0, 300, None, ("glyph", 235)),
  "emb.soon": ("t-handbell", 0, 300, None, ("glyph", 140)), "emb.exam": ("t-seat", 0, 300, None, ("glyph", 140)),
  "emb.book": ("t-notebook", 0, 300, None, ("glyph", 205)), "emb.decode": ("t-keyhole", 0, 300, (0, .1, 1, .9), ("glyph", 140)),
  "emb.help": ("t-opera-glasses", 0, 300, None, ("glyph", 105)), "emb.edna": ("t-decanter", 0, 300, None, ("glyph", 140)),
  "emb.classroom": ("t-desk-lamp", 0, 300, None, ("glyph", 140)), "emb.home": ("t-theatre", 0, 300, None, ("glyph", 140)),
  "emb.review": ("t-phone", 0, 300, None, ("glyph", 140)), "emb.write": ("t-quill", 0, 300, None, ("glyph", 140)),
}

def snap(c):
    r, g, b = [v / 255 for v in c]
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    if l < .13 or (l < .22 and s < .3): return "xk"
    if l > .82 and s < .5: return "xp"
    return min(INKS, key=lambda k: sum((a - b) ** 2 for a, b in zip(INKS[k], c)))

def rel(curves, nd=1):
    """potrace curves as compact relative path data; points are rounded first, so the deltas never drift"""
    out, k = [], 10 ** nd
    q = lambda p: (round(p.x * k), round(p.y * k))
    f = lambda v: ("%d" % v) if nd == 0 else (("%.*f" % (nd, v / k)).rstrip("0").rstrip(".") or "0")
    for cur in curves:
        x, y = q(cur.start_point)
        out.append("M%s %s" % (f(x), f(y)))
        for seg in cur.segments:
            e = q(seg.end_point)
            if seg.is_corner:
                c = q(seg.c)
                out.append("l%s %s %s %s" % (f(c[0] - x), f(c[1] - y), f(e[0] - c[0]), f(e[1] - c[1])))
            else:
                c1, c2 = q(seg.c1), q(seg.c2)
                out.append("c%s %s %s %s %s %s" % (f(c1[0] - x), f(c1[1] - y), f(c2[0] - x), f(c2[1] - y), f(e[0] - x), f(e[1] - y)))
            x, y = e
        out.append("z")
    return "".join(out).replace(" -", "-")

def lum(im):
    """luminance of the picture on white paper, 0 dark to 255 light"""
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
    return np.array(bg.convert("L")).astype(np.float32)

def tbox(m, pad=2):
    """crop a mask to its ink"""
    ys, xs = np.where(m)
    if not len(xs): return m
    return m[max(0, ys.min() - pad):ys.max() + pad + 1, max(0, xs.min() - pad):xs.max() + pad + 1]

def engrave(im, tint, cut):
    """an engraving as two inks: the mid tones in a tint, the dark lines in ink"""
    L = cv2.GaussianBlur(lum(im), (3, 3), 0)
    h, w = L.shape
    layers = []
    for cls, t, turd in ((tint, cut[0], 40), ("xk", cut[1], 6)):
        if not cls: continue
        m = L < t
        if cls != "xk": m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)).astype(bool)
        d = rel(potrace.Bitmap(~m).trace(turdsize=turd, alphamax=1.0, opticurve=True, opttolerance=.3))
        if d: layers.append([cls, d])
    return w, h, layers

def glyph(im, cut, fill=False):
    """a small emblem: one ink, cropped to the drawing, softened so it reads at icon size; fill makes enclosed
    pale shapes (a card, a lens) solid, so the thing reads as one silhouette"""
    L = lum(im)
    m = cv2.medianBlur((L < cut).astype(np.uint8) * 255, 5) > 0
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)).astype(bool)
    if fill:
        bg = np.pad(~m, 1, constant_values=True).astype(np.uint8)
        cv2.floodFill(bg, None, (0, 0), 2)
        m = bg[1:-1, 1:-1] != 2
    m = tbox(m)
    h, w = m.shape
    return w, h, [["xk", rel(potrace.Bitmap(~m).trace(turdsize=20, alphamax=1.15, opticurve=True, opttolerance=.5))]]

SMOOTH = {}  # key: (mean-shift radius, colour radius, median size, smallest speck) for pictures that need other settings

def trace(file, k, size, crop, mode, key=""):
    im = Image.open(os.path.join(SRC, file + ".webp")).convert("RGBA")
    if crop:
        W, H = im.size
        im = im.crop((int(crop[0] * W), int(crop[1] * H), int(crop[2] * W), int(crop[3] * H)))
    im.thumbnail((size, size), Image.LANCZOS)
    if isinstance(mode, tuple) and mode[0] == "engrave": return engrave(im, mode[1], mode[2])
    if isinstance(mode, tuple) and mode[0] == "glyph": return glyph(im, *mode[1:])
    # work at twice the size, flatten the paper grain with a mean shift (keeps edges, drops speckle), then cut colours
    im = im.resize((im.width * 2, im.height * 2), Image.BICUBIC)
    a = np.array(im)
    alpha = a[:, :, 3]
    rgb = a[:, :, :3].copy(); rgb[alpha < 128] = 255
    sp, sr, med, turd = SMOOTH.get(key, (5, 22, 5, 90))
    rgb = cv2.pyrMeanShiftFiltering(np.ascontiguousarray(rgb), sp, sr).astype(np.float32)
    h, w = alpha.shape
    _, lab, cen = cv2.kmeans(rgb.reshape(-1, 3), k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 1.0), 4, cv2.KMEANS_PP_CENTERS)
    lab = lab.reshape(h, w)
    lab[alpha < 128] = -1
    lab = cv2.medianBlur((lab + 1).astype(np.uint8), med).astype(int) - 1
    inks = [snap(cen[i].astype(int)) for i in range(k)]
    if mode == "icon":
        keep = [i for i in range(k) if inks[i] in ("xk", "xd", "xb")]
        m = np.isin(lab, keep)
        return w, h, [["xk", rel(potrace.Bitmap(~m).trace(turdsize=12, alphamax=1.1, opticurve=True, opttolerance=.5))]] if m.any() else []
    order = sorted(range(k), key=lambda i: -(lab == i).sum())
    layers = []
    for idx, ci in enumerate(order):
        m = np.isin(lab, order[idx:])
        if m.sum() < 30 or (idx == 0 and m.mean() > .97): continue
        if idx == 0 and inks[ci] == "xp" and (lab == ci)[[0, -1], :].mean() > .6: continue  # the paper itself
        d = rel(potrace.Bitmap(~m).trace(turdsize=turd, alphamax=1.1, opticurve=True, opttolerance=.8), 0)
        if d: layers.append([inks[ci], d])
    return w, h, layers

def main():
    only = set(sys.argv[1:])
    data = {}
    if only and os.path.exists(OUT):  # keep the prints that are not being remade
        old = open(OUT).read()
        data = json.loads(old[old.index("const SPR=") + 10:old.rindex(";")])
    for key, job in JOBS.items():
        if only and key not in only: continue
        w, h, layers = trace(*job, key=key)
        data[key] = {"v": [w, h], "l": layers}
        print("%-20s %4dx%-4d %d layers %6d bytes" % (key, w, h, len(layers), sum(len(d) for _, d in layers)))
    js = ("/* SCREEN-PRINTS: Daisy's pictures as flat vector prints, generated by tools/trace-art.py from tools/art-src.\n"
          "   Do not edit by hand: change the picture or the job, and run the script again. Rendered by src/art/41-screenprints-use.js. */\n"
          "const SPR=" + json.dumps(data, separators=(",", ":")) + ";\n")
    open(OUT, "w").write(js)
    print("wrote", OUT, len(js), "bytes")

main()
