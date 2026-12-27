"""Rank every font in a library against every word strip. python3 match-fonts.py <lib> <out.json>   (lib holds w/<family>/*.woff2, sys/*, strips/, match.so)"""
import sys, os, json, glob, ctypes as C, numpy as np, time
from multiprocessing import Pool
from PIL import Image, ImageFont, ImageDraw
LIB, OUT = sys.argv[1], sys.argv[2]; J = json.load(open(LIB + '/strips/strips.json')); R, CAP, PAD, IX = J['ROWS'], J['CAP'], J['PAD'], J['index']; B = np.fromfile(LIB + '/strips/strips.bin', np.uint8)
class G(C.Structure): _fields_ = [('w', C.c_int), ('adv', C.c_float), ('lsb', C.c_float), ('m', C.POINTER(C.c_float))]
M = C.CDLL(LIB + '/match.so'); fp = C.POINTER(C.c_float); M.quick.restype = M.refine.restype = C.c_float
M.quick.argtypes = [fp, C.c_int, C.POINTER(G), C.c_int, fp, C.c_float, C.c_float, C.c_float] + [C.c_int] * 4 + [fp]; M.refine.argtypes = [fp, C.c_int, C.POINTER(G), C.c_int, fp, C.c_float] + [C.c_int] * 4 + [fp, C.c_int]
FILES = sorted(glob.glob(LIB + '/w/*/*.woff2')) + sorted(glob.glob(LIB + '/sys/*')); CHARS = sorted(set(''.join(q['s'] for q in IX)))
def words():
    o = []
    for q in IX:
        W = q['cols']; T = np.ascontiguousarray(B[q['off']:q['off'] + W * R].reshape(R, W).T.astype(np.float32) / 255); n = len(q['s'])
        cen = np.array([(i + .5) * q['cw'] for i in range(n)], np.float32) if q['v'] else None; low = any(c in 'gjpqy,&' for c in q['s'])
        xa, xb = (0, W) if q['v'] else (max(0, int(W / 2 - q['W'] / 2 - 9)), min(W, int(W / 2 + q['W'] / 2 + 9))); o.append((q, T, cen, max(.6, .42 * CAP / max(q['res'], 1)) if q['res'] < 40 else .5, xa, xb, 5, R - (1 if low else 5)))
    return o
def load(f):
    try:
        F = ImageFont.truetype(f, 64); b = F.getbbox('H', anchor='ls'); h = -b[1]
        if h < 5: return None
        F = ImageFont.truetype(f, 64 * CAP / h); nd = F.getmask('\ufffe').getbbox(); g = {}
        for c in CHARS:
            b = F.getbbox(c, anchor='ls'); a = F.getlength(c)
            if c != ' ' and (b[2] <= b[0] or b[3] <= b[1]): continue
            if c == ' ': g[c] = (0, a, 0, None); continue
            x0, w = int(np.floor(b[0])) - 1, int(np.ceil(b[2])) - int(np.floor(b[0])) + 2; im = Image.new('L', (w, R), 0); ImageDraw.Draw(im).text((-x0, PAD + CAP), c, font=F, fill=255, anchor='ls')
            g[c] = (w, a, x0, np.ascontiguousarray(np.asarray(im, np.float32).T / 255))
        return g
    except Exception: return None
def arr(g, s):
    if any(c not in g for c in s): return None
    A = (G * len(s))()
    for i, c in enumerate(s): w, a, l, m = g[c]; A[i] = G(w, a, l, m.ctypes.data_as(fp) if m is not None else None)
    return A
GR = {}
for j, q in enumerate(IX): GR.setdefault((q['i'], q['f'], bool(q['v'])), []).append(j)
REP = {max(v, key=lambda j: min(IX[j]['res'], 40) ** .5 * min(12, len(set(IX[j]['s'])))) for v in GR.values()} # stage 1 screens every font on one telling word per style
WS = None
def stage1(a):
    n, files = a; ck = f'{LIB}/ck/{n}.json'
    if os.path.exists(ck): return {int(j): v for j, v in json.load(open(ck)).items()}
    global WS; WS = WS or words(); out = []; M.full(1)
    for f in files:
        g = load(f)
        if not g: continue
        for j, (q, T, cen, sig, xa, xb, ya, yb) in enumerate(WS):
            if j not in REP: continue
            A = arr(g, q['s']);
            if A is None: continue
            p = (C.c_float * 6)(); cp = cen.ctypes.data_as(fp) if cen is not None else None
            e = M.quick(T.ctypes.data_as(fp), q['cols'], A, len(q['s']), cp, q['k'], q['W'], sig, xa, xb, ya, yb, p); out.append((j, f, e, tuple(p)))
    best = {}
    for j, f, e, p in out: best.setdefault(j, []).append((e, f, p))
    r = {j: sorted(v)[:60] for j, v in best.items()}; json.dump(r, open(ck + '.t', 'w')); os.replace(ck + '.t', ck); return r
def stage2(a):
    f, jobs = a; global WS; M.full(3); WS = WS or words(); g = load(f); out = []
    for j, p0 in jobs:
        q, T, cen, sig, xa, xb, ya, yb = WS[j]; A = arr(g, q['s']); p = (C.c_float * 6)(*(p0 or ())); cp = cen.ctypes.data_as(fp) if cen is not None else None
        if A is None: continue
        if not p0: M.quick(T.ctypes.data_as(fp), q['cols'], A, len(q['s']), cp, q['k'], q['W'], sig, xa, xb, ya, yb, p)
        e = M.refine(T.ctypes.data_as(fp), q['cols'], A, len(q['s']), cp, sig, xa, xb, ya, yb, p, 8); out.append((j, f, e, [round(v, 4) for v in p]))
    return out
if __name__ == '__main__':
    t = time.time(); os.makedirs(LIB + '/ck', exist_ok=True); chunks = [(i, FILES[i::200]) for i in range(200)]; top = {}
    with Pool(4) as P:
        for r in P.imap_unordered(stage1, chunks):
            for j, v in r.items(): top.setdefault(j, []).extend(v)
        print(len(FILES), 'fonts, stage 1', round(time.time() - t), flush=True); by = {}
        for v in GR.values():
            r = next(j for j in v if j in REP)
            for e, f, p in sorted(top.get(r, []))[:80]:
                for j in v: by.setdefault(f, []).append((j, p if j == r else None))
        res = {}
        for r in P.imap_unordered(stage2, by.items(), 4):
            for j, f, e, p in r: res.setdefault(j, []).append((e, os.path.relpath(f, LIB), p))
    json.dump([{**{k: IX[j][k] for k in ('i', 'n', 's', 'f', 'v', 'res')}, 'top': [[round(e, 4), f, p] for e, f, p in sorted(res.get(j, []))[:80]]} for j in range(len(IX))], open(OUT, 'w')); print('done', round(time.time() - t))
