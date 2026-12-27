"""Extract the BC Liquor Stores badges from the two TASTE publication PDFs."""
from pathlib import Path
import sys

from import_guide_components import extract, SOURCES, OUTPUT, sha256, fitz


def build(spring, fall):
    SOURCES.update({
        'spring-2007': '54e6ed91bbb9813cf29788157119e3915ab673580525eb10c7f6945330aecae9',
        'fall-2008': '4ef057afa5ab9f934c479261c355b2beb1113f51f93e5c2084c1fa52a74aa305',
    })
    OUTPUT.mkdir(exist_ok=True)
    assert sha256(spring.read_bytes()).hexdigest() == SOURCES['spring-2007']
    assert sha256(fall.read_bytes()).hexdigest() == SOURCES['fall-2008']
    with fitz.open(spring) as pdf:
        # Sh7 uses a Coons patch mesh. Substitute only that field, keeping
        # the six ordinary axial gradients for the letters and fruit.
        extract('vqa-2007', pdf, 'spring-2007', 3, [53, 260, 66, 273], (15, 1, 1, 0),
                shades=['Sh8', 'Sh9', 'Sh10', 'Sh11'], fields=True)
    with fitz.open(fall) as pdf:
        extract('vqa-2008', pdf, 'fall-2008', 4, [26, 172, 40, 186], (12, 1, 1, 0), fields=True)


if __name__ == '__main__':
    build(*map(Path, sys.argv[1:]))
