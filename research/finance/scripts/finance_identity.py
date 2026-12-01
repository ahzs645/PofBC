"""One financial identity resolver for every importer: the Government Transfers (build_transfers.py),
the Province's Other Supplier Payments (build_crf_suppliers.py) and the bodies' own supplier and
grants schedules (build_suppliers.py).

A printed payee is resolved against the same identities everywhere:

  * the site's bodies (cache/bodies.json, from dump_bodies.mjs): atlas, sub-agencies, local bodies
    and related bodies, by every name they carry (name, short name, aliases, recorded names);
  * the reporting entities the atlas does not hold (suppliers/entities.csv): a municipality such as
    the City of Prince George, the Consolidated Revenue Fund;
  * identity-decisions.csv: hand decisions that hold for every schedule, each with a source, and
    optionally dated (from, to) where one printed name belongs to different identities over time, as
    a legal name kept after a body's public-facing name changed.

Each importer still reads its own alias-decisions.csv first; this module is what comes after it.

Dates have a precision: "2013" is some day in 2013, "2013-06" some day in June 2013. Whether a body
stood during a period is read generously at both ends (it could have stood on some day in it): an
established date is the first day it could mean, an ended date the last.
"""

import calendar
import csv
import json
import os
import re
from collections import defaultdict

import transfers_common as t

SUFFIX = re.compile(r' (LTD|INC|LIMITED|CORP|CORPORATION|SOCIETY)$')
SCHOOL = re.compile(r'^(?:BOARD OF (?:EDUCATION|SCHOOL TRUSTEES) OF )?SCHOOL DISTRICT (?:NO )?0*(\d{1,2})\b(.*)$')
NOT_A_BOARD = re.compile(r'\b(FOUNDATION|PARENT|PAC|DPAC|ASSOCIATION|SOCIETY|TEACHERS|UNION|CLUB|COUNCIL|STUDENTS|CUPE)\b')
ENTITY_COLUMNS = ['entity_id', 'name', 'aliases', 'kind', 'control', 'match', 'year_end', 'link', 'source_title', 'source_url', 'note']
# How an entity stands to government (suppliers/entities.csv `control`), kept apart from what it is
# (`kind`): a municipality, a library and a Crown corporation are not one class because each is paid
# public money.
CONTROLS = {
    'province': 'the Province of British Columbia itself',
    'local-government': 'a local government',
    'local-government-members': 'a statutory corporation whose members local governments appoint',
    'municipal-board': 'a board a municipal council appoints',
    'association': 'a corporation of its members, publicly funded, not a government body',
}
# `match`: `name` lets the name rule find the entity by its name and aliases in every schedule;
# `decision` joins it only where a hand decision names it (the Province, whose printed name covers
# taxes, fees, fines and purchases alike).
DECISION_COLUMNS = ['payee_key', 'body_id', 'from', 'to', 'note', 'source_title', 'source_url']
ISO = re.compile(r'^\d{4}(-\d{2}(-\d{2})?)?$')


def strip(key):
    return SUFFIX.sub('', key)


def first_day(day):
    """The first day a date of any precision can mean: "2013" is 2013-01-01."""
    day = str(day)
    return day + '-01-01' if len(day) == 4 else day + '-01' if len(day) == 7 else day


def last_day(day):
    """The last day a date of any precision can mean: "2013" is 2013-12-31, "2013-02" 2013-02-28."""
    day = str(day)
    if len(day) == 4:
        return day + '-12-31'
    if len(day) == 7:
        year, month = int(day[:4]), int(day[5:7])
        return f'{day}-{calendar.monthrange(year, month)[1]:02d}'
    return day


def stood(record, first, last):
    """Whether a body could have stood on some day from first to last (ISO days). A body or entity
    with no dates stands. An ended date is the first day it no longer stood, read at its latest."""
    established, ended = record.get('established'), record.get('ended')
    return (not established or first_day(established) <= last) and (not ended or last_day(ended) > first)


def read_table(path, columns):
    with open(path, newline='') as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != columns:
            raise SystemExit(f'{path}: the header must be {",".join(columns)}')
        return list(reader)


