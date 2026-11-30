"""Manual vector reconstruction of the supplied PDP05348 photograph.

The flame paths are authored cubic Bezier shapes, not raster-tracing output.
Artwork coordinates correspond to the supplied 946 x 616 reference photograph.
The final square trims the proof to (193, 48) - (713, 568).
"""
from pathlib import Path
from xml.sax.saxutils import escape
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'output' / 'fire-kills'
OUT.mkdir(parents=True, exist_ok=True)
WORK = ROOT / 'work'
sys.path.insert(0, str(WORK))

PALETTE = {
    'flames': '#B83E24',
    'careful': '#57982E',
    'black': '#000000',
    'paper': '#FFFFFF',
}

# Main flame body, travelling clockwise around the perimeter. The tall,
# narrow upper flame and its slit are part of this continuous boundary.
MAIN = '''M 193 317.5
 C 201.8 314.8 205.9 308.7 211.2 295.5
 C 240.7 238.0 282.0 216.2 342.0 200.8
 C 361.0 196.8 382.0 193.0 400.1 186.0
 C 435.0 173.0 452.0 147.0 462.5 106.0
 C 467.5 118.3 470.6 129.2 472.7 138.8
 C 466.4 147.3 460.7 161.7 460.1 175.2
 C 469.0 168.7 473.5 155.5 473.2 143.2
 C 494.6 115.5 518.7 108.9 575.9 109.1
 C 599.6 81.5 620.7 68.6 652.1 67.5
 C 671.1 82.0 696.5 87.6 713.0 76.3
 L 713.0 98.5
 C 684.1 102.9 651.4 107.5 614.7 111.3
 C 590.4 114.6 573.3 123.8 568.4 133.6
 C 559.3 152.0 581.0 154.0 610.7 142.0
 C 652.5 124.2 687.4 107.0 713.0 105.8
 L 713.0 115.8
 C 677.6 116.0 645.6 130.7 615.0 153.1
 C 585.0 176.2 564.6 204.0 533.0 217.7
 C 513.9 226.4 492.7 232.2 478.3 225.7
 C 489.7 237.1 507.5 228.1 530.0 226.7
 C 554.9 224.4 572.5 231.7 591.4 227.1
 C 611.3 222.7 629.0 210.5 650.0 202.4
 C 671.5 193.8 697.7 200.1 713.0 211.2
 L 713.0 235.5
 C 680.0 230.2 640.8 243.5 617.4 273.8
 C 645.2 251.6 674.2 250.9 713.0 276.7
 L 713.0 305.0
 C 682.8 324.5 653.3 338.3 630.6 341.7
 C 598.8 346.4 575.6 338.2 549.0 333.3
 C 507.2 326.8 480.5 332.7 464.5 351.5
 C 449.6 367.5 443.3 385.8 447.1 403.7
 C 450.0 424.0 470.3 426.6 486.2 415.8
 C 509.6 402.5 530.6 382.5 562.5 371.0
 C 611.8 355.2 674.4 353.1 713.0 375.2
 L 713.0 494.0
 C 699.6 462.0 679.4 440.6 653.1 428.6
 C 622.1 413.7 584.0 411.9 558.5 420.1
 C 535.2 428.6 523.8 438.6 495.1 455.0
 C 455.8 477.5 422.6 493.2 388.2 495.3
 C 357.1 499.9 333.8 493.8 304.7 501.2
 C 261.3 512.2 232.5 534.6 222.6 568.0
 L 193.0 568.0 Z
 M 217.8 377.6
 C 242.3 365.0 260.6 333.1 281.3 308.0
 C 320.3 260.3 351.7 239.0 397.2 218.4
 C 365.0 244.0 346.0 278.0 326.9 305.4
 C 301.0 335.9 274.3 362.1 242.0 373.0
 C 232.4 376.2 225.2 377.9 217.8 377.6 Z'''

# Two detached tongues are intentionally separate editable objects.
UPPER = '''M 589.4 189.4
 C 620.7 159.5 651.3 141.4 677.7 139.5
 C 690.3 138.2 703.1 141.0 713.0 146.0
 L 713.0 179.0
 C 691.5 186.6 672.2 175.3 651.2 174.0
 C 626.6 171.6 607.7 178.2 589.4 189.4 Z'''

LOWER = '''M 536.2 469.5
 C 553.9 451.8 573.6 443.3 598.9 441.5
 C 646.1 437.5 689.3 463.1 713.0 503.8
 L 713.0 568.0 L 657.0 568.0
 C 665.4 550.9 666.6 531.6 662.6 515.0
 C 658.4 495.8 644.2 477.8 622.9 464.1
 C 595.1 451.3 565.6 452.6 536.2 469.5 Z'''

