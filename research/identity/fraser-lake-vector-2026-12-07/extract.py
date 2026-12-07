"""Extract only the 13 native letterhead paths. Pass the official source PDF and an output SVG."""
import argparse
import hashlib
from pathlib import Path
import sys
from xml.etree import ElementTree as ET
import fitz

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / 'scripts'))
from pdf_vector_region import TAG, drawn

PUBLISHED = {
    'bc5cc228d9d48089a000867f01ace27c5e9900b6496837f8f6bd1e49d4065d5a',
    'a64e75978d5beb789943faa247121cd94c673fbb63dc655c7e577d8d00394a45',
}


def extract(pdf: Path) -> bytes:
    data = pdf.read_bytes()
    if hashlib.sha256(data).hexdigest() not in PUBLISHED:
        raise ValueError("Source bytes differ from both verified Village PDFs")
    region = fitz.Rect(36, 42, 293, 70)
    with fitz.open(stream=data, filetype='pdf') as document:
        page = document[0]
        assert not any(region.intersects(fitz.Rect(image['bbox'])) for image in page.get_image_info())
        assert not page.get_text(clip=region).strip()
        rendered = ET.fromstring(page.get_svg_image(text_as_path=True))
        elements = [(node, box) for node, box, _ in drawn(rendered)
                    if node.tag == TAG('path') and box and region.contains(fitz.Rect(box))]
    assert len(elements) == 13
    bounds = fitz.Rect()
    for node, box in elements:
        bounds |= fitz.Rect(box)
    root = ET.Element(TAG('svg'), {'viewBox': ' '.join(f'{v:.3f}' for v in (
        bounds.x0, bounds.y0, bounds.width, bounds.height))})
    for node, _ in elements:
        assert set(node.attrib) <= {'d', 'transform', 'fill', 'fill-rule'}
        root.append(node)
    ET.indent(root)
    return ET.tostring(root, encoding='utf-8', xml_declaration=True) + b'\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pdf', type=Path)
    parser.add_argument('svg', type=Path)
    args = parser.parse_args()
    args.svg.write_bytes(extract(args.pdf))
