#!/usr/bin/env python3
"""Check Paul Bunyan's rendered drop-cap relationships against source-derived ranges.

Usage:
  python audit_drop_caps.py path/to/paul-bunyan.svg --json result.json

Requires Inkscape on PATH. This reads the actual outlined SVG; it does not import
the artwork builder, its layout numbers or its font-metric calculation. Temporary
IDs are assigned in a disposable copy to query the first text pieces. Production
files are never changed.

Reference: the archive's native 300 dpi crop and its rectification to a 1000 x
1810 working canvas. H's rectified ink box is approximately [140,605,188,653].
The source places AD about 1-3 units to its right, lore about 14 units to its
right, and the second baseline about 9-11 units below H. The ranges below allow
scan-edge uncertainty, clean contours, and the intended font refinement.
"""
import argparse
import json
import math
import re
import subprocess
import tempfile
from pathlib import Path
import xml.etree.ElementTree as ET

SVG = 'http://www.w3.org/2000/svg'
ET.register_namespace('', SVG)
SOURCE_INTERVALS = {
    'h_left': (138.0, 142.0),
    'h_top': (603.0, 608.0),
    'h_right': (185.0, 190.0),
    'h_bottom': (651.0, 656.0),
    'h_to_ad_gap': (0.75, 6.0),
    'h_to_lore_gap': (10.0, 20.0),
    'h_top_below_ad_top': (-1.0, 6.0),
    'h_bottom_to_second_baseline': (7.0, 14.0),
    'h_bottom_to_third_line_ink': (22.0, 35.0),
    'third_line_left_relative_to_h': (-3.0, 3.0),
    'h_to_ad_height_ratio': (2.0, 2.7),
}


def product(a, b):
    return (
        a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1],
        a[0]*b[2]+a[2]*b[3], a[1]*b[2]+a[3]*b[3],
        a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5],
    )


def transform(value):
    result = (1, 0, 0, 1, 0, 0)
    for command, arguments in re.findall(r'([A-Za-z]+)\s*\(([^)]*)\)', value):
        v = [float(x) for x in re.findall(r'[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?', arguments)]
        if command == 'matrix' and len(v) == 6:
            own = tuple(v)
        elif command == 'translate':
            own = (1, 0, 0, 1, v[0], v[1] if len(v) > 1 else 0)
        elif command == 'scale':
            own = (v[0], 0, 0, v[1] if len(v) > 1 else v[0], 0, 0)
        elif command == 'rotate':
            a = math.radians(v[0]); c, s = math.cos(a), math.sin(a)
            own = (c, s, -s, c, 0, 0)
            if len(v) == 3:
                own = product(product((1,0,0,1,v[1],v[2]), own), (1,0,0,1,-v[1],-v[2]))
        else:
            raise AssertionError(f'Unexpected transform in the audited type: {command}')
        result = product(result, own)
    return result


def world_transform(node, parents):
    chain = []
    while node is not None:
        chain.append(node)
        node = parents.get(node)
    result = (1, 0, 0, 1, 0, 0)
    for node in reversed(chain):
        result = product(result, transform(node.get('transform', '')))
    return result


