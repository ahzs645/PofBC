#!/usr/bin/env python3
"""Check Hold That Match's actual D outlines and two-line clearance.

Usage: python audit_hold_drop_cap.py path/to/hold-that-match.svg --json report.json

This queries actual SVG bounds, independently of the builder and layout JSON.
The native archive D's connected ink occupies [411,1324,514,1431] (exclusive
right/bottom pixels). Mapping its black pixels through the retained registration
gives [182.9043,596.6466,227.8354,643.7269] on the working canvas. Fixed intervals
allow scan-edge uncertainty and clean curves while rejecting the earlier D that
was roughly 51 units wide.
"""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path
import xml.etree.ElementTree as ET
from audit_drop_caps import SVG, world_transform

SOURCE_INTERVALS = {
    'd_left': (181.5, 184.5), 'd_top': (595.0, 598.0),
    'd_right': (226.5, 229.5), 'd_bottom': (642.5, 645.5),
    'd_width': (43.0, 47.5),
    # Remeasured on the native archive: the y of you’re starts at 245.75 (17.9 from the D; the
    # stray dot before it is not a letter), and improperly at 189.75, 6.85 right of the D.
    'd_to_ont_gap': (3.0, 9.0), 'd_to_youre_gap': (15.0, 21.0),
    'd_top_below_ont_top': (1.0, 6.0),
    'd_bottom_to_second_baseline': (7.0, 12.0),
    'd_bottom_to_third_line_ink': (24.0, 32.0),
    'third_line_left_relative_to_d': (4.0, 10.0),
}


def audit(path):
    tree = ET.parse(path); root = tree.getroot()
    assert root.get('viewBox') == '0 0 1000 1830', 'Source intervals require the 1000 x 1830 canvas'
    assert not root.findall(f'.//{{{SVG}}}text'), 'Audit the actual outlined production SVG'
    nodes = {node.get('id'): node for node in root.iter() if node.get('id')}
    parents = {child: parent for parent in root.iter() for child in parent}
    opening = nodes['hm-opening']
    expected = {
        'hold-that-match-drop-cap': 'D',
        'hold-that-match-opening-1': 'ON’T throw away',
        'hold-that-match-opening-2': 'you’re in a forest area.',
        'hold-that-match-opening-3': 'improperly extinguished,',
        'hold-that-match-opening-4': 'thousands of dollars',
    }
    for identifier, start in expected.items():
        node = nodes[identifier]
        assert parents[node] is opening, f'{identifier} detached from the opening paragraph'
        assert node.get('aria-label', '').startswith(start), f'Unexpected transcription/order in {identifier}'
    assert nodes['hold-that-match-drop-cap'].get('aria-label') == 'D', 'Drop cap must be D alone'
    first_pieces = {}
    for index in range(1, 4):
        paths = list(nodes[f'hold-that-match-opening-{index}'].iter(f'{{{SVG}}}path'))
        assert paths, f'Opening line {index} contains no rendered paths'
        marker = f'audit-hold-first-{index}'
        paths[0].set('id', marker)
        first_pieces[index] = (marker, paths[0])
    with tempfile.TemporaryDirectory(prefix='pofbc-hold-dropcap-') as directory:
        temporary = Path(directory) / 'audit.svg'
        tree.write(temporary, encoding='utf-8', xml_declaration=True)
        completed = subprocess.run(['inkscape', str(temporary), '--query-all'], check=True, capture_output=True, text=True)
    boxes = {}
    for row in completed.stdout.splitlines():
        values = row.split(',')
        if len(values) != 5: continue
        x, y, width, height = map(float, values[1:])
        boxes[values[0]] = (x, y, x + width, y + height)
    d = boxes['hold-that-match-drop-cap']
    ont, youre, third = [boxes[first_pieces[index][0]] for index in range(1, 4)]
    matrix = world_transform(first_pieces[2][1], parents)
    assert abs(matrix[1]) < 1e-8, 'The clean second baseline must remain horizontal'
    measures = {
        'd_left': d[0], 'd_top': d[1], 'd_right': d[2], 'd_bottom': d[3],
        'd_width': d[2] - d[0], 'd_to_ont_gap': ont[0] - d[2],
        'd_to_youre_gap': youre[0] - d[2],
        'd_top_below_ont_top': d[1] - ont[1],
        'd_bottom_to_second_baseline': matrix[5] - d[3],
        'd_bottom_to_third_line_ink': third[1] - d[3],
        'third_line_left_relative_to_d': third[0] - d[0],
    }
    failures = [f'{name}: {measures[name]:.4f} outside source interval [{low}, {high}]'
                for name, (low, high) in SOURCE_INTERVALS.items() if not low <= measures[name] <= high]
    for index in range(1, 4):
        upper, lower = [boxes[f'hold-that-match-opening-{i}'] for i in (index, index + 1)]
        gap = lower[1] - upper[3]
        measures[f'line_{index}_to_{index+1}_ink_gap'] = gap
        if gap < 6.0:
            failures.append(f'Opening lines {index}/{index+1} have inadequate ink clearance: {gap:.4f}')
    return {
        'svg': str(path), 'units': 'working SVG units, 1000 x 1830 canvas',
        'method': 'Actual SVG bounds queried by Inkscape; source intervals independent of builder/layout/font metrics',
        'source_native_ink_box_exclusive': [411, 1324, 514, 1431],
        'source_registered_pixel_extrema': [182.9043, 596.6466, 227.8354, 643.7269],
        'grouping_and_transcription': 'passed',
        'measurements': {key: round(value, 4) for key, value in measures.items()},
        'source_intervals': SOURCE_INTERVALS, 'second_line_baseline': matrix[5],
        'result': 'failed' if failures else 'passed', 'failures': failures,
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('svg', type=Path); parser.add_argument('--json', type=Path)
    arguments = parser.parse_args(); result = audit(arguments.svg)
    output = json.dumps(result, indent=2) + '\n'
    if arguments.json: arguments.json.write_text(output)
    print(output)
    raise SystemExit(0 if result['result'] == 'passed' else 1)
