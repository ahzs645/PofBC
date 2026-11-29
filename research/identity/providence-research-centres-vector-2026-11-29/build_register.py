"""Writes source-register.json for the two provincial research centres at St. Paul's Hospital.

Run from the repository root:
python3 -I research/identity/providence-research-centres-vector-2026-11-29/build_register.py

The BC Centre on Substance Use and the BC Centre for Excellence in HIV/AIDS are not Crown bodies.
Both are provincial resources housed with Providence Health Care. Their websites serve only raster
logos (bccsu-logo-web.png, cropped-bccfe-logo-web.png), so all four files here come from the centres'
own PDFs, extracted with scripts/pdf_vector_region.py from the recipes below: native paths, with
glyphs as outlines. Nothing is traced, retyped or recoloured. Hashes, sizes and counts are read from
the files.
"""
import hashlib
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CHECKED = '2026-11-29'
PDF = 'native-pdf-vector-extraction'

BCCSU = 'bc-centre-on-substance-use'
BCCFE = 'bc-centre-for-excellence-in-hiv-aids'

BODIES = [
    {'id': BCCSU, 'name': 'British Columbia Centre on Substance Use', 'shortName': 'BCCSU', 'from': 2017,
     'notes': 'A provincially networked centre for research, education and clinical guidance on substance use, '
              'housed within Providence Health Care and Providence Research and also a UBC Faculty of Medicine '
              'research centre. Its square symbol is a network of lines and nodes beside the three-line wordmark.'},
    {'id': BCCFE, 'name': 'British Columbia Centre for Excellence in HIV/AIDS', 'shortName': 'BC-CfE', 'from': 1992,
     'notes': 'A provincial HIV/AIDS research, treatment and education centre at St. Paul\'s Hospital, Providence '
              'Health Care. It runs the Drug Treatment Program, the only source of government-funded antiretroviral '
              'therapy in BC. Its round symbol sets a rising sun over a handshake.'},
]

