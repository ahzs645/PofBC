"""Match the Government Transfers payees to site bodies and write the matched rows.

Usage (from the repository root):

    node research/finance/scripts/dump_bodies.mjs research/finance/cache/bodies.json
    python3 -I research/finance/scripts/build_transfers.py \
        research/finance/cache/transfers  research/finance/cache/bodies.json  research/finance

A payee is matched to a body, or to a reporting entity the atlas does not hold (suppliers/entities.csv,
such as the City of Prince George), by, in order:

  1. decision  transfers/alias-decisions.csv, read by hand: a payee spelling and the body it is, or a
               blank body to keep the payee out (an ambiguous or wrong match); then the decisions
               shared by every importer, identity-decisions.csv, which may be dated;
  2. school-district  "SCHOOL DISTRICT NO 5 …", "BOARD OF EDUCATION OF SCHOOL DISTRICT NO. 5 …":
               the district by its number;
  3. name      the payee's words equal one of a body's or entity's names (its name, short name or
               aliases), with "British Columbia" read as "BC" and a corporate suffix (Ltd., Inc.,
               Corporation, Society) ignored. A spelling that names more than one is kept out.

Rules 2 and 3 are finance_identity.py's, shared with build_crf_suppliers.py and build_suppliers.py.
Unlike those, a transfer is not kept out because the atlas's dates say the body did not stand in the
year (a winding-up payment, or a legal name kept after a rename, can be right): such rows are kept,
and each must have its review in transfers/date-review.csv (status, note and source); the build stops
on one that has none, and on a review that names no such row. Where a payee is a different identity on
either side of a date (a continued or amalgamated corporation), a dated identity-decisions.csv row joins
it to the identity standing in the period instead, and it is no exception.

Everything else is kept out: unmatched organizations and every individual. The raw files stay in the
cache, which is not committed; only matched rows are written.

Writes:
  aliases.csv            every payee spelling matched to a body, with the rule, the years seen, the
                         number of rows, and the spellings as printed; decisions that keep a payee
                         out are listed with a blank body
  transfers/fye<YYYY>.csv  the matched rows of each year, as printed: payee, ministry, amount, and
                         source_row, the row of the catalogue CSV it was read from (as a spreadsheet
                         numbers it, so title lines above the header count)
  transfers/totals.csv   each file's row count and total, and how much of it is matched
  transfers/payer-totals.csv  the same per paying ministry as printed, from the whole file, so the
                         part of a ministry's payments that is not matched to a site body can be shown
                         without writing any unmatched payee
"""

import csv
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import transfers_common as t  # noqa: E402
from finance_identity import NOT_A_BOARD, SCHOOL, Identities, stood, strip  # noqa: E402,F401 (re-exported for build_crf_suppliers.py)


# A payee printed with an organization's form of name: a company, society, government, First Nation,
# school, church and the like. A heuristic for the research queue and the coverage's breakdown, said
# so wherever it is shown: some organizations have no such word, and the rest is not "individuals".
ORGANIZATION_FORM = re.compile(
    r'\b(LTD|LIMITED|INC|INCORPORATED|CORP|CORPORATION|CO|COMPANY|LP|LLP|ULC|PARTNERSHIP|SOCIETY|ASSOCIATION|'
    r'FOUNDATION|COUNCIL|TRUST|TRUSTEE|FUND|CLUB|CHURCH|PARISH|DIOCESE|ARCHDIOCESE|NATION|NATIONS|BAND|TRIBAL|'
    r'CITY|TOWN|VILLAGE|DISTRICT|MUNICIPALITY|REGIONAL|COUNTY|GOVERNMENT|MINISTER|MINISTRY|RECEIVER|'
    r'UNIVERSITY|COLLEGE|SCHOOL|SCHOOLS|ACADEMY|INSTITUTE|HOSPITAL|CENTRE|CENTER|AUTHORITY|BOARD|COMMISSION|'
    r'AGENCY|SERVICES|COOPERATIVE|COOP|YMCA|YWCA|BANK|CREDIT UNION|ENTERPRISES|GROUP|HOLDINGS|INDUSTRIES|'
    r'CONSULTING|CONSULTANTS|ASSOC|SOC|INST)\b')


# A transfer kept although its body's atlas dates do not place it in the year, as reviewed by hand:
# same-organization (the payee is the body, and the atlas dates it from a later event), winding-up (a
# payment after the body ended, to settle its affairs).
REVIEW_STATUSES = ('same-organization', 'winding-up')


