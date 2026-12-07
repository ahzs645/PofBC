#!/usr/bin/env python3
"""Assemble the reviewed glyph masters into the six cover lettering groups.

The JSON files contain editable, cover-specific paths, not font program data.
No font installation or source-photo tracing is needed to reproduce this drawing.
"""
from pathlib import Path
import argparse,json,html
HERE=Path(__file__).resolve().parent
fmt=lambda v:f'{v:.3f}'.rstrip('0').rstrip('.') or '0'
def assemble():
    small=json.loads((HERE/'the-masters.json').read_text());title=json.loads((HERE/'title-masters.json').read_text());caption=json.loads((HERE/'caption-masters.json').read_text());placement=json.loads((HERE/'caption-placement.json').read_text())
    parts=['<g id="text-the" aria-label="The" fill="#ab4237" data-reconstruction="custom source-derived glyph masters"><title>The</title>']
    for ch in 'The':
        g=small[ch];x,y=g['position'];parts.append(f'<path id="the-custom-{ch}" data-glyph="{ch}" fill-rule="evenodd" transform="translate({x},{y})" d="{g["d"]}"/>')
    parts.append('</g>')
    obs=[(ch,o) for ch,m in title.items() for o in m['source_occurrences']]
    for lid,label in [('forest','FOREST'),('ranger','RANGER')]:
        parts.append(f'<g id="text-{lid}" fill="#a43e34" aria-label="{label}" data-reconstruction="source-derived shared glyph masters"><title>{label}</title>')
        for ch,o in sorted([o for o in obs if o[1]['line']==lid],key=lambda o:o[1]['index']):
            m=title[ch];l,t,r,b=o['bbox'];pad=m['padding'];sx=(r-l)/m['width'];sy=(b-t)/m['height']
            parts.append(f'<path id="title-{lid}-{o["index"]+1:02d}" data-glyph="{ch}" data-master="title-{ch}" fill-rule="evenodd" transform="translate({fmt(l-pad*sx)} {fmt(t-pad*sy)}) scale({sx:.6f} {sy:.6f})" d="{m["d"]}"/>')
        parts.append('</g>')
    for line in placement:
        lid=line['id'];label=html.escape(line['text']);parts.extend([f'<g id="text-{lid}" aria-label="{label}" fill="#292b1d" data-reconstruction="source-derived shared glyph masters">',f'<title>{label}</title>'])
        for o in line['glyphs']:
            ch=o['char'];m=caption[ch];x,y,r,b=o['bbox'];sx=(r-x)/m['width'];sy=(b-y)/m['height']
            parts.append(f'<path id="caption-{lid}-{o["index"]+1:02d}" data-glyph="{ch}" data-master="caption-{ord(ch):03d}" fill-rule="evenodd" transform="translate({x},{y}) scale({sx:.6f},{sy:.6f})" d="{m["d"]}"/>')
        parts.append('</g>')
    return '\n'.join(parts)+'\n'
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--output',type=Path,default=HERE.parent/'text-outlines.xml');args=parser.parse_args();args.output.write_text(assemble());print(args.output)
