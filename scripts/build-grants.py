"""Extract PofBC's static federal disclosures from the pinned CanOpener grants release.

Run only for refreshes or a source-level check. The site needs neither Python nor a database.
See research/grants/README.md for the source, inclusion rule and portal checks.
"""
import argparse
from collections import Counter, defaultdict
from decimal import Decimal
import gzip
import hashlib
from itertools import groupby
import json
from pathlib import Path
import tempfile

import duckdb
import zstandard

ROOT = Path(__file__).resolve().parents[1]
SOURCE = json.loads((ROOT / 'research/grants/source.json').read_text(encoding='utf8'))
CODES = {name: code for code, name in SOURCE['departments'].items()}
PUBLIC = ROOT / 'public/grants'


def check(condition, message):
    if not condition:
        raise ValueError(message)


def unpack(piece, target):
    # The compressed release is the only accepted input. Never read a user's live database.
    with piece.open('rb') as source:
        digest = hashlib.file_digest(source, 'sha256').hexdigest()
        check(digest == SOURCE['piece']['sha256'], 'Wrong grants release or incomplete download')
        source.seek(0)
        with target.open('wb') as raw:
            zstandard.ZstdDecompressor().copy_stream(source, raw)


def records(connection):
    records, captured, last = connection.execute("""
        SELECT count(*), min(capture_date)::DATE, max(capture_date)::DATE
        FROM records WHERE source_id = 'grants' AND source_url = ? AND fetch_method = 'bulk_live'
    """, [SOURCE['dataset']]).fetchone()
    check(records == SOURCE['piece']['records'] and str(captured) == str(last) == SOURCE['captured'],
          'Unexpected population or capture date')

    # The federal portal identifies a disclosure by publisher and reference. CanOpener can
    # split one reference when an agreement number, business number or legal name changes.
    # Find the highest amendment nationally BEFORE checking its location and recipient type.
    connection.execute("""
        CREATE TEMP TABLE candidates AS
        WITH fields AS (
            SELECT record_id, source_ref AS ref, json_extract_string(extra,
                ['owner_org_title', 'recipient_country', 'recipient_province',
                 'recipient_type', 'amendment_number']) AS j
            FROM records WHERE source_id = 'grants'
        )
        SELECT record_id, ref, split_part(j[1], ' | ', 1) AS department,
               j[2] = 'CA' AND j[3] = 'BC' AND j[4] IN ('A','F','G','I','N','S') AS eligible,
               j[5]::INTEGER AS amendment
        FROM fields
    """)
    connection.execute("""
        CREATE TEMP TABLE selected AS
        SELECT department, ref, max(amendment) AS latest FROM candidates
        GROUP BY department, ref HAVING bool_or(eligible)
    """)
    expected, unique_refs, included = connection.execute("""
        SELECT count(*), count(DISTINCT (department, ref)), count(*) FILTER (WHERE eligible)
        FROM selected JOIN candidates USING (department, ref) WHERE amendment = latest
    """).fetchone()
    check(unique_refs == expected, 'Ambiguous highest amendment, review before publishing')
    print(f'{unique_refs:,} candidate references, {included:,} in scope at the highest amendment')
    cursor = connection.execute("""
        WITH chosen AS (
            SELECT department, ref FROM selected JOIN candidates USING (department, ref)
            WHERE amendment = latest AND eligible
        )
        SELECT department, ref, c.record_id, r.record_date, r.amount, r.currency,
               trim(m.entity_raw), r.title, r.extra
        FROM chosen JOIN candidates c USING (department, ref)
        JOIN records r USING (record_id)
        LEFT JOIN entity_mentions m ON m.record_id = c.record_id AND m.role = 'recipient'
        ORDER BY department, ref, c.amendment, c.record_id
    """)
    seen = 0
    for (department, ref), group in groupby(iter(cursor.fetchone, None), key=lambda row: row[:2]):
        seen += 1
        yield CODES[department], ref, list(group)
    check(seen == included, 'Not every qualifying reference was exported')


def cents(value):
    scaled = value * 100
    check(scaled == int(scaled), 'Fraction of a cent in source')
    return int(scaled)


def clean(text):
    return ' '.join((text or '').split())


