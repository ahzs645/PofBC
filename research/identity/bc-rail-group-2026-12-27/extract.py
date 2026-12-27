"""Extract the BC Rail group's marks from BC Rail's own annual reports, as native vector paths.

    python3 research/identity/bc-rail-group-2026-12-27/extract.py PDF_DIR [--review DIR]

PDF_DIR holds the Legislative Library files as <bitstream uuid>.pdf. Each mark is cut from its page
with scripts/pdf_vector_region.py: the PDF's own paths and fills, nothing traced or recoloured.
--review writes each page region as the PDF renders it, for comparison with the SVG.
Needs PyMuPDF. Writes public/identity-collected/… and extraction.json beside this script.
"""
import hashlib
import json
import sys
from pathlib import Path

import pymupdf

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))
from pdf_vector_region import produce  # noqa: E402

REPORTS = {
    '1996': ('20eb8fe8-1fe9-4a60-b919-8f3aef0c913b', 274318),
    '1997': ('6c9a2ed4-c11a-4b6b-ac70-7aaf2a81c303', 274325),
    '2000': ('0093d2a2-4758-4d3e-af1d-08d93e973955', 274319),
    '2001': ('39c142b7-6710-4baf-8a65-cf9492e57345', 274326),
    '2002': ('4de2b9a9-b60a-4985-90e4-cf5a8548d94c', 274330),
    '2003': ('d2590e47-14cc-4c16-b8cb-d92105670063', 274323),
    '2004': ('fd3418e2-9fce-462b-9b58-6d1cf03f70b9', 274320),
}
RAIL, PROPERTIES = 'bc-railway-company', 'sub-bcr-properties'
# id: (body, report, page, region in PDF points, recipe extras). The 2000 page draws its foot row
# twice, the second over an orange ground that hides the first; only the second, visible set is kept.
MARKS = {
    'bc-rail-2001-blue': (RAIL, '2001', 4, [215, 80, 311, 101], {}),
    'bc-rail-1996-white': (RAIL, '1996', 2, [157, 751, 232, 768], {}),
    'bc-rail-1997-grey': (RAIL, '1997', 5, [181, 426, 265, 444], {}),
    'bcr-group-2001-blue': (RAIL, '2001', 2, [431, 736, 538, 782], {}),
    'bcr-group-1997-black': (RAIL, '1997', 2, [58, 49, 193, 107], {}),
    'bcr-group-1996-white': (RAIL, '1996', 2, [228, 349, 403, 424], {}),
    'bcr-marine-2001-blue': (RAIL, '2001', 4, [371, 80, 518, 102], {}),
    'bcr-marine-2000-white': (RAIL, '2000', 3, [445, 776, 542, 790],
                              {'excludeBoxes': [[440, 775, 545, 785.4], [440, 785.8, 536, 787.8]]}),
    'bcrc-2002-blue': (RAIL, '2002', 2, [334, 531, 457, 555], {}),
    'bcrc-2003-full-name': (RAIL, '2003', 2, [340, 500, 453, 536], {}),
    'bcrc-2004-cover-white': (RAIL, '2004', 2, [310, 90, 420, 146], {}),
    'british-columbia-railway-1996-white': (RAIL, '1996', 2, [71, 743, 147, 777], {}),
    'british-columbia-railway-1997-grey': (RAIL, '1997', 2, [54, 726, 129, 759], {}),
    'bcr-ventures-1996-white': (RAIL, '1996', 2, [503, 744, 565, 777], {}),
    'bcr-ventures-1997-grey': (RAIL, '1997', 2, [492, 726, 554, 759], {}),
    'westel-1996-white': (RAIL, '1996', 2, [240, 752, 325, 770], {}),
    'westel-1997-grey': (RAIL, '1997', 5, [468, 426, 558, 445], {}),
    'vancouver-wharves-1996-white': (RAIL, '1996', 2, [409, 751, 494, 771], {}),
    'vancouver-wharves-1997-grey': (RAIL, '1997', 5, [283, 425, 375, 446], {}),
    'bcr-properties-1996-white': (PROPERTIES, '1996', 2, [336, 744, 399, 777], {}),
    'bcr-properties-1997-grey': (PROPERTIES, '1997', 5, [387, 420, 450, 453], {}),
}


def main():
    pdfs = Path(sys.argv[1])
    review = Path(sys.argv[sys.argv.index('--review') + 1]) if '--review' in sys.argv else None
    documents, records = {}, {}
    for asset_id, (body, year, page, region, extra) in MARKS.items():
        bitstream, handle = REPORTS[year]
        path = pdfs / f'{bitstream}.pdf'
        if year not in documents:
            documents[year] = (pymupdf.open(path), hashlib.sha256(path.read_bytes()).hexdigest())
        document, pdf_sha = documents[year]
        data, box, counts = produce({'id': asset_id, 'page': page, 'region': region, **extra}, document)
        if counts['images'] or counts['text']:
            raise SystemExit(f'{asset_id}: not pure vector {counts}')
        file = f'identity-collected/{body}/{asset_id}.svg'
        (ROOT / 'public' / file).write_bytes(data)
        records[asset_id] = {
            'bodyId': body, 'file': file, 'report': year, 'handle': handle, 'bitstream': bitstream,
            'pdfSha256': pdf_sha, 'page': page, 'pdfBounds': box, **extra, 'counts': counts,
            'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data),
        }
        if review:
            review.mkdir(parents=True, exist_ok=True)
            x, y, w, h = box
            document[page - 1].get_pixmap(matrix=pymupdf.Matrix(8, 8), clip=pymupdf.Rect(x, y, x + w, y + h)).save(review / f'{asset_id}.page.png')
        print(asset_id, box, counts)
    (HERE / 'extraction.json').write_text(json.dumps(records, indent=2) + '\n')


main()
