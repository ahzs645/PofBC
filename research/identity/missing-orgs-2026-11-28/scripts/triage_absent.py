"""From all-authors-matched.csv, keep organisations not in the gallery and rate how likely they are in scope.
Usage: python3 -I triage_absent.py <all-authors-matched.csv> <absent-orgs.csv>"""
import csv, re, sys
rows = list(csv.DictReader(open(sys.argv[1])))
PUBLIC = re.compile(r'Authority|Commission|Board|Council|Society|Foundation|Trust|Agency|Corporation|Tribunal|Office|Institute|Centre|Agency|Services|Association|Fund|Program|Project|College|University|Health|Hospital', re.I)
out = []
for r in rows:
    if r['status'] not in ('unknown', 'graph-only', 'possible-match'):
        continue
    sc, kind = r['scope'], r['kind']
    if sc in ('person', 'federal', 'other-jurisdiction'):
        continue
    if sc == 'firm-check':
        rating = 'check (firm: usually a consultant or contractor)'
    elif sc == 'other':
        rating = 'check' if PUBLIC.search(r['label']) else 'probably out (no public-body wording)'
    elif kind == 'ministry':
        rating = 'ministry (shares the provincial signature)'
    elif kind == 'branch-division':
        rating = 'check (branch or division: own identity is uncommon)'
    elif kind == 'inquiry':
        rating = 'check (inquiry: short-lived, logo sometimes)'
    elif sc != 'provincial' and re.search(r"Union\b|Federation|Association|Party|Caucus|Liberties|Fraser Institute|Policy Alternatives|Society of|Law Society|Accountants|Real Estate|Chamber|Club", r['label']):
        rating = 'check (non-government: association, union, party, profession)'
    elif kind == 'pension-plan':
        rating = 'in scope'
    elif sc == 'local-government':
        rating = 'check (local)'
    else:
        rating = 'in scope'
    out.append({**r, 'rating': rating, 'project_knows_it': 'yes (graph)' if r['status'] == 'graph-only' else ('maybe: ' + r['matched_ids'][:80]) if r['status'] == 'possible-match' else 'no'})
out.sort(key=lambda r: (r['rating'] != 'in scope', -int(r['items'])))
with open(sys.argv[2], 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=['label', 'items', 'rating', 'project_knows_it', 'scope', 'kind', 'match', 'matched_ids'])
    w.writeheader(); w.writerows({k: r[k] for k in w.fieldnames} for r in out)
from collections import Counter
print(len(out), Counter(r['rating'] for r in out).most_common())
print(Counter((r['rating'] == 'in scope', r['project_knows_it'][:5]) for r in out))
