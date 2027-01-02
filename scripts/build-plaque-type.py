"""Build the plaque viewer’s portable, outlined glyphs. Run from the project root.
Requires fonttools[woff], installed npm fonts and Noto Serif CJK Bold for the four
traditional characters (or provide NOTO_CJK_TTC). Font files stay at their sources.
"""
import json
import os
import string
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

folder = Path('src/signs/stop-of-interest')
pins = Path('artwork/pins/archive/fonts')
noto = Path('node_modules/@fontsource/noto-serif/files')
common = string.ascii_letters + string.digits + ' !"$#&\'()+,-./:;[]–‘’“”…'
characters = [*common, 'ł', 'ə', 'ʎ', 'ʷ', 'ᶻ']
cjk = os.environ.get('NOTO_CJK_TTC', '/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc')

def outline(font, char):
    name = font.getBestCmap().get(ord(char))
    if not name:
        return None
    paths = font.getGlyphSet()
    pen = SVGPathPen(paths, ntos=lambda n: str(round(n)))
    scale = 1000 / font['head'].unitsPerEm
    paths[name].draw(TransformPen(pen, (scale, 0, 0, -scale, 0, 0)))
    return [round(paths[name].width * scale), pen.getCommands()]

def alphabet(fonts, chars):
    glyphs = {}
    for c in chars:
        for font in fonts:
            pair = outline(font, c)
            if pair:
                glyphs[c] = pair
                break
        if c not in glyphs:
            raise ValueError(f'Missing outline {c}')
    return glyphs

bold = [TTFont(noto / f'noto-serif-{language}-800-normal.woff2') for language in ['latin', 'latin-ext']]
bold.append(TTFont('/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf'))
font = {
    'cast': alphabet(bold, characters),
    'title': alphabet([TTFont(pins / 'tinos-700.woff2')], common),
    'credit': alphabet([TTFont(pins / 'tinos-400.woff2')], string.ascii_uppercase + string.digits + ' &.,'),
    'han': alphabet([TTFont(cjk, fontNumber=3)], '卑詩華人')
}
(folder / 'outlines.json').write_text(json.dumps(font,ensure_ascii=False,indent=1)+'\n')
