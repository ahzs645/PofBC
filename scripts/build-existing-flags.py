#!/usr/bin/env python3
"""Index existing flag references and vector pieces without redrawing their artwork.

The original acquisitions remain the source of the files, credits and licences.
Dates label the register event or source sighting; they are not adoption claims.
Run with --check to compare the generated JSON without writing.
"""
from pathlib import Path
import hashlib
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
ACQUISITION = ROOT / 'src/arms/artwork.json'
REGISTER = ROOT / 'research/identity/arms-register-2026-11-16/register.json'
BASELINE = 'c8be5dc8b5e9cd7ef1118a9d7f9ee6583d0a35ef'
REPO = f'https://github.com/ahzs645/PofBC/blob/{BASELINE}/'


def read(path):
    return json.loads(path.read_text())


def digest(file):
    path = ROOT / file if file.startswith(('src/', 'artwork/')) else ROOT / 'public' / file
    return hashlib.sha256(path.read_bytes()).hexdigest()


def source(title, url, kind='primary', **rest):
    return {'title': title, 'url': url, 'type': kind, **rest}


held = read(ACQUISITION)
register = {x['register_url']: x for x in read(REGISTER)['entries']}
holder_by_art = {
    art: h for h in held['holders'] + held['additionalHolders'] for art in h.get('artwork', [])
}
pieces = {
    'province-shield-fry1989': 'Shield with the crown, Union Flag, waves and sun. A rectangular banner still needs its own composition; this shield is not a finished flag.',
    'province-shield-zorlot': 'Alternative shield drawing with gradients. Preserve its separate authorship and treatment; it is not the official flag master.',
    'lg-badge-fry1989': 'Standalone crown, shield and maple-leaf wreath from the flag family. Keep the full flag as the default when available.',
    'institution-sfu-full-arms-colour-existing': 'Native colour books, strawberry flowers, crowns and border from the official 2015 guidelines. The charges can support a banner reconstruction after separating the shield and motto.',
    'institution-sfu-full-arms-monochrome-source': 'Native monochrome SFU heraldic artwork. Useful for charge outlines; the finished flag requires its documented colours and rectangular field.',
    'institution-kpu-full-arms-colour-source': 'Native colour charges from the official KPU arms, including Brandon Gabriel’s Spirit of Kwantlen emblem. The banner requires rearranging the shield charges, not placing the full achievement on a field.',
    'institution-unbc-full-arms-monochrome-source': 'Native outlines for the tree, book and ravens. The official flag reference supplies the colours and the green-and-gold border on three sides; the monochrome arms are not a finished colour flag.',
    'abbotsford-shield': 'Vector shield with the sun and flower design. Check the flag’s charge proportions and field against the register illustration before composing a new banner.',
    'burnaby-full': 'Complete vector achievement with reusable heraldic charges. The flag layout and which elements it uses must be checked against the official flag reference.',
    'parksville-full': 'Complete vector achievement containing the flag’s heraldic design. A banner needs separately arranged shield elements; the supporters and motto do not belong on it.',
}
components = []
for key, note in pieces.items():
    art = held['artwork'][key]
    h = holder_by_art[key]
    file = f"src/arms/artwork/{art['vectorImage']}"
    official = 'commons.wikimedia.org' not in art['page']
    components.append({
        'id': f'piece-{key}', 'title': art['title'], 'summary': note,
        'file': file, 'format': 'svg',
        'kind': 'source-vector' if official else 'published-vector',
        'credit': art['author'], 'license': art['licence'],
        'licenseUrl': art.get('licenceUrl'), 'sourceUrl': art['page'],
        'sha256': digest(file),
        'sources': [source(art['title'], art['page'], 'primary' if official else 'collection'),
                    source('PofBC acquisition record', REPO + 'src/arms/artwork.json', 'collection')],
        'related': [{'label': h['name'] + ' heraldry', 'url': f"?view=arms&holder={h['id']}"}],
    })


def component_links(holder, flag_id):
    # Historical flags use distinct shields. The current badge must never be
    # offered as an interchangeable replacement for a historical flag badge.
    if flag_id.startswith('lg-historical-'):
        return []
    return [{
        'id': f'piece-{key}', 'label': held['artwork'][key]['title'],
        'file': f"src/arms/artwork/{held['artwork'][key]['vectorImage']}",
        'sourceUrl': held['artwork'][key]['page'], 'notes': pieces[key],
    } for key in holder.get('artwork', []) if key in pieces]


