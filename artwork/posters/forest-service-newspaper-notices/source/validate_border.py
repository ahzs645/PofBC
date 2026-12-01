#!/usr/bin/env python3
"""Check the rendered mitre seams and retained ruling of the Paul Bunyan frame.

Run from any directory after source/build.py:
    python source/validate_border.py

The main regression check samples a narrow white corridor along each diagonal
join, and ink on both sides. The old overlapping square corner fails that test;
an accidentally erased corner also fails. Structural checks complement the
rendered result. No SVG is changed. The JSON report records the inspected hash.
"""
from argparse import ArgumentParser
from copy import deepcopy
import hashlib
import json
from pathlib import Path
from statistics import median
import xml.etree.ElementTree as ET

import fitz
import numpy as np

PACKAGE = Path(__file__).resolve().parents[1]
REPO = PACKAGE.parents[2]
DEFAULT_SVG = REPO / 'src/posters/forest-service/paul-bunyan.svg'
SVG = 'http://www.w3.org/2000/svg'

# Frozen from the previous rectangular frame, excluding corner regions.
# This is an independent geometry snapshot, not imported generator parameters.
# Coordinates are quantized to 0.001 working units to ignore SVG formatting noise.
# It detects a pitch/length/weight/position change to otherwise regular marks.
STRAIGHT_PATTERN_COUNT = 794
STRAIGHT_PATTERN_SHA256 = '6b3e8ef799b68a3e231c6500e0a8b8e84d43dd4b15ad0efa0f7c74bde00f0b8c'


def tag(node):
    return node.tag.rsplit('}', 1)[-1]


def rect_values(node):
    return tuple(float(node.get(key, 0)) for key in ['x', 'y', 'width', 'height'])


def derive_bands(rectangles):
    vertical = [r for r in rectangles if r[3] > r[2]]
    horizontal = [r for r in rectangles if r[2] > r[3]]
    if not vertical or not horizontal:
        raise ValueError('Both horizontal and vertical straight marks are required.')
    band = median([r[3] for r in vertical] + [r[2] for r in horizontal])
    return {
        'band_width': band,
        'outer': [min(r[0] for r in horizontal), min(r[1] for r in vertical),
                  max(r[0]+r[2] for r in horizontal), max(r[1]+r[3] for r in vertical)],
        'hatch_width': median([r[2] for r in vertical] + [r[3] for r in horizontal]),
    }


def straight_signature(rectangles, bands):
    left, top, right, bottom = bands['outer']
    band = bands['band_width']
    rows = []
    for x, y, w, h in rectangles:
        away = ((h > w and left+2*band < x+w/2 < right-2*band)
                or (w > h and top+2*band < y+h/2 < bottom-2*band))
        if away:
            rows.append([int(np.floor(v*1000+0.5)) for v in [x, y, w, h]])
    rows.sort()
    digest = hashlib.sha256(json.dumps(rows, separators=(',', ':')).encode()).hexdigest()
    return {'count': len(rows), 'sha256': digest,
            'matches_previous_frame': len(rows) == STRAIGHT_PATTERN_COUNT and digest == STRAIGHT_PATTERN_SHA256}


def polygon_checks(polygons, bands):
    left, top, right, bottom = bands['outer']
    band = bands['band_width']
    strips = [(left, top, right, top+band), (left, bottom-band, right, bottom),
              (left, top, left+band, bottom), (right-band, top, right, bottom)]
    corner_boxes = {
        'TL': (left, top, left+2*band, top+2*band),
        'TR': (right-2*band, top, right, top+2*band),
        'BL': (left, bottom-2*band, left+2*band, bottom),
        'BR': (right-2*band, bottom-2*band, right, bottom),
    }
    counts = {key: 0 for key in corner_boxes}
    problems = []
    tolerance = 2e-5

    def contained(points, box):
        return all(box[0]-tolerance <= x <= box[2]+tolerance
                   and box[1]-tolerance <= y <= box[3]+tolerance for x, y in points)

    for polygon in polygons:
        identifier = polygon.get('id', '(unnamed polygon)')
        try:
            points = [tuple(map(float, item.split(','))) for item in polygon.get('points', '').split()]
            if len(points) < 3 or any(len(p) != 2 for p in points):
                raise ValueError('at least three two-coordinate vertices are required')
            cross = []
            for a, b, c in zip(points, points[1:]+points[:1], points[2:]+points[:2]):
                cross.append((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))
            area = abs(sum(a[0]*b[1]-a[1]*b[0] for a, b in zip(points, points[1:]+points[:1])))/2
            if area <= 1e-6 or (min(cross) < -tolerance and max(cross) > tolerance):
                raise ValueError('degenerate or non-convex terminal polygon')
            if not any(contained(points, strip) for strip in strips):
                raise ValueError('polygon extends outside its hatch band')
            corners = [key for key, box in corner_boxes.items() if contained(points, box)]
            if len(corners) != 1:
                raise ValueError('partial mark is not confined to one corner')
            counts[corners[0]] += 1
        except (ValueError, TypeError) as error:
            problems.append(f'{identifier}: {error}')
    # SVG polygon elements are intrinsically closed; a repeated first vertex is
    # unnecessary. An open SVG path is not accepted as a substitute here.
    return {'intrinsically_closed_svg_polygons': True, 'count': len(polygons),
            'per_corner': counts, 'problems': problems,
            'passed': bool(polygons) and not problems and all(counts.values())}


