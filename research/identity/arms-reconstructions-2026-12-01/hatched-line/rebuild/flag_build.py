#!/usr/bin/env python3
"""Hatched triangular flag fields and the exact crown from the linked SVG.

Only the Union Jack is revised. The crown's three original Bezier paths are
loaded from flag-crown-source.svg; no raster is read or traced by this builder.
"""
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
NS = "{http://www.w3.org/2000/svg}"
HATCH_PITCH = 10
HATCH_WIDTH = 4
FIELD_BORDER_WIDTH = 2.4
CROWN_WIDTH = 76
CROWN_CENTRE = (986, 914)
SOURCE_BOUNDS = (650.1186974908769, 524.02,
                 70.39605984166667, 57.77113911762626)

# Original counterchanged white saltire and cross margins, unchanged in shape.
SALTIRE_MARGINS = 'M831 831 L860 831 L945 874 L945 883 L923 883 Z M793 834 L799 834 L889 882 L873 882 Z M1027 874 L1107 831 L1118 831 L1027 882 Z M1062 883 L1158 831 L1177 831 L1177 838 L1090 883 Z M794 990 L877 946 L912 946 L813 997 L794 997 Z M849 997 L945 951 L945 957 L861 997 Z M1027 949 L1045 948 L1143 997 L1111 997 L1027 958 Z M1080 948 L1093 948 L1176 990 L1176 995 Z'
CROSS_MARGINS = 'M946 829 L958 829 L958 892 L791 892 L791 880 L946 880 Z M1014 829 L1027 829 L1027 880 L1183 880 L1183 892 L1014 892 Z M790 936 L958 936 L958 999 L946 999 L946 948 L790 948 Z M1014 936 L1184 936 L1184 948 L1027 948 L1027 999 L1014 999 Z'

# Only the eight triangular fields receive hatch openings. The central cross
# and the diagonal bands retain the black ground, as in the user's correction.
FIELD_TRIANGLES = [
    'M860 831 L946 831 L946 874 Z',
    'M793 834 L873 882 L793 882 Z',
    'M1027 831 L1107 831 L1027 874 Z',
    'M1090 883 L1177 838 L1177 883 Z',
    'M794 946 L877 946 L794 990 Z',
    'M861 997 L945 957 L945 997 Z',
    'M1093 948 L1176 948 L1176 990 Z',
    'M1027 958 L1111 997 L1027 997 Z',
]


def crown_elements():
    """Reuse the exact crown as three white shapes on the solid black cross."""
    x, y, w, h = SOURCE_BOUNDS
    scale = CROWN_WIDTH / w
    cx, cy = CROWN_CENTRE
    transform = (f'translate({cx} {cy}) scale({scale:.12f}) '
                 f'translate({-(x+w/2):.12f} {-(y+h/2):.12f})')
    source = ET.parse(ROOT / 'flag-crown-source.svg').getroot()
    original = source.find(f'{NS}g')
    paths = []
    for e in original:
        paths.append(f'<path id="{e.attrib["id"]}" d="{e.attrib["d"]}"/>')
    return (
        f'<g id="flag-crown-placement" transform="{transform}">'
        '<g id="flag-crown" fill="white" stroke="none">'
        + ''.join(paths) + '</g></g>'
    )


def flag_elements():
    """Return children for the existing union-flag layer."""
    hatching = ''.join(
        f'<path id="flag-hatch-{i:02d}" d="M{x} 823 V1002"/>'
        for i, x in enumerate(range(791, 1185, HATCH_PITCH), 1)
    )
    return [
        '<defs><clipPath id="flag-triangular-fields">'
        + ''.join(f'<path d="{d}"/>' for d in FIELD_TRIANGLES)
        + '</clipPath></defs>',
        '<rect id="flag-ground" x="788" y="823" width="397" '
        'height="179" fill="black"/>',
        '<g id="flag-vertical-hatching" fill="none" stroke="white" '
        'clip-path="url(#flag-triangular-fields)" '
        f'stroke-width="{HATCH_WIDTH}" stroke-linecap="butt">'
        + hatching + '</g>',
        '<g id="flag-field-borders" fill="none" stroke="black" '
        f'stroke-width="{FIELD_BORDER_WIDTH}" stroke-linejoin="round">'
        + ''.join(f'<path d="{d}"/>' for d in FIELD_TRIANGLES) + '</g>',
        f'<path id="flag-saltire-margins" d="{SALTIRE_MARGINS}" '
        'fill="white" stroke="none"/>',
        f'<path id="flag-cross-margins" d="{CROSS_MARGINS}" '
        'fill="white" stroke="none"/>',
        '<path id="flag-lower-boundary" d="M788 1001 L1185 1001" '
        'fill="none" stroke="black" stroke-width="8" '
        'stroke-linecap="round" stroke-linejoin="round"/>',
        crown_elements(),
    ]


if __name__ == '__main__':
    print('\n'.join(flag_elements()))