def disclosure(group):
    history, ids = [], []
    for _, _, record_id, start, amount, currency, recipient, title, raw in group:
        extra = json.loads(raw, parse_float=Decimal)
        ids.append(record_id)
        for version in extra['amendment_history']:
            history.append([int(version['amendment_number']), version['amendment_date'],
                            version['agreement_start_date'], version['agreement_end_date'],
                            cents(version['agreement_value'])])
    # Once the highest version qualifies, keep the numeric history even if an earlier
    # entry had another location or no category. Only the current row supplies names.
    history.sort(key=lambda v: (v[0], v[1] or ''))
    check(len(set(ids)) == len(ids) and recipient, f'Missing or repeated recipient on {record_id}')
    check(history[-1] == [int(extra['amendment_number']), extra['amendment_date'], str(start),
                          extra['agreement_end_date'], cents(amount)], f'Check latest version of {record_id}')
    # Two publishers sometimes file the same version. The separate federal data check
    # must account for each repeated row and supplies the alternate publisher link.
    versions = [v for v, _ in groupby(history)]
    check(len({v[0] for v in versions}) == len(versions), f'Conflicting versions on {record_id}')
    # The connector appends the operating or legal name to its search title. Restore
    # separate fields. Normalize whitespace before comparing the legal name.
    recipient, title = clean(recipient), clean(title)
    if title.endswith(' — ' + recipient):
        title, operating = title.removesuffix(' — ' + recipient), ''
    else:
        title, separator, operating = title.rpartition(' — ')
        check(separator, f'Unexpected connector title on {record_id}')
    if title == '(untitled grant)':
        title = ''
    summary = {
        'recipient': recipient, 'city': clean(extra['recipient_city']).split('|')[0].strip(),
        'sector': extra['recipient_type'], 'kind': extra['agreement_type'], 'start': str(start),
        'cents': cents(amount), 'amendment': history[-1][0], 'agreement': clean(extra['agreement_number']),
        'title': title, 'program': clean(extra['program']),
    }
    if operating and operating.casefold() != recipient.casefold():
        summary['operating'] = operating
    # Make split histories searchable without putting individual IDs in the directory.
    if len(ids) > 1:
        summary['recordCount'] = len(ids)
    detail = {
        'ids': ids, 'history': versions, 'currency': currency,
        'description': clean(extra['description']), 'notes': clean(extra['additional_information']),
        'results': clean(extra['expected_results']),
    }
    if len(versions) < len(history):
        detail['repeated'] = len(history) - len(versions)
    return summary, detail


def write(name, data, verify):
    path = PUBLIC / (name + '.json.gzip')
    payload = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode('utf8')
    if verify:
        check(gzip.decompress(path.read_bytes()) == payload, f'Out of date: {path}')
    else:
        path.write_bytes(gzip.compress(payload, compresslevel=9, mtime=0))


def build(connection, verify):
    index, details = [], defaultdict(dict)
    totals = Counter()
    for code, ref, group in records(connection):
        summary, detail = disclosure(group)
        index.append({'department': code, 'ref': ref, **summary})
        details[code][ref] = detail
        totals['rows'] += len(group)
        totals['versions'] += len(detail['history'])
        totals['amended'] += summary['amendment'] > 0
    check(details.keys() == SOURCE['departments'].keys(), 'Check department coverage')
    starts = [row['start'] for row in index]
    check((min(starts), max(starts)) == (SOURCE['firstStart'], SOURCE['lastStart']),
          'Check start date range in research/grants/source.json')
    # The directory loads one index. Descriptions and reported versions travel separately.
    PUBLIC.mkdir(parents=True, exist_ok=True)
    for code, data in details.items():
        write(code, data, verify)
    write('index', index, verify)
    print(f"{len(index):,} references from {totals['rows']:,} records, {totals['versions']:,} versions, "
          f"{totals['amended']:,} with an amendment number above zero")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('piece', type=Path, help='Path to the published grants.duckdb.zst')
    parser.add_argument('--check', action='store_true', help='Compare the published data without writing')
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(dir=args.piece.resolve().parent) as directory:
        database = Path(directory) / 'release.duckdb'
        unpack(args.piece, database)
        with duckdb.connect(str(database), read_only=True, config={'enable_external_access': False}) as con:
            con.execute("SET TimeZone = 'UTC'; SET threads = 3; SET enable_progress_bar = false")
            build(con, args.check)


if __name__ == '__main__':
    main()