records = []
for key, art in held['artwork'].items():
    if art['kind'] != 'flag':
        continue
    h = holder_by_art[key]
    reg = register.get(art['page'], {})
    project = int(art['page'].rsplit('/', 1)[1]) if '/project/' in art['page'] else None
    vector = bool(art.get('vectorImage'))
    file = f"src/arms/artwork/{art['vectorImage'] if vector else art['image']}"
    category = {'province': 'provincial', 'crown': 'provincial', 'post-secondary': 'institutional',
                'public-body': 'institutional', 'municipal': 'municipal'}[h['group']]
    if art.get('historical'):
        category = 'historical'
    links = component_links(h, key)
    summary = ('Heraldic flag illustrated in the Canadian Heraldic Authority’s public register. '
               'This record preserves the published flag drawing and the associated register event.')
    if vector:
        summary = art['notes']
    title = art['title'].replace('Flag of the The ', 'Flag of the ').replace('Flag of The Corporation of the ', 'Flag of the ')
    date_label = art['date']
    out = {
        'id': key, 'title': title, 'category': category,
        'organization': h['name'], 'summary': summary,
        'dateLabel': date_label, 'evidence': 'official' if project else 'documented',
        'heraldryId': project,
        'heraldryIllustration': int(key.rsplit('-', 1)[1]) if project else None,
        'artwork': {
            'file': file, 'format': 'svg' if vector else 'webp',
            'kind': 'published-vector' if vector else 'raster',
            'credit': art['author'], 'license': art['licence'], 'licenseUrl': art.get('licenceUrl'),
            'sourceUrl': art['page'], 'sha256': digest(file), 'containsRaster': not vector,
            'method': (art['notes'] if vector else
                       'Existing PofBC WebP display derivative of the official register JPEG; the original acquisition is retained under ' + held['source'] + '/assets/' + art['original'] + '. No vector geometry is claimed.'),
        },
        'sources': [source('Canadian Heraldic Authority — ' + h['name'] if project else art['title'],
                           art['page'], 'primary' if project else 'collection'),
                    source('PofBC artwork acquisition and attribution', REPO + 'src/arms/artwork.json', 'collection')],
        'related': [{'label': h['name'] + ' heraldry', 'url': f"?view=arms&holder={h['id']}"}],
        'components': links,
        'reconstruction': {
            'status': 'not-needed' if vector else ('partial' if links else 'needs-reference'),
            'notes': ('A complete published vector is already held.' if vector else
                      'Reusable vector artwork is held for this organization. Match the flag’s individual charges, colours and layout before rebuilding.' if links else
                      'A matching vector flag has not yet been verified. Retain the official raster as the reference while seeking original artwork.'),
            'missing': [] if vector else (['Verified flag layout and matching charge extraction'] if links else ['Matching flag vector or separable charge artwork']),
        },
    }
    if project == 456:
        # This is an existing complete flag SVG, not a reconstruction from the
        # component badge. Preserve the CHA illustration as its primary reference.
        ref = out['artwork']
        lg = 'src/arms/images/lieutenant-governor-flag.svg'
        url = 'https://commons.wikimedia.org/wiki/File:Flag_of_the_Lieutenant-Governor_of_British_Columbia.svg'
        out['artwork'] = {
            'file': lg, 'format': 'svg', 'kind': 'published-vector',
            'credit': 'Denelson83 · Wikimedia Commons', 'license': 'Public domain, as stated on source file page',
            'sourceUrl': url, 'sha256': digest(lg), 'containsRaster': False,
            'method': 'Existing complete Commons SVG held by PofBC; unchanged artwork. A community rendering of the registered flag, not a recovered official master.',
        }
        out['references'] = [{'title': 'Canadian Heraldic Authority flag illustration', **ref}]
        out['sources'].append(source('Commons vector and attribution', url, 'collection'))
        out['summary'] = 'Royal-blue flag of office with the provincial shield, crown and gold maple-leaf wreath. Approved 1 February 1982; its 2005 Canadian registration is a separate event.'
        out['reconstruction'] = {'status': 'not-needed', 'notes': 'The complete published flag vector and a separate badge vector are held.', 'missing': []}
    if key == 'cha-345-flag-2':
        out['title'] = 'Fernie — mountain banner'
    elif key == 'cha-345-flag-3':
        out['title'] = 'Fernie — gold flag with elk badge'
    elif key == 'cha-1321-flag-2':
        out['title'] = 'Creston — quartered flag'
    elif key == 'cha-1321-flag-3':
        out['title'] = 'Creston — swan and floral wreath flag'
    elif key == 'cha-1507-flag-2':
        out['title'] = 'West Vancouver — banner of arms'
    elif key == 'cha-1508-flag-1':
        out['title'] = 'West Vancouver — blue flag with arms canton'
    elif key == 'cha-1202-flag-2':
        out['title'] = 'Lions Bay — heraldic mountain banner'
    records.append(out)


