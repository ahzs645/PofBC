"""Recheck the archived poster at scan resolution with NumPy and OpenCV."""
import json
from pathlib import Path

import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
SCAN = HERE.parents[2] / 'src/posters/forest-service/firefinger.reference.jpg'


def ink(image):
    b, g, r = cv2.split(image.astype(np.float32))
    dark = (0.299*r + 0.587*g + 0.114*b < 155) & (r-g < 65) & (r < 180)
    red = (r-g > 87) & (g < 145)
    yellow = (b < 140) & (r > 198) & (g >= 145)
    return dark, red | yellow


def compare():
    scan = cv2.imread(str(SCAN))
    proof = cv2.imread(str(HERE / 'Firefinger.png'))
    assert scan.shape == (850, 575, 3) and proof.shape == (3400, 2300, 3)
    a, colour_a = ink(scan)
    b, colour_b = ink(cv2.resize(proof, (575, 850), interpolation=cv2.INTER_AREA))
    y, x = np.indices(a.shape)
    page = (x >= 3) & (x < 573) & (y >= 2) & (y < 848)
    headline = (y < 365) | ((x < 175) & (y < 445))
    footer = (y >= 730) & (y < 818)
    measurements = json.loads((HERE / 'overlap.json').read_text())['measurements']

    def check(name, region, left=a, right=b):
        intersection = np.count_nonzero(page & region & left & right)
        union = np.count_nonzero(page & region & (left | right))
        print(f'{name:18} {intersection:6d} / {union:6d}   {100*intersection/union:5.2f}%')
        expected = measurements[name]
        assert (intersection, union) == (expected['intersection'], expected['union']), name

    check('All ink', page, a | colour_a, b | colour_b)
    check('Headline', headline)
    check('Hand and flame', (y >= 245) & (y < 740), colour_a, colour_b)
    check('Cigarette', (y >= 365) & (y < 528) & ~headline)
    check('Be careful', (y >= 645) & (y < 730))
    check('Service name', footer & (x < 467))
    check('Oval seal', footer & (x >= 467))
    check('Print code', y >= 818)


if __name__ == '__main__':
    compare()