def audit(path):
    tree = ET.parse(path); root = tree.getroot()
    assert root.get('viewBox') == '0 0 1000 1810', 'Source intervals require the 1000 x 1810 working canvas'
    assert not root.findall(f'.//{{{SVG}}}text'), 'Audit the outlined production SVG, not a font-dependent rendering'
    nodes = {node.get('id'): node for node in root.iter() if node.get('id')}
    parents = {child: parent for parent in root.iter() for child in parent}
    opening = nodes['pb-opening']
    expected = {
        'paul-bunyan-drop-cap': 'H',
        'paul-bunyan-opening-1': 'AD Paul Bunyan,',
        'paul-bunyan-opening-2': 'lore, written',
        'paul-bunyan-opening-3': 'language in asking',
        'paul-bunyan-opening-4': 'guard against forest fires.',
    }
    for identifier, start in expected.items():
        node = nodes[identifier]
        assert parents[node] is opening, f'{identifier} detached from the opening paragraph'
        assert node.get('aria-label', '').startswith(start), f'Unexpected transcription/order in {identifier}'
    assert nodes['paul-bunyan-drop-cap'].get('aria-label') == 'H', 'Drop cap must be H alone'

    first_pieces = {}
    for suffix in ['opening-1', 'opening-2', 'opening-3']:
        group = nodes[f'paul-bunyan-{suffix}']
        paths = list(group.iter(f'{{{SVG}}}path'))
        assert paths, f'{suffix} contains no rendered path'
        first = paths[0]
        marker = f'audit-paul-first-{suffix}'
        first.set('id', marker)
        first_pieces[suffix] = (marker, first)

    with tempfile.TemporaryDirectory(prefix='pofbc-dropcap-audit-') as directory:
        temporary = Path(directory) / 'audit.svg'
        tree.write(temporary, encoding='utf-8', xml_declaration=True)
        completed = subprocess.run(['inkscape', str(temporary), '--query-all'], check=True, capture_output=True, text=True)
    boxes = {}
    for row in completed.stdout.splitlines():
        values = row.split(',')
        if len(values) != 5:
            continue
        identifier = values[0]
        x,y,w,h = map(float, values[1:])
        boxes[identifier] = (x, y, x+w, y+h)
    h = boxes['paul-bunyan-drop-cap']
    ad = boxes[first_pieces['opening-1'][0]]
    lore = boxes[first_pieces['opening-2'][0]]
    third = boxes[first_pieces['opening-3'][0]]
    second_matrix = world_transform(first_pieces['opening-2'][1], parents)
    assert abs(second_matrix[1]) < 1e-8, 'The clean second baseline must remain horizontal'
    second_baseline = second_matrix[5]
    measures = {
        'h_left': h[0], 'h_top': h[1], 'h_right': h[2], 'h_bottom': h[3],
        'h_to_ad_gap': ad[0]-h[2],
        'h_to_lore_gap': lore[0]-h[2],
        'h_top_below_ad_top': h[1]-ad[1],
        'h_bottom_to_second_baseline': second_baseline-h[3],
        'h_bottom_to_third_line_ink': third[1]-h[3],
        'third_line_left_relative_to_h': third[0]-h[0],
        'h_to_ad_height_ratio': (h[3]-h[1])/(ad[3]-ad[1]),
    }
    failures = [f'{name}: {measures[name]:.4f} outside source interval [{low}, {high}]'
                for name,(low,high) in SOURCE_INTERVALS.items() if not low <= measures[name] <= high]
    for index in range(1, 4):
        upper = boxes[f'paul-bunyan-opening-{index}']
        lower = boxes[f'paul-bunyan-opening-{index+1}']
        gap = lower[1]-upper[3]
        measures[f'line_{index}_to_{index+1}_ink_gap'] = gap
        if gap < 6:
            failures.append(f'Opening lines {index}/{index+1} have inadequate ink clearance: {gap:.4f}')
    result = {
        'svg': str(path), 'units': 'working SVG units, 1000 x 1810 canvas',
        'method': 'Actual SVG bounds queried by Inkscape; source intervals independent of builder/layout/font metrics',
        'grouping_and_transcription': 'passed',
        'measurements': {key:round(value,4) for key,value in measures.items()},
        'source_intervals': SOURCE_INTERVALS,
        'second_line_baseline': second_baseline,
        'result': 'failed' if failures else 'passed', 'failures': failures,
    }
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('svg', type=Path)
    parser.add_argument('--json', type=Path)
    arguments = parser.parse_args()
    result = audit(arguments.svg)
    output = json.dumps(result, indent=2) + '\n'
    if arguments.json:
        arguments.json.write_text(output)
    print(output)
    raise SystemExit(0 if result['result'] == 'passed' else 1)
