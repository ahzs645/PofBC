"""Rank active gallery bodies whose held artwork starts long after the body did, and measure from the
Legislative Library how much they published before our earliest held design.
Usage: python3 -I older_designs.py <subjects.json> <all-authors-matched.csv> <cache.json> <out.csv> [max_queries]"""
import csv, json, re, sys, time, urllib.parse, urllib.request
subjects = json.load(open(sys.argv[1]))
matched = list(csv.DictReader(open(sys.argv[2])))
CACHE_PATH, OUT = sys.argv[3], sys.argv[4]
MAXQ = int(sys.argv[5]) if len(sys.argv) > 5 else 80
try: cache = json.load(open(CACHE_PATH))
except FileNotFoundError: cache = {}
NOW = 2026
by_id = {s['id']: s for s in subjects}
coll_owner = {}
for s in subjects:
    for c in s['collections']: coll_owner.setdefault(c, set()).add(s['id'])
# Subject -> LLBC author labels (only confident matches).
authors = {}
for r in matched:
    if r['status'] != 'gallery-with-artwork': continue
    for mid in r['matched_ids'].split(';'):
        ids = {mid} if mid in by_id else coll_owner.get(mid, set()) | ({mid[10:]} if mid.startswith('collected-') and mid[10:] in by_id else set())
        for sid in ids:
            # A school district must not borrow its town's Library run.
            if 'school' in (by_id[sid]['kind'] or '') and 'School' not in r['label']: continue
            authors.setdefault(sid, []).append((int(r['items']), r['label']))
REPORT = re.compile(r'annual report|service plan|strategic plan|report to|business plan|annual review|progress report|newsletter', re.I)
API = 'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/discover/search/objects?'

def query(author, before=None):
    key = f'{author}|{before}'
    if key in cache: return cache[key]
    params = [('f.author', f'{author},equals'), ('dsoType', 'ITEM'), ('size', '100'), ('sort', 'dc.date.issued,ASC')]
    if before: params.append(('f.dateIssued', f'[1800 TO {before - 1}],equals'))
    d = json.load(urllib.request.urlopen(API + urllib.parse.urlencode(params), timeout=60))
    o = d['_embedded']['searchResult']
    items = []
    for x in o['_embedded']['objects']:
        m = x['_embedded']['indexableObject']['metadata']
        date = (m.get('dc.date.issued') or [{}])[0].get('value', '')
        items.append([date[:4], x['_embedded']['indexableObject']['name'][:90], x['_embedded']['indexableObject']['handle']])
    cache[key] = {'total': o['page']['totalElements'], 'items': items}
    json.dump(cache, open(CACHE_PATH, 'w'))
    time.sleep(0.5)
    return cache[key]

def year(v):
    m = re.search(r'(1[89]\d\d|20[0-2]\d)', str(v or ''))
    return int(m.group(1)) if m else None

rows = []
for s in subjects:
    if not s['active']: continue
    start = s['from'] or year(s['established'])
    E = s['earliestHeld']
    auth = sorted(authors.get(s['id'], []), reverse=True)
    rows.append(dict(id=s['id'], label=s['label'], kind=s['kind'], start=start, earliest_held=E,
                     llbc_author=auth[0][1] if auth else '', llbc_items=auth[0][0] if auth else 0, entries=s['entries']))
# Pre-filter: a known start long before the earliest held year, or no start/undated with a Library run.
def prelim(r):
    E, S = r['earliest_held'], r['start']
    if S and S <= 2005 and (E is None or E - S > 15): return True
    if S is None and r['llbc_items'] >= 10 and (E is None or E >= 2005): return True
    return False
cands = sorted([r for r in rows if prelim(r) and r['llbc_author']], key=lambda r: -r['llbc_items'])
for r in cands[:MAXQ]:
    first = query(r['llbc_author'])
    r['llbc_first_year'] = next((int(i[0]) for i in first['items'] if i[0].isdigit()), None)
    E = r['earliest_held']
    pre = query(r['llbc_author'], E) if E else first
    r['items_before_held'] = pre['total']
    reps = [i for i in pre['items'] if REPORT.search(i[1])]
    r['reports_before_held'] = len(reps)
    yrs = sorted(int(i[0]) for i in reps if i[0].isdigit())
    r['report_years'] = f'{yrs[0]}–{yrs[-1]}' if yrs else ''
    r['first_report'] = f'{reps[0][0]} {reps[0][1]} (hdl {reps[0][2]})' if reps else ''
    S = r['start'] or r['llbc_first_year']
    r['effective_start'] = S
    r['gap_years'] = ((E or NOW) - S) if S else None
for r in rows:
    r.setdefault('llbc_first_year', None); r.setdefault('items_before_held', None); r.setdefault('reports_before_held', None)
    r.setdefault('report_years', ''); r.setdefault('first_report', ''); r.setdefault('effective_start', r['start']); r.setdefault('gap_years', None)
queried = [r for r in cands[:MAXQ] if (r['reports_before_held'] or 0) > 0 and (r['gap_years'] or 0) > 10]
queried.sort(key=lambda r: (-(r['reports_before_held'] or 0), -(r['items_before_held'] or 0)))
rest = [r for r in rows if r not in queried and prelim(r)]
rest.sort(key=lambda r: (-(r['llbc_items'] or 0), r['label']))
fields = ['id', 'label', 'kind', 'start', 'effective_start', 'earliest_held', 'gap_years', 'llbc_author', 'llbc_items', 'llbc_first_year',
          'items_before_held', 'reports_before_held', 'report_years', 'first_report', 'entries']
with open(OUT, 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=fields + ['tier']); w.writeheader()
    for r in queried: w.writerow({**{k: r[k] for k in fields}, 'tier': 'A: Library holds reports older than our earliest design'})
    asked = {id(r) for r in cands[:MAXQ]}
    for r in rest:
        tier = ('B: queried; no report-like Library items before the held design' if id(r) in asked else
                'C: gap by dates; Library run not yet queried (raise max_queries)' if r['llbc_author'] else
                'D: gap by dates; no Library author matched')
        w.writerow({**{k: r[k] for k in fields}, 'tier': tier})
print('active with artwork', len(rows), '| prelim gap', sum(prelim(r) for r in rows), '| with LLBC author', len(cands), '| queried', min(len(cands), MAXQ), '| tier A', len(queried))
