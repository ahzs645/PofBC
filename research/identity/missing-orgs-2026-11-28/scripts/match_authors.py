"""Match LLBC corporate authors against every name the repo knows; write absent-orgs.csv.
Usage: python3 -I match_authors.py <authors.json> <known.json> <out.csv>"""
import csv, json, re, sys, unicodedata

authors = json.load(open(sys.argv[1]))
known = json.load(open(sys.argv[2]))

STOP = {'the', 'of', 'for', 'and', 'in', 'on', 'to', 'a', 'bc', 'b', 'c', 'british', 'columbia', 'inc', 'incorporated',
        'ltd', 'limited', 'corp', 'firm', 'province', 'government', 'office'}

def fold(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    s = s.replace('&', ' and ')
    s = re.sub(r"\b(b\.c\.|b\. c\.)", ' bc ', s)
    return s

def norm(s):
    s = fold(s)
    s = re.sub(r'\(web site\)|\.com\b', ' ', s)
    s = re.sub(r'\(firm\)|\(british columbia[^)]*\)|\(b\.?c\.?\)', ' ', s)
    s = re.sub(r'^british columbia\.\s*', '', s)
    s = re.sub(r"[^a-z0-9 ]+", ' ', s)
    return ' '.join(s.split())

def tokens(s):
    return frozenset(t for t in norm(s).split() if t not in STOP)

def acronym(s):
    words = [w for w in re.sub(r'[^A-Za-z ]', ' ', s).split() if w.lower() not in {'of', 'for', 'and', 'the', 'in', 'on'}]
    return ''.join(w[0] for w in words).lower()

GALLERY = ('gallery-subject', 'gallery-collection', 'gallery-collection-body')
# Graph ids the gallery already covers (subject id, subject graphNode, collection graphNodes).
GALLERY_NODES = {}
for k in known:
    if k['source'] in GALLERY:
        for node in [k['id'], k.get('graphNode'), *(k.get('graphNodes') or [])]:
            if node: GALLERY_NODES[node] = GALLERY_NODES.get(node, False) or bool(k.get('hasArtwork'))
idx_exact, idx_tok = {}, []
for k in known:
    n = norm(k['name'])
    if not n: continue
    idx_exact.setdefault(n, []).append(k)
    t = tokens(k['name'])
    if t: idx_tok.append((t, k))
short = {}
for k in known:
    if re.fullmatch(r'[A-Z][A-Za-z0-9&\-]{1,9}', k['name']):
        short.setdefault(k['name'].lower().replace('-', ''), []).append(k)

LOCAL_STOP = {'regional', 'district', 'city', 'town', 'village', 'township', 'municipality', 'corporation', 'rd', 'municipal'}

def best(label, local=False):
    n = norm(label)
    if n in idx_exact: return 'exact', idx_exact[n]
    t = tokens(label)
    if t:
        if local:
            t = t - LOCAL_STOP
            pairs = [(kt - LOCAL_STOP, k) for kt, k in idx_tok]
        else:
            pairs = idx_tok
        hits = [(len(t & kt) / len(t | kt), k) for kt, k in pairs if kt and t and len(t & kt) / len(t | kt) >= 0.8]
        if not hits:
            hits = [(0.79, k) for kt, k in pairs if kt and t and len(kt) >= 2 and len(t) >= 2 and (kt <= t or t <= kt) and abs(len(kt) - len(t)) == 1]
        if hits:
            top = max(h for h, _ in hits)
            return f'tokens {top:.2f}', [k for h, k in hits if h == top]
    a = acronym(re.sub(r'^British Columbia\.\s*', '', label))
    if len(a) >= 4 and a in short: return 'acronym', short[a]
    return None, []

PERSON = re.compile(r"^[A-Z][A-Za-z'\-]+(?: [A-Z][A-Za-z'\-]+)?, [A-Z][a-z]*\.?(?:[ ,]|$)")
ORGWORD = re.compile(r'Ministry|Department|Office|Branch|Board|Commission|Council|Authority|Corporation|Agency|Society|Association|Institute|Centre|Center|Foundation|Trust|Tribunal|Court|Committee|Service|Inc|Ltd|Firm|College|University|School|District|Bureau|Secretariat|Program|Fund|Library|Museum|Police|Network|Partnership|Coalition|Federation|Union|Group|Project|Initiative|Region|Health|BC|B\.C\.|British Columbia', re.I)

def scope(label):
    if PERSON.match(label) and not ORGWORD.search(label.split(',')[0]): return 'person'
    if re.match(r'^Canada\b|^Canada\.', label): return 'federal'
    if re.match(r'^(Alberta|Ontario|Quebec|Québec|Saskatchewan|Manitoba|Yukon|Nova Scotia|New Brunswick|Newfoundland|Prince Edward|Northwest Territories|Nunavut|United States|Washington \(State\)|Alaska|Oregon|California)\b', label): return 'other-jurisdiction'
    m = re.match(r'^([^.(]+)\((?:British Columbia|B\.C\.)(?:\s*:\s*([^)]*))?\)', label)
    if m and (m.group(2) or not ORGWORD.search(m.group(1))): return 'local-government'
    if re.search(r'\bCourt\b|Tribunal|Labour Relations Board', label): return 'court-or-tribunal'
    if '(Firm)' in label: return 'firm-check'
    if label.startswith('British Columbia.'):
        return 'provincial-subunit' if label.count('.') >= 2 and not label.endswith('.') else 'provincial'
    if re.search(r'British Columbia|\bB\.?C\.?\b|BC\b', label): return 'bc-named'
    return 'other'

rows = []
for a in authors:
    label, count = a['label'], a['count']
    sc = scope(label)
    if label == 'British Columbia': continue
    kind, hits = best(label, local=sc == 'local-government')
    parent_kind, parent_hits = None, []
    parts = label.split('. ')
    if not hits and len(parts) >= 2:
        for cut in range(len(parts) - 1, 0, -1):
            parent = '. '.join(parts[:cut])
            if parent in ('British Columbia',): break
            parent_kind, parent_hits = best(parent, local=bool(re.search(r'\(British Columbia', parent)))
            if parent_hits: break
    in_gallery = any(h['source'] in GALLERY or h['id'] in GALLERY_NODES for h in hits)
    with_art = any(h.get('hasArtwork') for h in hits if h['source'] in GALLERY) or any(GALLERY_NODES.get(h['id']) for h in hits)
    status = 'possible-match' if kind == 'tokens 0.79' else None
    status = status or ('gallery-with-artwork' if with_art else 'gallery-lead-no-artwork' if in_gallery
              else 'graph-only' if hits else 'subunit-of-known' if parent_hits else 'unknown')
    kind_of = ('ministry' if re.search(r'\bMinistry\b|\bDepartment of\b|Ministry$', label) and label.count('. ') <= 1 else
               'inquiry' if re.search(r'Inquiry|Royal Commission|Inquest', label) else
               'branch-division' if re.search(r'\b(Branch|Division|Section|Unit|Secretariat)\b', label) else
               'pension-plan' if 'Pension Plan' in label else '')
    rows.append(dict(label=label, items=count, scope=sc, kind=kind_of, status=status, match=kind or (f'parent {parent_kind}' if parent_hits else ''),
                     matched_ids=';'.join(sorted({h['id'] or h['name'] for h in (hits or parent_hits)}))[:200]))

with open(sys.argv[3], 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
from collections import Counter
print(Counter(r['status'] for r in rows))
print(Counter((r['scope'], r['status']) for r in rows if r['status'] in ('unknown', 'graph-only')).most_common(20))