ASSETS = [
    {'bodyId': BCCSU, 'id': 'bccsu-signature-2016', 'label': 'BC Centre on Substance Use signature',
     'file': 'bccsu-signature-2016.svg', 'evidenceType': PDF, 'publisher': 'British Columbia Centre on Substance Use',
     'sourcePage': 'https://www.bccsu.ca/',
     'sourceUrl': 'https://www.bccsu.ca/wp-content/uploads/2016/11/Peer-SEP.pdf',
     'sourceLocator': 'Page 1, top left (research summary: the impact of a drug user-run outreach-based syringe exchange program)',
     'sourceFile': 'Peer-SEP.pdf', 'sourceDate': '2016-11-15',
     'dateNote': 'The PDF\'s creation date (Adobe InDesign CS6); the centre\'s site lists the upload on 16 November 2016. '
                 'A sighting, not the design\'s adoption. The centre\'s About page gives 2017 as the year it was established, '
                 'so the signature was in use before the formal start.',
     'darkBackground': False,
     'fidelityNote': 'Extracted from the PDF\'s own paths. The network lines and nodes are openings in the grey square, '
                     'not white ink, so they take the colour of whatever lies behind the mark. The centre\'s white reverse '
                     '(bccsu-signature-reverse-2017) is its published version for dark grounds.',
     'recipe': {'page': 1, 'region': [30, 50, 275, 140]},
     'sourceSha256': 'a3bf0e27d954023aa73f3d5c85d96ecb27279baa1f5df387b6461cbdf9c39e11'},
    {'bodyId': BCCSU, 'id': 'bccsu-signature-reverse-2017', 'label': 'BC Centre on Substance Use signature (white)',
     'file': 'bccsu-signature-reverse-2017.svg', 'evidenceType': PDF,
     'publisher': 'British Columbia Centre on Substance Use; British Columbia. Ministry of Health; British Columbia. Ministry of Public Safety and Solicitor General',
     'sourcePage': 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/216346',
     'sourceUrl': 'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/e1b7142d-46a4-425c-b2a7-9e25a6003ac4/content',
     'sourceLocator': 'Cover, lower right (page 2 of the Library\'s download, after its own cover sheet)',
     'sourceFile': 'A guideline for the clinical management of opioid use disorder (bc_oud_guidelines.pdf)', 'sourceDate': '2017',
     'dateNote': 'Published in 2017 by the Ministry of Health with the centre. The text says it becomes the provincial '
                 'guideline after June 5, 2017. A sighting, not the design\'s adoption.',
     'darkBackground': True,
     'fidelityNote': 'Extracted from the PDF\'s own paths: the published white reverse, with the symbol drawn as lines and '
                     'nodes alone, without the square. A page number set beside the mark is left out. The Legislative Library '
                     'adds a cover sheet to each download, so a copy\'s hash differs from the stored file (MD5 '
                     '23df67cab73600bb9140afc7fd1bf871); this extraction is byte-identical from two separate downloads.',
     'recipe': {'page': 2, 'region': [380, 660, 612, 792], 'excludeBoxes': [[560, 735, 576, 760]]},
     'sourceSha256': '3520b97fba72ff684c505b0208242753b9a054715e8ba84cb437ac8a4034f1c6'},
    {'bodyId': BCCFE, 'id': 'bccfe-signature-2024', 'label': 'BC Centre for Excellence in HIV/AIDS signature',
     'file': 'bccfe-signature-2024.svg', 'evidenceType': PDF, 'publisher': 'British Columbia Centre for Excellence in HIV/AIDS',
     'sourcePage': 'https://bccfe.ca/',
     'sourceUrl': 'https://bccfe.ca/wp-content/uploads/2026/09/bccfe_pv_2024_annualreport_public_final.pdf',
     'sourceLocator': 'Page 1, lower left (BC Centre for Excellence in HIV/AIDS Pharmacovigilance Initiative, Annual Report: 2024)',
     'sourceFile': 'bccfe_pv_2024_annualreport_public_final.pdf', 'sourceDate': '2026-08-28',
     'dateNote': 'The PDF\'s creation date; the report covers 2024. A sighting, not the design\'s adoption. The same '
                 'signature heads the Drug Treatment Program monthly reports from 2015 to 2023.',
     'darkBackground': False,
     'fidelityNote': 'Extracted from the PDF\'s own paths: the sun and handshake symbol with the serif wordmark. The '
                     'address line set below it in the report is left out.',
     'recipe': {'page': 1, 'region': [70, 660, 245, 706]},
     'sourceSha256': '8f43f040065d3ffe54c7960182ceec39468b16b86ecc7de8d3996d5b05e3a9a7'},
    {'bodyId': BCCFE, 'id': 'bccfe-signature-reverse-2026', 'label': 'BC Centre for Excellence in HIV/AIDS signature (white)',
     'file': 'bccfe-signature-reverse-2026.svg', 'evidenceType': PDF, 'publisher': 'British Columbia Centre for Excellence in HIV/AIDS',
     'sourcePage': 'https://bccfe.ca/',
     'sourceUrl': 'https://bccfe.ca/wp-content/uploads/2026/09/bc-cfe_research_report_2026-q1.pdf',
     'sourceLocator': 'Page 1, top left (Key outputs, research, policy & innovation, reporting period 2026 Q1)',
     'sourceFile': 'bc-cfe_research_report_2026-q1.pdf', 'sourceDate': '2026-08-14',
     'dateNote': 'The PDF\'s creation date. A sighting, not the design\'s adoption.',
     'darkBackground': True,
     'fidelityNote': 'Extracted from the PDF\'s own paths: the published one-colour white reverse.',
     'recipe': {'page': 1, 'region': [5, 5, 250, 80]},
     'sourceSha256': 'b5f8a00c1dc35fcf8471744e9dac6aa40b59f78724f0a676481dd509d36a5bd0'},
]