class Identities:
    """The site's bodies, the reporting entities and the shared decisions, resolved by name."""

    def __init__(self, bodies_path, finance_dir):
        self.bodies = {b['id']: b for b in json.load(open(bodies_path))}
        entity_path = os.path.join(finance_dir, 'suppliers', 'entities.csv')
        self.entities = {r['entity_id']: r for r in read_table(entity_path, ENTITY_COLUMNS)} if os.path.exists(entity_path) else {}
        for entity_id, entity in self.entities.items():
            if entity_id in self.bodies:
                raise SystemExit(f'suppliers/entities.csv: {entity_id} is already a site body')
            if entity['control'] not in CONTROLS or entity['match'] not in ('name', 'decision'):
                raise SystemExit(f'suppliers/entities.csv: {entity_id} control {entity["control"]!r} or match {entity["match"]!r}')
            if not entity['source_title'] or not entity['source_url'].startswith('https://') or not entity['note']:
                raise SystemExit(f'suppliers/entities.csv: {entity_id} needs a source and a note')
        self.by_name = defaultdict(set)
        for body in self.bodies.values():
            for name in body['names']:
                self.by_name[strip(t.payee_key(name))].add(body['id'])
        for entity in self.entities.values():
            if entity['match'] != 'name':
                continue  # joined only by a decision that names it
            for name in [entity['name'], *filter(None, entity['aliases'].split('|'))]:
                self.by_name[strip(t.payee_key(name))].add(entity['entity_id'])
        self.decisions = defaultdict(list)
        path = os.path.join(finance_dir, 'identity-decisions.csv')
        if os.path.exists(path):
            for row in read_table(path, DECISION_COLUMNS):
                key = t.payee_key(row['payee_key'])
                if key != row['payee_key']:
                    raise SystemExit(f'identity-decisions.csv: write {row["payee_key"]!r} as its key {key!r}')
                if row['body_id'] and not self.known(row['body_id']):
                    raise SystemExit(f'identity-decisions.csv: {row["body_id"]} is not a site body or an entity')
                for column in ('from', 'to'):
                    if row[column] and not ISO.match(row[column]):
                        raise SystemExit(f'identity-decisions.csv: {key} {column} {row[column]!r}')
                if not row['note'] or not row['source_url'].startswith('https://'):
                    raise SystemExit(f'identity-decisions.csv: {key} needs a note and a source')
                self.decisions[key].append(row)
        self.used = set()

    def known(self, identity):
        return identity in self.bodies or identity in self.entities

    def record(self, identity):
        return self.bodies.get(identity) or {}

    def decided(self, key, first, last):
        """The shared decision for a printed key in a period: the one whose dates hold the period's
        last day, else the one whose dates overlap it; None when no decision names the key."""
        rows = self.decisions.get(key)
        if not rows:
            return None
        def holds(row, day):
            return (not row['from'] or first_day(row['from']) <= day) and (not row['to'] or last_day(row['to']) >= day)
        def overlaps(row):
            return (not row['from'] or first_day(row['from']) <= last) and (not row['to'] or last_day(row['to']) >= first)
        pick = [row for row in rows if holds(row, last)] or [row for row in rows if overlaps(row)]
        if not pick:
            return ('', 'decision', f'identity-decisions.csv dates {key} outside {first} to {last}')
        if len(pick) > 1:
            raise SystemExit(f'identity-decisions.csv: {key} has {len(pick)} decisions for {first} to {last}')
        self.used.add((key, pick[0]['body_id'], pick[0]['from'], pick[0]['to']))
        return (pick[0]['body_id'], 'decision', pick[0]['note'])

    def resolve(self, key, first, last, check_dates=True):
        """(identity, rule, note) for a printed payee key in a period, after the importer's own
        decisions: a shared decision, then a school district by number, then a name. A name naming
        more than one identity is `ambiguous`; with check_dates, a body that did not stand in the
        period is `not-standing`. Unmatched is (None, None, '')."""
        decided = self.decided(key, first, last)
        if decided is not None:
            identity, rule, note = decided
            if identity and check_dates and not stood(self.record(identity), first, last):
                raise SystemExit(f'identity-decisions.csv: {key} → {identity}, which did not stand in {first} to {last}')
            return (identity or None, rule, note)
        m = SCHOOL.match(key)
        if m and not NOT_A_BOARD.search(m.group(2)):
            body = f'school-district-{int(m.group(1))}'
            if body in self.bodies:
                found, rule = {body}, 'school-district'
            else:
                found, rule = self.by_name.get(strip(key), set()), 'name'
        else:
            found, rule = self.by_name.get(strip(key), set()), 'name'
        if len(found) > 1:
            return (None, 'ambiguous', 'Names more than one identity: ' + ', '.join(sorted(found)))
        if found:
            identity = next(iter(found))
            if check_dates and not stood(self.record(identity), first, last):
                return (None, 'not-standing', f'{identity} did not stand in {first} to {last}')
            return (identity, rule, '')
        return (None, None, '')

    def unused(self):
        """Shared decisions no schedule read: a typo, or a spelling the files never print."""
        return [row for key, rows in self.decisions.items() for row in rows if (key, row['body_id'], row['from'], row['to']) not in self.used]
