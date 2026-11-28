"""Page through the LLBC author facet (sorted by item count) until counts fall below MIN."""
import json, sys, time, urllib.request
OUT, MIN = sys.argv[1], int(sys.argv[2])
API = 'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/discover/facets/author?size=100&dsoType=ITEM&page={}'
rows, page = [], 0
while True:
    d = json.load(urllib.request.urlopen(API.format(page), timeout=60))
    vals = d['_embedded']['values']
    rows += [{'label': v['label'], 'count': v['count']} for v in vals]
    if not vals or vals[-1]['count'] < MIN or not d['_links'].get('next'):
        break
    page += 1; time.sleep(0.4)
json.dump(rows, open(OUT, 'w'), ensure_ascii=False, indent=0)
print(len(rows), 'authors; last count', rows[-1]['count'], 'pages', page + 1)
