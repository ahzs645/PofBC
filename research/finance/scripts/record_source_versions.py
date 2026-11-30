"""Record, and check, the exact version of every official file the finance research reads.

Usage (from the repository root):

    python3 -I research/finance/scripts/record_source_versions.py research/finance            # record
    python3 -I research/finance/scripts/record_source_versions.py research/finance --check    # verify
    python3 -I research/finance/scripts/record_source_versions.py research/finance --archive  # look up captures
    python3 -I research/finance/scripts/record_source_versions.py research/finance --verified KEY=FILE ...

An official file can change after it is read: a catalogue CSV re-issued, a PDF replaced at the same
URL. A row's evidence link then points at a different file. So each file is recorded in
`source-versions.csv` by its SHA-256 and size, with the day it was read, and, where one exists, a
captured copy (`archive_url`) that serves the same bytes, so the version read stays recoverable.

Sources:
  transfers      the 20 Government Transfers CSVs (cache/transfers/, transfers_common.FILES)
  crf-suppliers  the 20 Other Supplier Payments files (cache/crf-suppliers/, build_crf_suppliers.FILES)
  suppliers      each document in suppliers/index.csv, fetched to cache/source-versions/ when it is not
                 cached. Where the schedule's note recorded a shortened hash ("sha256 2856aa86...d71a44")
                 the file must agree with it, or the run stops: the file now served is not the one read.

Recording keeps the `retrieved` day and `archive_url` of a file whose hash is unchanged, so only a
changed or new file gets today's date. --check writes nothing: it recomputes every cached file's hash
and exits 1 if one differs from the record (a changed official file) or a recorded file is uncached
(reported, not a failure). The raw files themselves stay in the gitignored cache.
"""

import csv
import datetime
import hashlib
import os
import re
import sys
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import transfers_common as t  # noqa: E402
import build_crf_suppliers as crf  # noqa: E402

COLUMNS = ['source', 'key', 'url', 'retrieved', 'bytes', 'sha256', 'archive_url', 'archive_status', 'note']
# archive_status: `same` (the capture's bytes were fetched and hash to sha256), `different` (they do
# not: the capture is another version), `unverified` (a capture exists, its bytes not yet compared),
# `none` (the Internet Archive holds no capture), blank (not looked up).
ARCHIVE_STATES = {'', 'same', 'different', 'unverified', 'none'}
AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'
SHORT = re.compile(r'sha256 ([0-9a-f]{6,})\.\.\.([0-9a-f]{4,})')


def lookup_capture(url):
    """The Internet Archive's closest capture of a URL (the availability API on archive.org; a capture
    page on web.archive.org), or None when it holds none."""
    import json
    import urllib.parse
    query = 'https://archive.org/wayback/available?url=' + urllib.parse.quote(url.split('://', 1)[-1], safe='/:?=&')
    request = urllib.request.Request(query, headers={'User-Agent': 'pofbc-source-versions'})
    with urllib.request.urlopen(request, timeout=60) as response:
        found = json.load(response).get('archived_snapshots', {}).get('closest')
    if not found or found.get('status') != '200' or not found.get('available'):
        return None
    return f'https://web.archive.org/web/{found["timestamp"]}/{url}'


def archive_pass(rows, pause=4.0):
    """Look up a capture for every row without one, slowly (the API refuses bursts). A row found to
    have none is looked up again each time, so a capture made since is found."""
    import time
    for row in rows:
        if row['archive_url']:
            continue
        for attempt in range(4):
            try:
                capture = lookup_capture(row['url'])
                break
            except Exception as error:  # 429 and resets: wait longer and try again
                print(f'{row["source"]} {row["key"]}: {error}; retrying', file=sys.stderr)
                time.sleep(pause * (attempt + 2) * 3)
        else:
            continue
        row['archive_url'] = capture or ''
        row['archive_status'] = 'unverified' if capture else 'none'
        print(f'{row["source"]} {row["key"]}: {row["archive_status"]} {row["archive_url"]}', file=sys.stderr)
        time.sleep(pause)