def verify(svg):
    return {
        'genuineVectorVerified': True,
        'embeddedImages': len(re.findall(r'<image\b', svg)),
        'textElements': len(re.findall(r'<text\b', svg)),
        'externalResources': re.findall(r'(?:href|src)="(https?:[^"]+)"', svg),
        'paths': len(re.findall(r'<path\b', svg)),
    }


def main():
    assets = []
    for spec in ASSETS:
        spec = dict(spec)
        recipe = spec.pop('recipe')
        source_sha = spec.pop('sourceSha256')
        relative = f"identity-collected/{spec['bodyId']}/{spec.pop('file')}"
        data = (ROOT / 'public' / relative).read_bytes()
        checks = verify(data.decode('utf-8'))
        if checks['embeddedImages'] or checks['textElements'] or checks['externalResources']:
            raise SystemExit(f'{relative} is not pure vector: {checks}')
        assets.append({
            **spec, 'file': relative, 'format': 'svg', 'isVector': True, 'supplied': False, 'reconstruction': False,
            'role': 'current', 'observedDate': CHECKED,
            'notes': next(body['notes'] for body in BODIES if body['id'] == spec['bodyId']),
            'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data),
            'verification': checks,
            'extraction': {'tool': 'scripts/pdf_vector_region.py', 'page': recipe['page'], 'regionPoints': recipe['region'],
                           **({'excludeBoxes': recipe['excludeBoxes']} if 'excludeBoxes' in recipe else {}),
                           'sourceSha256': source_sha,
                           'method': 'MuPDF page SVG with glyphs as outlines; only the elements drawn inside the region kept, unchanged.'},
        })
    register = {
        'reviewed': CHECKED,
        'bodies': [{'id': body['id'], 'name': body['name'], 'shortName': body['shortName'],
                    'kind': 'health-authority', 'from': body['from'], 'to': None, 'current': True, 'observedDate': CHECKED,
                    'notes': body['notes'], 'assets': []} for body in BODIES],
        'sources': [
            {'title': 'BCCSU: About', 'url': 'https://www.bccsu.ca/about/',
             'note': '"an academic health science centre housed within Providence Health Care (PHC) and Providence Research and is also a University of British Columbia (UBC) Faculty of Medicine research centre"; "established in 2017".'},
            {'title': 'BCCSU: About CRISM BC', 'url': 'https://www.bccsu.ca/about-crism-bc/',
             'note': 'The CIHR-funded BC node of the Canadian Research Initiative in Substance Matters, "Based within the BC Centre on Substance Use".'},
            {'title': 'BC-CfE: About', 'url': 'https://bccfe.ca/about/',
             'note': '"established in 1992"; "As a key provincial resource, the BC-CfE serves all BC health authorities"; "the only source of government-funded antiretroviral therapy for treatment of individuals living with HIV in BC, conducted through the Drug Treatment Program".'},
        ],
        'leads': [
            {'body': BCCSU, 'note': 'The site header is raster (bccsu-logo-web.png and bccsu-logo-retina.jpg, uploaded October 2016; the JPG\'s Photoshop metadata is dated 2 October 2016). The 2023 OUD guideline update draws the white reverse twice, overlaid, so it was not used. The 2024/25 education report is a Canva export.'},
            {'body': BCCSU, 'note': 'No record of the Province\'s announcement of the centre was found; the Legislative Library holds 563 of its publications, the earliest from 2017.'},
            {'body': BCCFE, 'note': 'The site header is a white raster for dark grounds (cropped-bccfe-logo-web.png, November 2024). The Drug Treatment Program monthly reports (2015 to 2023) carry the same signature in their grey head band, the symbol in colour and the wordmark in white; the May 2015 band is a placed image.'},
            {'body': BCCFE, 'note': 'The centre opened in 1992. Its earliest Library items are from 2010 and 2013. Whether the sun and handshake signature dates from 1992 is open: find a 1990s publication or letterhead.'},
        ],
        'assets': assets,
    }
    (HERE / 'source-register.json').write_text(json.dumps(register, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    for asset in assets:
        print(asset['id'], asset['verification'])


if __name__ == '__main__':
    main()