FLAMES = [('flame-main', MAIN), ('flame-upper-tongue', UPPER),
          ('flame-lower-curl', LOWER)]

def svg(mode='colour', include_letters=True, transparent=False):
    from lettering import title_paths, footer_paths
    colour = PALETTE['flames'] if mode == 'colour' else '#000000'
    black = PALETTE['black'] if mode == 'colour' else '#000000'
    paper = PALETTE['paper']
    green = PALETTE['careful'] if mode == 'colour' else '#000000'
    out = [f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
 xmlns:xlink="http://www.w3.org/1999/xlink" width="300mm" height="300mm"
 viewBox="193 48 520 520" role="img" aria-labelledby="artwork-title artwork-desc">
 <title id="artwork-title">FIRE KILLS — B.C. Forest Service — colour reconstruction</title>
 <desc id="artwork-desc">Manually reconstructed vector artwork from the supplied PDP05348 photograph.
 Orange flames; green BE CAREFUL; black FIRE KILLS and B.C. Forest Service;
 white background. Colours are approximate RGB samples of the photographed
 proof swatches, not certified original printing inks. All visible lettering is
 outlined vector geometry. No raster image is embedded. Trim: square poster.
 Reconstructed 2026-11-29. Nominal export size 300 mm square; original size unknown.</desc>''']
    if not transparent:
        out.append(f'<g id="background" inkscape:groupmode="layer" inkscape:label="01 Background"><rect x="193" y="48" width="520" height="520" fill="{paper}"/></g>')
    out.append(f'<g id="flames" inkscape:groupmode="layer" inkscape:label="02 Flames — orange" fill="{colour}" fill-rule="evenodd">')
    for name,d in FLAMES:
        out.append(f'<path id="{name}" d="{d}"/>')
    out.append('</g>')
    if include_letters:
        titles = title_paths()
        out.append(f'<g id="title-lettering" inkscape:groupmode="layer" inkscape:label="03 FIRE KILLS — black" fill="{black}" stroke-linejoin="miter" stroke-miterlimit="6">')
        # Three native vector passes preserve the thin perimeter keyline.
        for suffix,stroke,width in [('outer',black,5.8),('gap',paper,4.0),('fill','none',0)]:
            out.append(f'<g id="title-{suffix}" fill="{black}" stroke="{stroke}" stroke-width="{width}">')
            for name,d in titles:
                out.append(f'<path id="{escape(name)}-{suffix}" d="{d}" fill-rule="evenodd"/>')
            out.append('</g>')
        out.append('</g>')
        for role,label,fill in [('green','04 BE CAREFUL — green',green),('black','05 B.C. Forest Service — black',black)]:
            weight = f' stroke="{fill}" stroke-width="0.14" stroke-linejoin="round"' if role == 'black' else ''
            out.append(f'<g id="footer-{role}" inkscape:groupmode="layer" inkscape:label="{label}" fill="{fill}"{weight}>')
            for name,d,colour_role in footer_paths():
                if colour_role == role:
                    out.append(f'<path id="{escape(name)}" d="{d}" fill-rule="nonzero"/>')
            out.append('</g>')
    out.append('</svg>')
    return '\n'.join(out)

def render(src, dest, width=1600):
    subprocess.run(['inkscape', str(src), '--export-type=png', f'--export-filename={dest}', f'--export-width={width}'], check=True, capture_output=True)

def main():
    for mode,name in [('colour','fire-kills-colour.svg'),('proof','fire-kills-black-proof.svg')]:
        path=OUT/name
        path.write_text(svg(mode), encoding='utf-8')
        render(path, OUT/name.replace('.svg','.png'), 2080)
    p=WORK/'flames-only.svg'
    p.write_text(svg('proof',include_letters=False),encoding='utf-8')
    render(p, WORK/'flames-only.png', 1040)
    (OUT/'palette.json').write_text(json.dumps({
        'source':'User-supplied PDP05348.jpeg; original dimensions 946 x 616 pixels',
        'palette':PALETTE,
        'assignments':{'flames':'All three flame paths','careful':'BE CAREFUL','black':'FIRE KILLS and B.C. Forest Service','paper':'Background and negative spaces'},
        'colour_status':'Approximate sRGB matching of photographed swatches. No original spot-colour or CMYK ink specification established.'
    }, indent=2)+'\n',encoding='utf-8')
    print('Created editable vector colour and proof versions.')

if __name__=='__main__':
    main()