def unmatched_class(key, rule):
    """The class of a payee not matched: kept out by decision, ambiguous, printed with an
    organization's name form, or other (individuals and organizations not recognizable by name)."""
    if rule == 'decision':
        return 'kept-out'
    if rule == 'ambiguous':
        return 'ambiguous'
    return 'organization-form' if ORGANIZATION_FORM.search(key) else 'other'


def count(classes, ministry, kind, program, amount):
    n, total = classes.get((ministry, kind, program), (0, 0))
    classes[(ministry, kind, program)] = (n + 1, total + amount)


def main():
    cache, bodies_path, out_dir = sys.argv[1:4]
    identities = Identities(bodies_path, out_dir)

    decisions = {}
    with open(os.path.join(out_dir, 'transfers', 'alias-decisions.csv'), newline='') as f:
        for row in csv.DictReader(f):
            key = t.payee_key(row['payee_key'])
            if row['body_id'] and not identities.known(row['body_id']):
                raise SystemExit(f'alias-decisions.csv: {row["body_id"]} is not a site body or an entity')
            decisions[key] = row

    def match(key, fye):
        if key in decisions:
            row = decisions[key]
            return (row['body_id'] or None, 'decision', row['note'])
        return identities.resolve(key, f'{fye - 1}-04-01', f'{fye}-03-31', check_dates=False)

    review = []

    # Program totals (transfers/program-lines.csv): a line that is a program's payments printed as one
    # payee, not an organization. Never matched; counted apart, like the CRF's aggregate lines.
    programs = {}
    with open(os.path.join(out_dir, 'transfers', 'program-lines.csv'), newline='') as f:
        for row in csv.DictReader(f):
            key = t.payee_key(row['payee_key'])
            if key != row['payee_key'] or key in decisions or not row['program'] or not row['note']:
                raise SystemExit(f'program-lines.csv: {row["payee_key"]}')
            programs[key] = row
    seen_programs = set()
    # What every row not matched is, for the coverage (transfers/unmatched.csv): never a payee's name.
    unmatched = []
    queue = {}

    aliases = {}
    totals = []
    payer_totals = []
    os.makedirs(os.path.join(out_dir, 'transfers'), exist_ok=True)
    for fye in sorted(t.FILES):
        rows = t.rows_of(cache, fye)
        matched = []
        classes = {}
        for payee, ministry, amount, source_row in rows:
            key = t.payee_key(payee)
            if key in programs:
                seen_programs.add(key)
                count(classes, ministry, 'program', programs[key]['program'], amount)
                continue
            body, rule, note = match(key, fye)
            if not body:
                kind = unmatched_class(key, rule)
                count(classes, ministry, kind, '', amount)
                if kind == 'organization-form':
                    q = queue.setdefault(key, {'payee_key': key, 'rows': 0, 'total': 0, 'first_fye': fye, 'last_fye': fye})
                    q['rows'] += 1
                    q['total'] += amount
                    q['last_fye'] = fye
            if body and not stood(identities.record(body), f'{fye - 1}-04-01', f'{fye}-03-31'):
                review.append((fye, payee, ministry, amount, body))
            if rule in ('decision', 'ambiguous') or body:
                entry = aliases.setdefault((key, body or ''), {'payee_key': key, 'body_id': body or '', 'rule': rule, 'first_fye': fye, 'last_fye': fye, 'rows': 0, 'spellings': set(), 'note': note})
                entry['last_fye'] = fye
                entry['rows'] += 1
                entry['spellings'].add(payee)
            if body:
                matched.append({'fye': fye, 'payee_as_printed': payee, 'ministry_as_printed': ministry, 'amount': amount, 'body_id': body, 'match_rule': rule, 'source_row': source_row})
        with open(os.path.join(out_dir, 'transfers', f'fye{fye}.csv'), 'w', newline='') as f:
            w = csv.DictWriter(f, ['fye', 'payee_as_printed', 'ministry_as_printed', 'amount', 'body_id', 'match_rule', 'source_row'], lineterminator='\n')
            w.writeheader()
            w.writerows(sorted(matched, key=lambda r: (r['body_id'], r['payee_as_printed'], r['ministry_as_printed'], -r['amount'], r['source_row'])))
        # Per paying ministry, as printed: every row of the file, and the rows matched above.
        by_payer = {}
        for payee, ministry, amount, source_row in rows:
            entry = by_payer.setdefault(ministry, {'fye': fye, 'ministry_as_printed': ministry, 'rows': 0, 'total': 0, 'matched_rows': 0, 'matched_total': 0})
            entry['rows'] += 1
            entry['total'] += amount
        for row in matched:
            by_payer[row['ministry_as_printed']]['matched_rows'] += 1
            by_payer[row['ministry_as_printed']]['matched_total'] += row['amount']
        payer_totals.extend(sorted(by_payer.values(), key=lambda e: e['ministry_as_printed']))
        for (ministry, kind, program), (n, total) in sorted(classes.items()):
            unmatched.append({'fye': fye, 'ministry_as_printed': ministry, 'class': kind, 'program': program, 'rows': n, 'total': total})
        # Everything not matched is in exactly one class.
        if sum(n for n, _ in classes.values()) != len(rows) - len(matched) or sum(v for _, v in classes.values()) != sum(r[2] for r in rows) - sum(r['amount'] for r in matched):
            raise SystemExit(f'FYE {fye}: the unmatched classes do not add to the unmatched rows')
        totals.append({'fye': fye, 'rows': len(rows), 'total': sum(r[2] for r in rows), 'matched_rows': len(matched),
                       'matched_total': sum(r['amount'] for r in matched), 'bodies': len({r['body_id'] for r in matched}), 'source_url': t.url_of(fye)})
        print(f'FYE {fye}: {len(rows)} rows, ${totals[-1]["total"]:,}; matched {len(matched)} rows, ${totals[-1]["matched_total"]:,}, {totals[-1]["bodies"]} bodies', file=sys.stderr)

    with open(os.path.join(out_dir, 'transfers', 'totals.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, list(totals[0].keys()), lineterminator='\n')
        w.writeheader()
        w.writerows(totals)
    with open(os.path.join(out_dir, 'transfers', 'payer-totals.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['fye', 'ministry_as_printed', 'rows', 'total', 'matched_rows', 'matched_total'], lineterminator='\n')
        w.writeheader()
        w.writerows(payer_totals)
    for key in decisions:
        if not any(seen == key for seen, _ in aliases):
            print(f'alias-decisions.csv: {key} is in no file', file=sys.stderr)
    for key in programs:
        if key not in seen_programs:
            print(f'program-lines.csv: {key} is in no file', file=sys.stderr)
    with open(os.path.join(out_dir, 'transfers', 'unmatched.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['fye', 'ministry_as_printed', 'class', 'program', 'rows', 'total'], lineterminator='\n')
        w.writeheader()
        w.writerows(unmatched)
    # The research queue: payees printed with an organization's name form and not matched, largest
    # first. Written to the cache only, like every unmatched name (it is not reviewed for individuals).
    with open(os.path.join(cache, 'unmatched-organizations.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['payee_key', 'rows', 'total', 'first_fye', 'last_fye'], lineterminator='\n')
        w.writeheader()
        w.writerows(sorted(queue.values(), key=lambda e: -e['total']))
    for row in identities.unused():
        print(f'identity-decisions.csv: {row["payee_key"]} → {row["body_id"]} ({row["from"] or "…"} to {row["to"] or "…"}) matched no transfer', file=sys.stderr)
    # Every row kept outside its body's atlas dates is reviewed, by hand, in transfers/date-review.csv.
    reviewed = {}
    with open(os.path.join(out_dir, 'transfers', 'date-review.csv'), newline='') as f:
        for row in csv.DictReader(f):
            if row['status'] not in REVIEW_STATUSES or not row['note'] or not row['source_url'].startswith('https://'):
                raise SystemExit(f'date-review.csv: {row["fye"]} {row["payee_as_printed"]} needs a status ({", ".join(REVIEW_STATUSES)}), a note and a source')
            reviewed[(int(row['fye']), row['payee_as_printed'], row['ministry_as_printed'], row['body_id'])] = row
    missing = [entry for entry in review if (entry[0], entry[1], entry[2], entry[4]) not in reviewed]
    for fye, payee, ministry, amount, body in missing:
        print(f'not reviewed: FYE {fye} {payee!r} ({ministry}, ${amount:,}) → {body}, which the atlas dates do not place in the year', file=sys.stderr)
    stale = set(reviewed) - {(entry[0], entry[1], entry[2], entry[4]) for entry in review}
    for key in sorted(stale):
        print(f'date-review.csv: {key} names no row outside its body\'s dates', file=sys.stderr)
    if missing or stale:
        raise SystemExit('transfers/date-review.csv: every row outside its body\'s atlas dates needs a review, and every review a row')
    with open(os.path.join(out_dir, 'aliases.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['payee_key', 'body_id', 'rule', 'first_fye', 'last_fye', 'rows', 'spellings', 'note'], lineterminator='\n')
        w.writeheader()
        for entry in sorted(aliases.values(), key=lambda e: (e['body_id'] == '', e['body_id'], e['payee_key'])):
            w.writerow({**entry, 'spellings': ' | '.join(sorted(entry['spellings']))})


if __name__ == '__main__':
    main()