ferry_sources = [
    source('BC Ferries official change announcement, 2 April 2003', 'https://archive.news.gov.bc.ca/releases/archive/2001-2005/2003tran0017-000313.htm'),
    source('BC Ferries reconstruction provenance', REPO + 'research/identity/bc-ferries/PACKAGE.md', 'collection'),
]
for key, title, file, summary, date_label, method, extra_sources in [
    ('bc-ferries-geometric-dogwood', 'BC Ferries — geometric dogwood house flag', 'artwork/bc-ferries/legacy-geometric-flag.svg',
     'Historical green dogwood house flag. PofBC’s existing vector reconstructs the supplied flat-flag image; the exact first-use date of this geometric drawing is unresolved.',
     'Dogwood flag retired 2 April 2003; this drawing’s first use unverified',
     'Existing hand-reconstructed geometric flower and flag from the supplied ca~bcf2.gif. Colours sampled from that raster, not official colour specifications.', []),
    ('bc-ferries-1963-dogwood-interpretation', 'BC Ferries — 1963 dogwood flag interpretation', 'artwork/bc-ferries/1963-dogwood-flag-interpretation.svg',
     'A simplified vector interpretation of the illustrated green dogwood flag on the 1963 season brochure. The period illustration remains the authority for its particular contours and colour treatment.',
     'Seen in the 1963 brochure',
     'Existing PofBC normalized interpretation of the 1963 brochure illustration. It is not a recovered source master or a facsimile of every printed contour.',
     [source('Original 1963 BC Toll Authority Ferry System brochure, hosted by ExploreNorth', 'https://explorenorth.com/bc/bc_ferries-1963.html', 'primary')]),
]:
    records.append({
        'id': key, 'title': title, 'category': 'maritime', 'organization': 'BC Ferries',
        'summary': summary, 'dateLabel': date_label, 'evidence': 'documented',
        'artwork': {'file': file, 'format': 'svg', 'kind': 'reconstruction', 'credit': 'PofBC reconstruction from historical BC Ferries reference artwork',
                    'license': 'Historical design rights retained by the respective holders; no open artwork licence asserted',
                    'sourceUrl': REPO + 'research/identity/bc-ferries/PACKAGE.md', 'sha256': digest(file), 'containsRaster': False, 'method': method},
        'sources': ferry_sources + extra_sources,
        'related': [{'label': 'BC Ferries identity collection', 'url': '?view=gallery&collection=bc-ferries'}],
        'components': [{'id': 'piece-bc-ferries-dogwood', 'label': 'Geometric dogwood symbol', 'file': 'artwork/bc-ferries/legacy-geometric-dogwood.svg',
                        'sourceUrl': REPO + 'research/identity/bc-ferries/PACKAGE.md', 'notes': 'Reusable reconstructed flower from the same flat-flag reference; do not substitute it for the separately drawn 1963 flower.'}] if key == 'bc-ferries-geometric-dogwood' else [],
        'reconstruction': {'status': 'not-needed', 'notes': 'A labeled reconstruction is already held. Original historical master artwork and exact colour specifications remain open leads.', 'missing': []},
    })