def digest(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for block in iter(lambda: f.read(1 << 20), b''):
            h.update(block)
    return h.hexdigest(), os.path.getsize(path)


def fetch(url, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    request = urllib.request.Request(url, headers={'User-Agent': AGENT})
    with urllib.request.urlopen(request, timeout=120) as response, open(path, 'wb') as f:
        f.write(response.read())


def entries(finance, fetch_missing):
    """Every source file: (source, key, url, cached path or None, note)."""
    cache = os.path.join(finance, 'cache')
    for fye in sorted(t.FILES):
        path = os.path.join(cache, 'transfers', os.path.basename(t.FILES[fye]))
        yield ('transfers', str(fye), t.url_of(fye), path if os.path.exists(path) else None, '')
    for fye in sorted(crf.FILES):
        path = os.path.join(cache, 'crf-suppliers', os.path.basename(crf.FILES[fye]))
        yield ('crf-suppliers', str(fye), crf.url_of(fye), path if os.path.exists(path) else None, '')
    seen = set()
    with open(os.path.join(finance, 'suppliers', 'index.csv'), newline='') as f:
        rows = list(csv.DictReader(f))
    for row in rows:
        url = row['document_url']
        if url in seen:  # a SOFI with a supplier and a grants schedule is one document
            continue
        seen.add(url)
        key = f'{row["payer_id"]}/{row["period_label"]}'
        path = os.path.join(cache, 'source-versions', row['payer_id'], f'{row["period_label"]}.pdf')
        if not os.path.exists(path) and fetch_missing:
            try:
                fetch(url, path)
            except Exception as error:  # a server that refuses scripts: recorded as not cached
                print(f'{key}: could not fetch ({error})', file=sys.stderr)
        notes = ' '.join(r['note'] for r in rows if r['document_url'] == url)
        short = SHORT.search(notes)
        yield ('suppliers', key, url, path if os.path.exists(path) else None, f'{short.group(1)}...{short.group(2)}' if short else '')


def read_recorded(out):
    if not os.path.exists(out):
        return {}
    with open(out, newline='') as f:
        reader = csv.DictReader(f)
        rows = list(reader)
        fields = reader.fieldnames
    if fields == [c for c in COLUMNS if c != 'archive_status']:  # written before archive_status existed
        for r in rows:
            r['archive_status'] = 'same' if r['archive_url'].startswith('https://web.archive.org/') and r['sha256'] else ''
    elif fields != COLUMNS:
        raise SystemExit(f'{out}: the header must be {",".join(COLUMNS)}')
    for r in rows:
        if r['archive_status'] not in ARCHIVE_STATES:
            raise SystemExit(f'{out}: {r["source"]} {r["key"]} archive_status {r["archive_status"]!r}')
    return {(r['source'], r['key']): r for r in rows}


def write(out, rows):
    with open(out, 'w', newline='') as f:
        w = csv.DictWriter(f, COLUMNS, lineterminator='\n')
        w.writeheader()
        w.writerows(sorted(rows, key=lambda r: (r['source'], r['key'])))


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--') and '=' not in a]
    check = '--check' in sys.argv
    finance = args[0]
    out = os.path.join(finance, 'source-versions.csv')
    recorded = read_recorded(out)
    if '--archive' in sys.argv:
        rows = list(recorded.values())
        archive_pass(rows)
        write(out, rows)
        return
    if '--verified' in sys.argv:
        # KEY=FILE: a capture's bytes, fetched by other means (web.archive.org refuses some networks),
        # compared with the record. KEY is source/key, e.g. suppliers/northern-health/2019-20.
        for pair in [a for a in sys.argv[1:] if '=' in a]:
            key, path = pair.split('=', 1)
            source, rest = key.split('/', 1)
            row = recorded.get((source, rest)) or sys.exit(f'{key}: not recorded')
            sha, size = digest(path)
            if row['sha256']:
                row['archive_status'] = 'same' if sha == row['sha256'] else 'different'
            else:  # a file read only from its capture: the capture's bytes are the version, if the note agrees
                short = SHORT.search(row['note'])
                if short and not (sha.startswith(short.group(1)) and sha.endswith(short.group(2))):
                    sys.exit(f'{key}: the capture ({sha[:8]}...{sha[-6:]}) is not the file read (sha256 {short.group(1)}...{short.group(2)})')
                row.update({'sha256': sha, 'bytes': str(size), 'retrieved': datetime.date.today().isoformat(), 'archive_status': 'same',
                            'note': f'Read from its Internet Archive capture, which is the version read{f" (agrees with the note’s sha256 {short.group(1)}...{short.group(2)})" if short else ""}.'})
            print(f'{key}: {row["archive_status"]}', file=sys.stderr)
        write(out, recorded.values())
        return
    today = datetime.date.today().isoformat()
    rows, changed, uncached, failed = [], [], [], []
    for source, key, url, path, short in entries(finance, fetch_missing=not check):
        before = recorded.get((source, key))
        if path is None:
            uncached.append(f'{source} {key}')
            # Not fetched here (a server refusing scripts, an archive refusing too many requests): kept
            # as recorded, or listed with what the schedule's note records.
            rows.append(before or {'source': source, 'key': key, 'url': url, 'retrieved': '', 'bytes': '', 'sha256': '',
                                   'archive_url': url if url.startswith('https://web.archive.org/') else '', 'archive_status': 'unverified' if url.startswith('https://web.archive.org/') else '',
                                   'note': f'Not fetched when the versions were recorded; the schedule note records sha256 {short}.' if short else 'Not fetched when the versions were recorded.'})
            continue
        sha, size = digest(path)
        if short:
            head, tail = short.split('...')
            if not (sha.startswith(head) and sha.endswith(tail)):
                failed.append(f'{source} {key}: the file now served ({sha[:8]}...{sha[-6:]}) is not the one read (sha256 {short})')
                if before:
                    rows.append(before)
                continue
        same = before and before['sha256'] == sha
        if before and not same:
            changed.append(f'{source} {key}: recorded {before["sha256"][:12]}, now {sha[:12]} ({url})')
        rows.append({
            'source': source, 'key': key, 'url': url,
            'retrieved': before['retrieved'] if same else today,
            'bytes': str(size), 'sha256': sha,
            # An unchanged file keeps what was looked up for it; a document read from its capture is
            # that capture's bytes.
            'archive_url': before['archive_url'] if same else (url if url.startswith('https://web.archive.org/') else ''),
            'archive_status': before['archive_status'] if same else ('same' if url.startswith('https://web.archive.org/') else ''),
            'note': before['note'] if same and before['note'] else (f'Agrees with the schedule note\'s sha256 {short}.' if short else ''),
        })
    for line in uncached:
        print(f'not cached: {line}', file=sys.stderr)
    for line in failed:
        print(f'DIFFERENT FILE: {line}', file=sys.stderr)
    for line in changed:
        print(f'CHANGED: {line}', file=sys.stderr)
    if check:
        sys.exit(1 if changed or failed else 0)
    if failed:
        sys.exit(1)
    write(out, rows)
    print(f'{len(rows)} files recorded; {len(uncached)} not cached; {len(changed)} changed', file=sys.stderr)


if __name__ == '__main__':
    main()
