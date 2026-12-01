#!/usr/bin/env python3
"""Export the editable master as PDF, expanded paths, PNGs and components."""
from pathlib import Path
import copy
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / 'artwork'
MASTER = ART / 'coat-of-arms-recreated.svg'
SVG_NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', SVG_NS)


def run(*args):
    subprocess.run(['inkscape', str(MASTER), *args],
                   check=True, capture_output=True)


run('--export-type=pdf', f'--export-filename={ART}/coat-of-arms-vector.pdf')
run('--export-type=png', '--export-background-opacity=0',
    f'--export-filename={ART}/coat-of-arms-transparent.png')
outlined = ART / 'coat-of-arms-outlined.svg'
run('--export-type=svg', '--export-plain-svg',
    f'--export-filename={outlined}',
    '--actions=select-all:all;object-to-path;object-stroke-to-path')

# Inkscape expands child strokes but can retain inherited group strokes.
# Once all geometry is expanded, suppress those strokes so they are not
# painted a second time around the new filled outlines.
expanded = ET.parse(outlined)
for e in expanded.getroot().iter():
    if 'stroke' in e.attrib:
        e.set('stroke', 'none')
    style = e.get('style', '')
    if style:
        values = [v for v in style.split(';')
                  if v and not v.strip().startswith('stroke:')]
        e.set('style', ';'.join(values))
expanded.getroot().set('stroke', 'none')
expanded.write(outlined, encoding='utf-8', xml_declaration=True)

root = ET.parse(MASTER).getroot()
for name, id_, viewbox in [
    ('shield', 'shield', '775 815 420 525'),
    ('union-flag', 'union-flag', '783 818 407 190'),
    ('flag-crown', 'flag-crown-placement', '943 879 86 74'),
    ('ram', 'ram-supporter', '1140 585 335 670'),
    ('lion-crest', 'lion-crest', '820 255 320 335'),
    ('rear-scroll', 'rear-scroll', '295 1135 1340 145'),
]:
    svg = ET.Element(f'{{{SVG_NS}}}svg', {'viewBox': viewbox})
    svg.append(copy.deepcopy(root.find(f'.//*[@id="{id_}"]')))
    ET.ElementTree(svg).write(ROOT / f'components/{name}.svg',
                              encoding='utf-8', xml_declaration=True)

zoom = copy.deepcopy(root)
zoom.set('viewBox', '780 815 415 200')
zoom.set('width', '1245')
zoom.set('height', '600')
detail = ROOT / 'review/flag-detail.svg'
ET.ElementTree(zoom).write(detail, encoding='utf-8', xml_declaration=True)
subprocess.run(['inkscape', str(detail), '--export-type=png',
                '--export-background=white',
                f'--export-filename={ROOT}/review/flag-detail.png'],
               check=True, capture_output=True)
print('Exported vector PDF, outlined SVG, transparent PNG and revised components.')

for name, viewbox, width, height in [
    ('ribbon-leg-detail', '1320 1070 320 265', '960', '795'),
    ('lion-eyes-detail', '830 335 160 185', '640', '740'),
]:
    detail_root = copy.deepcopy(root)
    detail_root.set('viewBox', viewbox)
    detail_root.set('width', width)
    detail_root.set('height', height)
    file = ROOT / f'review/{name}.svg'
    ET.ElementTree(detail_root).write(file, encoding='utf-8', xml_declaration=True)
    subprocess.run(['inkscape', str(file), '--export-type=png',
                    '--export-background=white',
                    f'--export-filename={ROOT}/review/{name}.png'],
                   check=True, capture_output=True)
