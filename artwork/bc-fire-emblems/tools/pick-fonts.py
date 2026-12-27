"""Choose one face per lettering style in each emblem from match.json, then add its outlines to src/fonts.json.   python3 pick-fonts.py <lib> <match.json>"""
import sys, json, os, re, collections, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
LIB, MJ = sys.argv[1:3]; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = json.load(open(MJ))
name = lambda f: re.sub(r'-latin-|-normal|\.woff2$|\.otf$|\.ttf$', lambda m: '-' if m.group() == '-latin-' else '', os.path.basename(f))
class Pen(BasePen):
    def __init__(s, gs, u): super().__init__(gs); s.o = []; s.u = u
    def _w(s, c, *p): s.o.append(c + ' '.join(f'{round(x * s.u)} {round(-y * s.u)}' for x, y in p))
    def _moveTo(s, p): s._w('M', p)
    def _lineTo(s, p): s._w('L', p)
    def _curveToOne(s, a, b, c): s._w('C', a, b, c)
    def _qCurveToOne(s, a, b): s._w('Q', a, b)
    def _closePath(s): s.o.append('Z')
groups = collections.defaultdict(list)
# textured, inline and handwriting faces win on blurred words for the wrong reason; so does any face with overly busy outlines
BAD = re.compile(r'doodle|highlight|-ink|hollow|distress|underline|rough|sedgwick|swash|monsieur|gajraj|bbh|beginner|edu-|sheppard|scheherazade|vast-shadow|inline|outline|shadow|stencil|pixel|dots|maze|glitch|wet|spray|puddle|vinyl|beastly|bubbles|gemstone|iso|marker|microbe|moonrocks|storm|burned|broken|lines|barcode|redacted|flow|blaka|fraktur|unifraktur|playwrite|kablammo|nabla|honk|jersey|jacquard|workbench|sixtyfour|tiny5|text-me|chela|freeman|seymour|cossette-titre')
BUSY = {}
def busy(f):
    if f not in BUSY:
        try: T = TTFont(f'{LIB}/{f}'); cm = T.getBestCmap(); gs = T.getGlyphSet(); P = Pen(gs, 1); [gs[cm[ord(c)]].draw(P) for c in 'AEHORS']; BUSY[f] = len(P.o)
        except Exception: BUSY[f] = 999
    return BUSY[f] > 230
ok = {f: not BAD.search(f) and not busy(f) for f in {t[1] for q in M for t in q['top']}}
for q in M:
    q['top'] = [t for t in q['top'] if ok[t[1]]]
    if q['top']: groups[(q['i'], q['f'], q['v'] and 0)].append(q)
# strips that landed on nothing (score near 1) say nothing about a face
opts = {}
for g, qs in groups.items():
    good = [q for q in qs if q['top'][0][0] < .35] or [min(qs, key=lambda q: q['top'][0][0])]; tot = collections.Counter(); w = [min(q['res'], 40) ** .5 * len(q['s'].replace(' ', '')) ** .7 for q in good]; fonts = {t[1] for q in good for t in q['top']}
    for f in fonts:
        for q, a in zip(good, w): tot[f] += a * next((t[0] for t in q['top'] if t[1] == f), q['top'][-1][0] * 1.12) / sum(w)
    r = sorted(tot.items(), key=lambda t: t[1]); res = sorted(q['res'] for q in good)[len(good) // 2]; slack = 1.03 if res > 25 else 1.06 if res > 12 else 1.12; opts[g] = [(f, s) for f, s in r if s <= r[0][1] * slack + .002], r[0], res
for g in [g for g in opts if opts[g][1][1] > .2]: del opts[g] # nothing fits: keep the face chosen by eye
# fewest faces that keep every style within its slack
left, use = set(opts), {}
while left:
    c = collections.Counter(f for g in left for f, _ in opts[g][0]); f = max(c, key=lambda f: (c[f], -sum(s for g in left for h, s in opts[g][0] if h == f) / c[f]));
    for g in [g for g in left if any(h == f for h, _ in opts[g][0])]: use[g] = f; left.discard(g)
S = set("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&.,'’“”\"-–·•/:!ÀàəƏ ") | set(''.join(q['s'] for q in M)); K = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghiklmnoprstuvwy.'’"
def table(f):
    p = f'{LIB}/{f}'; T = TTFont(p); u = 1000 / T['head'].unitsPerEm; cm = T.getBestCmap(); gs = T.getGlyphSet(); g = {}
    for c in S:
        if ord(c) in cm: pen = Pen(gs, u); gs[cm[ord(c)]].draw(pen); g[c] = [round(gs[cm[ord(c)]].width * u), ''.join(pen.o)]
    T.flavor = None; import io; b = io.BytesIO(); T.save(b); face = hb.Face(b.getvalue()); F = hb.Font(face); kern = {}
    for a in K:
        for c in K:
            if a in g and c in g:
                B = hb.Buffer(); B.add_str(a + c); B.guess_segment_properties(); hb.shape(F, B, {'kern': True, 'liga': False}); v = B.glyph_positions[0].x_advance * u - g[a][0]
                if abs(v) > 8 and len(B.glyph_infos) == 2: kern[a + c] = round(v)
    ys = [-int(y) for y in re.findall(r'-?\d+ (-?\d+)', g['H'][1])]; nm = (T['name'].getDebugName(16) or T['name'].getDebugName(1)) + ' ' + (T['name'].getDebugName(17) or T['name'].getDebugName(2)); return {'name': nm, 'cap': max(ys), 'g': g, 'k': kern}
if __name__ == '__main__':
    FJ = json.load(open(ROOT + '/src/fonts.json')); FJ = {k: v for k, v in FJ.items() if len(k) <= 3}
    for f in sorted(set(use.values())): FJ[name(f)] = table(f)
    json.dump(FJ, open(ROOT + '/src/fonts.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    out = collections.defaultdict(dict)
    for g, f in use.items():
        for q in groups[g]:
            t = next((t for t in q['top'] if t[1] == f), None); out[q['i']][q['n']] = {'f': name(f), 'p': t[2] if t else None, 'e': t[0] if t else None}
    json.dump(out, open(ROOT + '/src/faces.json', 'w')); c = collections.Counter(use.values()); print(len(use), 'styles', len(c), 'faces', round(os.path.getsize(ROOT + '/src/fonts.json') / 1e6, 1), 'MB'); print(', '.join(f'{name(f)} {n}' for f, n in c.most_common(40)))
    b = sorted((opts[g][1][1], g, name(opts[g][1][0]), round(opts[g][2])) for g in opts); print('worst', b[-40:])
