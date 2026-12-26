"""Index the three columns of OIC 421/2026, Appendices B and C. Requires PyMuPDF."""
import argparse
from collections import defaultdict
import hashlib
import json
from pathlib import Path
import re
import unicodedata
import fitz

ROOT = Path(__file__).resolve().parents[1] / 'src/laws'
URL = 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/oic_cur/0421_2026'
DIGEST = '2f222e5e7579b950dcf91965c1e633d8afdec19ef81bdb103372afaca2219c6c'


def norm(s):
    return re.sub('[^a-z0-9]', '', unicodedata.normalize('NFKD', s).lower())


def table(pdf):
    if hashlib.sha256(pdf).hexdigest() != DIGEST:
        raise ValueError('Check the PDF edition and column layout against the source')
    with fitz.open(stream=pdf, filetype='pdf') as doc:
        for n in range(6, 48):
            appendix = 'B' if n <= 45 else 'C'
            act_end, details_end = (236, 433) if appendix == 'B' else (249, 419)
            words = doc[n - 1].get_text('words')
            anchors = [(y, int(t)) for x, y, _, _, t, *_ in words if x < 70 and t.isdigit()]
            for (start, item), stop in zip(anchors, [a[0] for a in anchors[1:]] + [720]):
                cells = [[], [], []]
                for x, y, _, _, word, *_ in words:
                    if start - 2 <= y < stop - 2 and x > 70:
                        column = 0 if x < act_end else 1 if x < details_end else 2
                        cells[column].append(word)
                title, details, minister = [' '.join(cell).replace('- ', '-') for cell in cells]
                # The PDF text layer substitutes a multiplication sign for the underlined g.
                title = title.replace('Nis×a’a', 'Nisg̱a’a')
                yield appendix, item, n, title, details, minister


def build(pdf):
    catalogue = json.loads((ROOT / 'catalogue.generated.json').read_text())
    acts = defaultdict(list)
    for key, name, shard, _, count, _ in catalogue['laws']:
        if shard.startswith('acts') and not key.startswith('sup'):
            acts[norm(name)].append((key, count))
    rows = []
    for appendix, item, page, title, scope, minister in table(pdf):
        candidates = acts[norm(title)]
        if title in ('Regulations Act, R.S.B.C. 1996, c. 402', 'Regulations Act, S.B.C. 2025, c. 33'):
            chapter = '96402' if '1996' in title else '25033'
            reason = 'citation'
        elif len(candidates) == 1:
            chapter, _ = candidates[0]
            reason = 'title'
        elif len(valid := [key for key, count in candidates if count]) == 1:
            chapter, reason = valid[0], 'single outline'
        else:
            chapter, reason = None, 'ambiguous' if candidates or title.endswith('[The]') and appendix == 'B' else 'unmatched'
        rows.append([appendix, item, page, chapter, title, minister, scope, reason])
    for appendix, count in [('B', 661), ('C', 25)]:
        if [r[1] for r in rows if r[0] == appendix] != list(range(1, count + 1)):
            raise ValueError(f'Incomplete item numbers in {appendix}')
    if len(set(r[5] for r in rows)) != 19 or sum(bool(r[6]) for r in rows) != 179:
        raise ValueError('Check the minister and scope columns')
    header = {'source': URL, 'date': '2026-11-20', 'notice': catalogue['notice']}
    dumps = lambda obj: json.dumps(obj, ensure_ascii=False, separators=(',', ':'))
    return dumps(header)[:-1] + ',"rows":[\n' + ',\n'.join(map(dumps, rows)) + '\n]}\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pdf', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    result = build(args.pdf.read_bytes())
    output = ROOT / 'administration.generated.json'
    if args.check:
        if output.read_text() != result:
            raise SystemExit('Stale administration index')
    else:
        output.write_text(result)