ferry_1963 = next(r for r in records if r['id'] == 'bc-ferries-1963-dogwood-interpretation')
ferry_1963_reference = 'flags/reconstructed/bc-ferries-1963-brochure-source.jpg'
ferry_1963['references'] = [{
    'title': 'Original 1963 season brochure — cover with illustrated dogwood flag',
    'file': ferry_1963_reference, 'format': 'jpg', 'kind': 'raster', 'containsRaster': True,
    'credit': 'British Columbia Toll Authority Ferry System, 1963; scan hosted by ExploreNorth',
    'license': 'Original publication and scan rights retained by their respective holders; no open licence asserted',
    'sourceUrl': 'https://explorenorth.com/bc/bc_ferries-1963.html',
    'originalUrl': 'https://explorenorth.com/bc/images/bc_ferries-1963a.jpg',
    'sha256': digest(ferry_1963_reference),
    'method': 'Unmodified source JPEG downloaded from the cited brochure page on 6 December 2026. The lower cover contains the illustrated flag used by the reconstruction.',
}]
ferry_geometric = next(r for r in records if r['id'] == 'bc-ferries-geometric-dogwood')
ferry_geometric_reference = 'flags/reconstructed/bc-ferries-geometric-dogwood-source.gif'
ferry_geometric['references'] = [{
    'title': 'Geometric dogwood flag — exact source GIF',
    'file': ferry_geometric_reference, 'format': 'gif', 'kind': 'raster', 'containsRaster': True,
    'credit': 'Jarig Bakker, 13 December 2005 · Flags of the World',
    'license': 'Flags of the World artwork; rights retained by the credited artist',
    'sourceUrl': 'https://www.crwflags.com/fotw/flags/ca_bcfer.html',
    'originalUrl': 'https://www.crwflags.com/fotw/images/c/ca~bcf2.gif',
    'sha256': digest(ferry_geometric_reference),
    'method': 'Unmodified source GIF recovered from the actual FOTW image link on 6 December 2026. Its 3,787 bytes and SHA-256 match the ca~bcf2.gif recorded in the original user-supplied reference manifest exactly.',
}]
ferry_geometric['sources'].append(source('Flags of the World — original geometric dogwood source drawing and attribution', 'https://www.crwflags.com/fotw/flags/ca_bcfer.html', 'collection'))


extra_pieces = [
    ('bc-ferries-dogwood', 'BC Ferries — geometric dogwood symbol', 'artwork/bc-ferries/legacy-geometric-dogwood.svg', 'reconstruction',
     'Standalone reconstructed flower used by the geometric house-flag reconstruction. Its contour is specific to that source and is not a replacement for the 1963 illustrated flower.',
     'PofBC reconstruction from the supplied historical GIF', REPO + 'research/identity/bc-ferries/PACKAGE.md'),
    ('spirit-of-bc-waving-flag', 'Spirit of BC — waving flag symbol', 'artwork/flag/spirit-of-bc-flag.svg', 'published-vector',
     'The existing twelve-shape waving provincial flag symbol used in historical government signatures. This is a printed identity component; its curved outline is not a flat physical-flag specification.',
     'User-supplied historical identity vector, retained by PofBC', REPO + 'artwork/flag/spirit-of-bc-flag.svg'),
    ('bc-transit-flag-logo', 'BC Transit — historical flag-shaped logo', 'artwork/bc-transit/bc-transit-flag.svg', 'source-vector',
     'Existing vector artwork of the flag-shaped historical logo. Its file name does not establish a flown textile flag; keep it as an identity component until separate flag evidence is located.',
     'BC Transit source drawing selected from a service-plan cover and supplied to PofBC', REPO + 'artwork/bc-transit/bc-transit-flag.svg'),
    ('bc-youth-right-flag', 'BC Youth — flag at right', 'identity-collected/bc-youth/right-flag.svg', 'reconstruction',
     'Reconstructed youth-program identity reusing the provincial waving-flag paths. This printed wordmark is a component reference, not evidence for an independently flown BC Youth flag.',
     'PofBC reconstruction, using the existing Spirit of BC flag paths', 'https://saltspringarchives.com/driftwood/1989/v30n40Oct4-1989A.pdf#page=3'),
    ('bc150-anniversary-mark', 'BC150 — native anniversary mark', 'identity-collected/bc-150-years/bc-150-years.svg', 'source-vector',
     'The anniversary lettering, numerals and sunburst survive as 102 native paths from a 2008 provincial publication. The photographed anniversary flag uses a light-on-blue treatment; this blue-and-gold print colourway is a reusable component, not a finished flag.',
     'Province of British Columbia, Ministry of Energy, Mines and Petroleum Resources; native PDF extraction retained by PofBC',
     'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/electricity-alternative-energy/energy-efficiency/eebs-2008-web.pdf#page=28'),
]
for key, title, file, kind, note, credit, url in extra_pieces:
    components.append({
        'id': f'piece-{key}', 'title': title, 'summary': note,
        'file': file, 'format': 'svg', 'kind': kind, 'credit': credit,
        'license': 'No open artwork licence asserted; preserve the source and reconstruction credits',
        'sourceUrl': url, 'sha256': digest(file), 'sources': [source(title + ' source record', url, 'collection')],
        'related': [], **({'darkBackground': True} if key == 'bc-transit-flag-logo' else {}),
    })


