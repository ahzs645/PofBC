#!/usr/bin/env python3
"""Assemble the individually authored vector components without using a bitmap."""
from pathlib import Path
import subprocess
import sys
import xml.etree.ElementTree as ET
from central_build import crown,shield,rear_scroll,front_scroll

ROOT=Path(__file__).resolve().parent
OUT=ROOT.parent/'artwork'
OUT.mkdir(exist_ok=True)
STAGE=sys.argv[1] if len(sys.argv)>1 else 'current'
parts=[rear_scroll(),shield()]
for name in ['elk','ram','crest']:
    p=ROOT/f'{name}.svg'
    if p.exists():
        fragment=p.read_text()
        if fragment.lstrip().startswith('<?xml') or fragment.lstrip().startswith('<svg'):
            tree=ET.fromstring(fragment)
            fragment=''.join(ET.tostring(child,encoding='unicode') for child in tree)
        parts.append(fragment)
parts.extend([crown(),front_scroll()])
content='\n'.join(parts)
meta='''<title>Coat of arms - historical right-ribbon variant with original lion eyes</title>
<desc>A separate editable black and white vector variant. The far-right ribbon follows the slimmer, flatter fork in the supplied historical reference, with continuous vertical engraving authored for its shape. The grounded ram leg and cloven hoof are refined, with a smaller ribbon fold behind the hoof. The original lion crest eyes, pupils and brows are restored. The Union Jack retains its solid black cross and diagonal bands, vertically hatched triangular fields and exact white source crown. No embedded bitmap or font dependency. This is a reconstruction, not an official heraldic master.</desc>
<metadata>Flag revision: 2026-12-01. Crown source: https://projects.ahmadjalil.com/PofBC/assets/reconstruction-monochrome-line-DV1DKwcz.svg, structure-01 subpaths 44, 43, 42. Source coordinates retained under uniform scale and translation. Motto: SPLENDOR SINE OCCASU.</metadata>'''
def svg(viewbox,width,height):
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" viewBox="{viewbox}" width="{width}" height="{height}" role="img">
{meta}
{content}
</svg>'''
aligned=ROOT/f'assembled-{STAGE}.svg'
aligned.write_text(svg('0 0 2048 1835',2048,1835))
final=OUT/'coat-of-arms-recreated.svg'
final.write_text(svg('285 250 1355 1180',1355,1180))
for s,out in [(aligned,ROOT/f'assembled-{STAGE}.png'),(final,OUT/'coat-of-arms-preview.png')]:
    subprocess.run(['inkscape',str(s),'--export-type=png','--export-background=white',f'--export-filename={out}'],check=True,capture_output=True)
print('Assembled',len(parts),'groups; stage',STAGE)
subprocess.run([sys.executable, str(ROOT/'export_assets.py')],check=True)