def render_seams(border, viewbox, bands, scale=8):
    x, y, width, height = viewbox
    page = ET.Element(f'{{{SVG}}}svg', {'viewBox': ' '.join(map(str, viewbox)),
                      'width': f'{width}pt', 'height': f'{height}pt'})
    ET.SubElement(page, f'{{{SVG}}}rect', {'x': str(x), 'y': str(y), 'width': str(width),
                                          'height': str(height), 'fill': '#ffffff'})
    page.append(deepcopy(border))
    document = fitz.open(stream=ET.tostring(page), filetype='svg')
    left, top, right, bottom = bands['outer']
    band = bands['band_width']
    corners = {
        'TL': ((left, top), (left+band, top+band)),
        'TR': ((right, top), (right-band, top+band)),
        'BL': ((left, bottom), (left+band, bottom-band)),
        'BR': ((right, bottom), (right-band, bottom-band)),
    }
    results = {}
    for name, (outer, inner) in corners.items():
        start = np.asarray(outer, dtype=float)
        direction = np.asarray(inner, dtype=float)-start
        length = float(np.linalg.norm(direction))
        unit = direction/length
        normal = np.array([-unit[1], unit[0]])
        margin = 0.7*band
        box = fitz.Rect(min(outer[0], inner[0])-margin, min(outer[1], inner[1])-margin,
                        max(outer[0], inner[0])+margin, max(outer[1], inner[1])+margin)
        pixmap = document[0].get_pixmap(matrix=fitz.Matrix(scale, scale), clip=box, alpha=False)
        pixels = np.frombuffer(pixmap.samples, dtype=np.uint8).reshape(pixmap.height, pixmap.width, pixmap.n)
        luminance = pixels[:, :, :3].mean(axis=2)
        yy, xx = np.indices(luminance.shape)
        dx = (xx+pixmap.x+0.5)/scale-start[0]
        dy = (yy+pixmap.y+0.5)/scale-start[1]
        along = (dx*unit[0]+dy*unit[1])/length
        across = dx*normal[0]+dy*normal[1]
        central = (along >= 0.12) & (along <= 0.88)
        ink = luminance < 245
        corridor = central & (np.abs(across) <= 0.06*band)
        dark_fraction = float(ink[corridor].mean()) if corridor.any() else 1.0
        adjacent = []
        for sign in [-1, 1]:
            sample = central & (np.abs(across-sign*0.25*band) <= 0.05*band)
            adjacent.append(float(ink[sample].mean()) if sample.any() else 0.0)
        clear_width = 0.0
        for candidate in np.linspace(0.05*band, 0.35*band, 61):
            sample = central & (np.abs(across) <= candidate/2)
            if sample.any() and float(ink[sample].mean()) <= 0.02:
                clear_width = float(candidate)
        passed = int(corridor.sum()) >= 100 and dark_fraction <= 0.02 and min(adjacent) >= 0.10
        results[name] = {
            'sample_count': int(corridor.sum()),
            'required_clear_corridor_width': round(0.12*band, 4),
            'corridor_dark_fraction': round(dark_fraction, 6),
            'adjacent_ink_fractions': [round(value, 6) for value in adjacent],
            'rendered_clear_width_estimate': round(clear_width, 4),
            'passed': passed,
        }
    document.close()
    return results