SFU_SOURCE = 'https://web.archive.org/web/20151031032443id_/http://www.sfu.ca/content/sfu/clf/_jcr_content/main_content/download/file.res/SFU_brand_guidelines_May2015.pdf'
SFU_SOURCES = [source('Simon Fraser University — May 2015 brand guidelines', SFU_SOURCE, locator='Printed page 5 / PDF page 7'),
               source('Simon Fraser University — heraldic flag grant', 'https://www.gg.ca/en/heraldry/public-register/project/1393')]
sfu_links = []
for key, label in [('book-left', 'Left open book'), ('book-centre', 'Centre open book'), ('book-right', 'Right open book'),
                   ('strawberry-flower', 'Strawberry flower (fraise)'), ('antique-crown', 'Antique crown')]:
    file = f'flags/reconstructed/sfu-{key}.svg'
    identifier = f'piece-sfu-{key}'
    note = 'The original source charge paths, paint order, fills and outlines are retained; PofBC isolates the charge and applies no redraw or font substitution.'
    components.append({
        'id': identifier, 'title': 'SFU — ' + label.lower(), 'summary': note,
        'file': file, 'format': 'svg', 'kind': 'source-vector',
        'credit': 'Simon Fraser University; native charge isolated from its May 2015 brand guidelines by PofBC',
        'license': 'Copyright Simon Fraser University; no open reuse licence asserted',
        'sourceUrl': SFU_SOURCE, 'sha256': digest(file), 'sources': SFU_SOURCES,
        'related': [{'label': 'SFU banner reconstruction', 'url': '?view=flags&flag=cha-1393-flag-2'}],
    })
    sfu_links.append({'id': identifier, 'label': label, 'file': file, 'sourceUrl': SFU_SOURCE, 'notes': note})
sfu = next(r for r in records if r['id'] == 'cha-1393-flag-2')
sfu['references'] = [{'title': 'Canadian Heraldic Authority flag illustration', **sfu['artwork']}]
sfu_file = 'flags/reconstructed/sfu-banner-reconstruction.svg'
sfu['artwork'] = {
    'file': sfu_file, 'format': 'svg', 'kind': 'reconstruction',
    'credit': 'PofBC flag composition using unchanged native Simon Fraser University charge paths',
    'license': 'Copyright in source charges remains with Simon Fraser University; no open reuse licence asserted',
    'sourceUrl': SFU_SOURCE, 'sha256': digest(sfu_file), 'containsRaster': False,
    'method': 'Books, strawberry flowers and antique crowns are isolated unchanged from the held native 2015 colour arms. A square flag field, counterchanged border and uniform charge placements are composed against the 2007 register illustration. The layout is a reconstruction, not a recovered flag master or an official manufacturing specification.',
}
sfu['title'] = 'Simon Fraser University — banner of arms'
sfu['summary'] = 'A square reconstruction of the three-book heraldic banner, built from native vector charges already held in PofBC. The official flag illustration remains available for comparison.'
sfu['sources'].extend(SFU_SOURCES)
sfu['components'] = sfu_links
sfu['reconstruction'] = {'status': 'not-needed', 'notes': 'A source-geometry reconstruction is held, with five separately downloadable native charge files. Original official flag artwork and manufacturing specifications remain open leads.', 'missing': []}


def output(relative, content):
    path = ROOT / relative
    data = json.dumps(content, ensure_ascii=False, indent=2) + '\n'
    if '--check' in sys.argv:
        if not path.exists() or path.read_text() != data:
            raise SystemExit(f'{relative} is missing or out of date')
    else:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(data)


output('src/flags/data/existing.json', records)
output('src/flags/data/components.json', components)
print(f'{len(records)} existing flag records; {len(components)} reusable vector components')