def validate(path, border_id):
    data = path.read_bytes()
    root = ET.fromstring(data)
    border = next((node for node in root.iter() if node.get('id') == border_id), None)
    if border is None:
        raise ValueError(f'Missing border group {border_id!r}. Rebuild the SVG first.')
    ids = [node.get('id') for node in root.iter() if node.get('id')]
    unsafe = [tag(node) for node in border.iter() if tag(node) not in {'g', 'rect', 'polygon'}]
    unsafe_attributes = [f'{node.get("id", tag(node))}: {key}'
                         for node in border.iter() for key in ['clip-path', 'mask']
                         if node.get(key) not in [None, 'none']]
    unsafe_attributes += [f'{node.get("id", tag(node))}: style contains clip or mask'
                          for node in border.iter()
                          if 'clip-path' in node.get('style', '') or 'mask:' in node.get('style', '')]
    # The heraldic component elsewhere may legitimately use clips. This check
    # concerns only the frame, whose terminal geometry must be directly editable.
    rectangles = [rect_values(node) for node in border.iter() if tag(node) == 'rect']
    polygons = [node for node in border.iter() if tag(node) == 'polygon']
    bands = derive_bands(rectangles)
    signature = straight_signature(rectangles, bands)
    terminal = polygon_checks(polygons, bands)
    seams = render_seams(border, [float(v) for v in root.get('viewBox').split()], bands)
    checks = {
        'document_ids_unique': len(ids) == len(set(ids)),
        'border_has_direct_geometry_only': not unsafe and not unsafe_attributes,
        'rectangles_have_positive_dimensions': all(w > 0 and h > 0 for _, _, w, h in rectangles),
        'terminal_polygons_valid': terminal['passed'],
        'straight_marks_match_previous_frame': signature['matches_previous_frame'],
        'all_four_rendered_seams_clear_with_adjacent_ink': all(row['passed'] for row in seams.values()),
    }
    try:
        displayed_path = str(path.relative_to(REPO))
    except ValueError:
        displayed_path = path.name
    return {
        'svg': displayed_path, 'svg_sha256': hashlib.sha256(data).hexdigest(),
        'border_id': border_id, 'passed': all(checks.values()), 'checks': checks,
        'derived_geometry': bands, 'straight_mark_snapshot': signature,
        'terminal_polygons': terminal, 'rendered_corners': seams, 'unexpected_border_elements': unsafe,
        'unexpected_border_attributes': unsafe_attributes,
        'method': 'Rendered at 8×. Sample a diagonal corridor of width 12% of inferred band width over the middle 76% of the join; require at most 2% dark samples and at least 10% ink in adjacent strips on both sides.',
        'limits': 'This validates the clean mitred construction and preservation of prior straight ruling. It does not assert pixel identity with damaged archival corners.',
    }


def negative_control(path):
    """Verify that the same rendered test rejects the frozen prior corner bug."""
    data = path.read_bytes()
    root = ET.fromstring(data)
    border = next(node for node in root.iter() if node.get('id') == 'legacy-corners')
    rectangles = [rect_values(node) for node in border.iter() if tag(node) == 'rect']
    corners = render_seams(border, [float(v) for v in root.get('viewBox').split()], derive_bands(rectangles))
    return {
        'fixture': str(path.relative_to(PACKAGE)),
        'svg_sha256': hashlib.sha256(data).hexdigest(),
        'purpose': 'Frozen square-overlap corners from the previous frame; straight interior marks omitted.',
        'all_four_legacy_seams_rejected': all(not value['passed'] for value in corners.values()),
        'rendered_corners': corners,
    }


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--svg', type=Path, default=DEFAULT_SVG)
    parser.add_argument('--border-id', default='pb-border')
    parser.add_argument('--report', type=Path, default=PACKAGE/'source/border-validation.json')
    args = parser.parse_args()
    result = validate(args.svg.resolve(), args.border_id)
    control = negative_control(PACKAGE/'source/fixtures/paul-border-legacy-corners.svg')
    result['negative_reference'] = control
    result['checks']['previous_square_overlap_is_rejected'] = control['all_four_legacy_seams_rejected']
    result['passed'] = all(result['checks'].values())
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(result, indent=2)+'\n')
    print(json.dumps({'passed': result['passed'], 'checks': result['checks'],
                      'report': str(args.report), 'corners': result['rendered_corners']}, indent=2))
    raise SystemExit(0 if result['passed'] else 1)


if __name__ == '__main__':
    main()
