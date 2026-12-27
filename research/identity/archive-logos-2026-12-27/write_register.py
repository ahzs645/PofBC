"""Write source-register.json and src/gallery/archiveLogos20261227.json from extraction.json and the
account of each file below.

The register holds the bodies that scripts/build-collected-marks.mjs builds (the acquisition
inventory's, and the four this package brings) and two timelines' specimens (WorkSafeBC, PreparedBC).
The JSON in src/gallery holds the rest, whose collections are kept there (src/gallery/vectorRecovery.js).
"""
import hashlib
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
extraction = json.loads((HERE / 'extraction.json').read_text())
compared = json.loads((HERE / 'comparison.json').read_text())
HANDLE = 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/'
CONTENT = 'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/{}/content'
SIGHTING = 'This is a sighting, not the design’s adoption.'
REPORT = 'The report is for {}; its printing day is not given. ' + SIGHTING


def also(date, handle, label):
    return {'date': date, 'source': f'{HANDLE}{handle}', 'label': label}


def asset(asset_id, label, version, date, title, where, notes, date_note, publisher, **more):
    """One file's record. Whatever differs from the usual comes in `more`."""
    e = extraction[asset_id]
    vector = e['file'].endswith('.svg')
    shaded = e.get('counts', {}).get('gradients')
    if vector:
        counts, overlap = e['counts'], compared[asset_id]['overlap']
        shapes = ' and '.join(part for part in (f'{counts["paths"]} shapes' if counts['paths'] else '', f'{counts["glyphs"]} letters, as outlines from the font in the file' if counts['glyphs'] else '') if part)
        fidelity = (f'{shapes[0].upper()}{shapes[1:]}, taken from the page itself in its own colours. Nothing is traced or redrawn.'
                    + (f' The PDF’s {shaded} shadings are kept as gradients between the same colours.' if shaded else '')
                    + (f' Drawn over the page, the two overlap by {overlap:.0%}.' if overlap > .9 else ' The page prints it over a photograph, so the overlap is not measured; the shapes were compared by eye.'))
    else:
        fidelity = more.pop('fidelity')
    record = {
        'id': asset_id, 'label': label, 'designLabel': label, **({'versionLabel': version} if version else {}),
        'file': e['file'], 'format': 'svg' if vector else 'png', 'isVector': vector, 'containsRaster': not vector,
        'supplied': False, 'reconstruction': False, 'publisher': publisher,
        'sourcePage': f'{HANDLE}{e["handle"]}', 'sourceUrl': CONTENT.format(e['bitstream']),
        'sourceLocator': where, 'sourceFile': title, 'sourceDate': date, 'dateNote': date_note, 'observedDate': '2026-12-27',
        'evidenceType': ('native-pdf-vector-extraction-with-converted-gradients' if shaded else 'native-pdf-vector-extraction') if vector
        else 'official-publication-scan-crop' if 'region' in e['crop'] else 'official-pdf-raster-extraction',
        'notes': notes, 'fidelityNote': fidelity,
        'extraction': {'method': 'research/identity/archive-logos-2026-12-27/extract.py', 'pdfPage': e['page'], 'pdfSha256': e['pdfSha256'],
                       **({'pdfBounds': e['pdfBounds']} if vector else {})},
        'sha256': e['sha256'], 'bytes': e['bytes'], 'darkBackground': False,
        **({} if vector else {'previewWidth': e['pixels'][0], 'previewHeight': e['pixels'][1]}),
        **more}
    if vector:
        # The ground the source prints it on: the display copy for that ground keeps the source's own inks.
        record['sourceGround'] = 'dark' if record['darkBackground'] else 'light'
        record['verification'] = {'genuineVectorVerified': True, 'embeddedImages': 0, 'textElements': 0, 'externalResources': [], 'paths': counts['paths'], 'glyphs': counts['glyphs']}
    return record


FPSC, VCCEP, RTP = 'Forensic Psychiatric Services Commission', 'Vancouver Convention Centre Expansion Project Ltd.', 'Rapid Transit Project 2000 Ltd.'
LSC, MCC, WCB = 'Legal Services Commission', 'Motor Carrier Commission', 'Workers’ Compensation Board of British Columbia'
RBCM, PREPARED = 'Royal British Columbia Museum', 'PreparedBC'
FPSC_TAG = 'Initials and name, with tagline'
FPSC_NOTES = 'The initials F, P, S and C in a square of four, two upright rules, and the name in spaced capitals. Below it: “An agency of the Provincial Health Services Authority”.'
VCCEP_NOTES = 'The convention centre’s sails and long roof over the harbour, inside a curved panel crossed by a wave, over the project’s name between rules.'
RTP_NOTES = '“RapidTransit” in heavy italic over “Project2000” in light italic. The company built the Millennium Line.'
LSC_NOTES = 'The three words of the name in calligraphic lettering after an old book hand, set to the right.'
SEAL_NOTES = 'The provincial coat of arms, ringed by BRITISH COLUMBIA above and MOTOR CARRIER COMMISSION below.'
WCB_NOTES = 'British Columbia with the coast’s islands, shaped with a hand to shelter a worker, beside the board’s name on three lines.'
WCB_STACK = 'The same symbol and lettering, with the province and worker set into the end of the name.'
PREP_NOTES = 'The BC mark, an upright rule and “PreparedBC”, all in one colour.'
HANDS = 'Two hands closed round a worker, beside or above “Workmen’s Compensation Board of British Columbia”. The board says it stood for protection for workers.'

inventory_assets = [
    {'bodyId': 'forensic-psychiatric-services-commission', **asset('fpsc-2004-tagline', FPSC_TAG, 'Grey and teal · 2003/04 report', '2003/04', '2003/2004 annual report', 'PDF page 2, centre right', FPSC_NOTES, REPORT.format('2003/04'), FPSC)},
    {'bodyId': 'forensic-psychiatric-services-commission', **asset('fpsc-2003-tagline-pale-blue', FPSC_TAG, 'Pale blue · 2002/03 report', '2002/03', '2002/2003 annual report', 'PDF page 2, top', FPSC_NOTES + ' The report prints it in two pale blues on dark blue, and its tagline is upright rather than italic.', REPORT.format('2002/03'), FPSC, variantOf='fpsc-2004-tagline', darkBackground=True)},
    {'bodyId': 'forensic-psychiatric-services-commission', **asset('fpsc-2005-tagline-white', FPSC_TAG, 'White · 2004/05 report', '2004/05', '2004/2005 annual report', 'Front cover, PDF page 2, top', FPSC_NOTES, REPORT.format('2004/05'), FPSC, variantOf='fpsc-2004-tagline', darkBackground=True)},
    {'bodyId': 'forensic-psychiatric-services-commission', **asset('fpsc-2002-name', 'Initials and name', None, '2001/02', '2001/2002 annual report', 'Front cover, PDF page 2, foot', 'The initials F, P, S and C in a square of four, two upright rules, and the name in spaced capitals, with no tagline.', REPORT.format('2001/02'), FPSC)},
    {'bodyId': 'vancouver-convention-centre-expansion-project', **asset('vccep-2004-blue', 'Sails over the harbour', 'Full colour · December 2004', '2004-12', 'Neighbourhood Notes, issue 1, December 2004', 'PDF page 2, left of the masthead', VCCEP_NOTES, SIGHTING, VCCEP,
        alsoSeen=[also('2003/04', 302931, '2003/04 annual report, front cover, PDF page 2'), also('2007/08', 312814, '2007/08 annual service plan report, front cover, PDF page 2')])},
    {'bodyId': 'vancouver-convention-centre-expansion-project', **asset('vccep-2005-grey', 'Sails over the harbour', 'Grey · 2004/05 report', '2004/05', '2004/2005 annual service plan report', 'Front cover, PDF page 2, lower right', VCCEP_NOTES, REPORT.format('2004/05'), VCCEP, variantOf='vccep-2004-blue')},
    {'bodyId': 'rapid-transit-project-2000', **asset('rtp2000-1999-white', 'RapidTransit Project2000', 'White · May 1999 report', '1999-05', 'Status report, May 1999', 'Front cover, PDF page 2, foot', RTP_NOTES, SIGHTING, RTP, darkBackground=True,
        alsoSeen=[also('1998-11-30', 317728, 'Project description of 30 November 1998, PDF page 2 (scan)'), also('1998/99', 283365, 'First annual report, front and back covers, PDF page 2')])},
    {'bodyId': 'rapid-transit-project-2000', **asset('rtp2000-2001-black', 'RapidTransit Project2000', 'Black and grey · May 2001 (image)', '2001-05', 'Financial update, May 2001', 'PDF page 3, lower left', RTP_NOTES + ' This printing sets “Rapid” and “Project” in black, and “Transit” and “2000” in grey.', SIGHTING, RTP, variantOf='rtp2000-1999-white',
        fidelity='The document’s own bitmap, 757 × 208 pixels, unchanged. No vector in these colours has been found.')},
    {'bodyId': 'municipality-shishalh-nation-government-district', **asset('shishalh-government-district-2024', 'Two-headed bird over the District’s name', 'As printed on the minutes', '2024-12-19', 'District council minutes, 19 December 2024, in the 2023 statement of financial information', 'PDF page 16, top', 'The heading of the District council’s minutes: a two-headed bird with outspread wings over SHISHALH NATION GOVERNMENT DISTRICT. The artist is not named.', 'The minutes are dated 19 December 2024. ' + SIGHTING, 'shíshálh Nation Government District',
        fidelity='The page’s own heading, drawn at 400 dpi with nothing changed. The bird is a 350 × 200 pixel bitmap in the file. It is Indigenous artwork, so it is not traced, redrawn or recoloured here.')},
    {'bodyId': 'municipality-shishalh-nation-government-district', **asset('shishalh-government-district-2024-emblem', 'Two-headed bird over the District’s name', 'The bird alone (image)', '2024-12-19', 'District council minutes, 19 December 2024, in the 2023 statement of financial information', 'PDF page 16, top', 'The bird from the same heading, without the name.', 'The minutes are dated 19 December 2024. ' + SIGHTING, 'shíshálh Nation Government District', variantOf='shishalh-government-district-2024',
        fidelity='The document’s own bitmap, 350 × 200 pixels, unchanged. It is Indigenous artwork, so it is not traced, redrawn or recoloured here.')},
    {'bodyId': 'bc-community-financial-services-corporation', **asset('four-corners-2001', 'Four Corners Community Savings', None, '2001-08-09', 'Capital adequacy letter, 9 August 2001', 'Letterhead, PDF page 2, top', 'Four Corners Community Savings was the corporation’s trading name. The mark shows a bank building in a square frame, with the name. The letterhead gives its branch as 390 Main Street, Vancouver.', 'The letter is dated 9 August 2001. ' + SIGHTING, 'B.C. Community Financial Services Corporation',
        fidelity='A crop of the Legislative Library’s grey scan of the letter, about 200 dpi, unretouched. No larger or vector copy has been found.')},
    {'bodyId': 'legal-services-commission', **asset('lsc-1978-red', 'Calligraphic wordmark', 'Red · 1977/78 report', '1977/78', '1977/78 annual report', 'Front cover, PDF page 2, upper right', LSC_NOTES, REPORT.format('1977/78'), LSC,
        alsoSeen=[also('1977-10', 210687, 'Bulletin, October 1977, white in the masthead, PDF page 2'), also('1978-11', 210690, 'Bulletin, November 1978, white in the masthead, PDF page 2')],
        fidelity='A crop of the Legislative Library’s 300-dpi colour scan, unretouched. The mark is printed on the paper, so its red is the scan’s.')},
    {'bodyId': 'legal-services-commission', **asset('lsc-1977-black', 'Calligraphic wordmark', 'Black · 1976/77 report', '1976/77', '1976/77 annual report', 'Front cover, PDF page 2, upper right', LSC_NOTES, REPORT.format('1976/77'), LSC, variantOf='lsc-1978-red',
        fidelity='A crop of the Legislative Library’s 300-dpi scan, turned upright and otherwise unretouched.')},
    {'bodyId': 'motor-carrier-commission', **asset('mcc-2000-seal', 'Seal', 'Black · 1999/2000 report', '1999/2000', '60th annual report, 1999/2000', 'Front cover, PDF page 2, upper centre', SEAL_NOTES, REPORT.format('1999/2000'), MCC,
        fidelity='The page’s own seal, drawn at 600 dpi with nothing changed. The arms are a bitmap in the file and the lettering is type, so it is not vector artwork.')},
    {'bodyId': 'motor-carrier-commission', **asset('mcc-1994-seal', 'Seal', 'Black · 1993/94 report (scan)', '1993/94', '54th annual report, 1993/1994', 'Front cover, PDF page 2, upper centre', SEAL_NOTES, REPORT.format('1993/94'), MCC, variantOf='mcc-2000-seal',
        fidelity='A crop of the Legislative Library’s 300-dpi black-and-white scan. The specks are the scan’s.')},
    {'bodyId': 'motor-carrier-commission', **asset('mcc-2001-cover-signature', 'Report cover with the Province’s mark', None, '2001', 'Performance plan, 2001/2002–2003/2004', 'Front cover, PDF page 2', 'The Province’s own mark over the commission’s name and three shaded bars, from the cover of its 2001 performance plan. It is a cover layout, and no source says it replaced the seal.', 'The Legislative Library dates the plan 2001. ' + SIGHTING, MCC,
        fidelity='The cover’s own bitmap, 1550 × 1302 pixels, unchanged.')},
    {'bodyId': 'bc-hog-marketing-commission', **asset('bc-pork-2019', 'BC Pork', None, '2019-06-01', 'Public Accountability and Reporting Project, 2018 reporting period', 'Front cover, PDF page 2, top', 'BC Pork is the industry’s brand, not the commission’s own logo. The commission put it on the cover of its report of 1 June 2019: a pig’s profile in a gold disc, “BC pork” and “Proudly Grown Close to Home”.', 'The report is dated 1 June 2019. ' + SIGHTING, 'British Columbia Hog Marketing Commission', markRole='industry',
        fidelity='The document’s own bitmap, 147 × 164 pixels, unchanged. No larger or vector copy has been found.')},
    {'bodyId': 'icbc', **asset('icbc-1999-square-sans', 'Square sans badge', 'Black and white · 1999 report', '1999', '1999 annual report', 'Back cover, PDF page 51, centre', 'The road badge with square corners and “ICBC” in a heavy sans.', REPORT.format('1999'), 'Insurance Corporation of British Columbia', timelineEra='icbc-square-sans',
        alsoSeen=[also('1998', 271875, 'Traffic Collision Statistics 1998, front cover, beside RoadSense, PDF page 2')])},
    {'bodyId': 'bclc', **asset('bclc-2008-sun-colour', 'Sun and waves with the full name', 'Full colour · 2008 financial statements', '2008-03-31', 'Financial statements for the year ended March 31, 2008', 'PDF page 2, top', 'A yellow sun rising over red and navy waves, beside the corporation’s name in a heavy navy italic.', 'The statements are for the year ended 31 March 2008. ' + SIGHTING, 'British Columbia Lottery Corporation', timelineEra='bclc-legacy')},
    {'bodyId': 'bc-transit', **asset('bct-2000-flag-black', 'Striped flag beside “BC Transit”', None, '1999/2000', '1999/2000 annual report', 'Front cover, PDF page 2, foot', 'The provincial flag, waving, drawn as black stripes beside “BC Transit” in a tight, heavy sans. The flag and the lettering are both drawn differently from the later flag logo.', REPORT.format('1999/2000'), 'BC Transit', timelineEra='bct-striped-flag',
        alsoSeen=[also('1991-01-18', 86517, 'The Buzzer, 18 January 1991, PDF page 2 (scan)'), also('1992-02-24', 212706, 'SkyTrain Project Report no. 217, 24 February 1992, PDF page 2 (scan)'), also('1995-03', 291443, 'Summary of Intermediate Capacity Transit System Studies, March 1995, front cover, PDF page 2 (scan)')])},
    {'bodyId': 'royal-bc-museum', **asset('rbcm-2003-one-line', 'Figures and leaf, name on one line', 'Black · 2002/03 report', '2002/03', '2002/2003 annual report', 'PDF page 6, foot', 'Two figures holding a leaf, beside “Royal BC Museum” on one line, with “Where the past lives.” below.', 'The report is for 2002/03, and says the museum introduced a new logo that year without giving the day. ' + SIGHTING, RBCM, timelineEra='rbcm-current')},
    {'bodyId': 'royal-bc-museum', **asset('rbcm-2003-square', 'Red and yellow square', 'Red and yellow · 2002/03 report', '2002/03', '2002/2003 annual report', 'Front cover, PDF page 2, upper left', 'The museum’s name on four lines in tall yellow capitals between rules, in a red square with a yellow frame.', REPORT.format('2002/03'), RBCM, timelineEra='rbcm-between',
        alsoSeen=[also('2000/01', 275185, '2000/2001 annual report, front cover, PDF page 2 (image)')])},
]
inventory_assets[-1]['fidelityNote'] += ' A picture on the cover hides the square’s lower right corner; the file draws the whole square beneath it.'

WORKSAFE = [
    asset('wcb-1999-colour', 'Province and worker beside the name', 'Full colour · 1999 report', '1999', '1999 annual report', 'PDF page 2, lower right', WCB_NOTES + ' The province is green, the hand and worker blue.', REPORT.format('1999'), WCB, timelineEra='wcb-1983'),
    asset('wcb-1997-white', 'Province and worker beside the name', 'White · 1997 report', '1997', '1997 annual report', 'Front cover, PDF page 2, lower left', WCB_NOTES, REPORT.format('1997'), WCB, timelineEra='wcb-1983', variantOf='wcb-1999-colour', darkBackground=True),
    asset('wcb-2001-stacked-black', 'Province and worker below the name', 'Black · 2001 report', '2001', 'Criminal Injury Compensation Program of British Columbia report, 2001', 'Front cover, PDF page 2, lower right', WCB_STACK, REPORT.format('2001'), WCB, timelineEra='wcb-1983'),
    asset('wcb-1998-stacked-white', 'Province and worker below the name', 'White · 1998 report', '1998', '1998 annual report', 'Front cover, PDF page 2, foot', WCB_STACK, REPORT.format('1998'), WCB, timelineEra='wcb-1983', variantOf='wcb-2001-stacked-black', darkBackground=True),
    asset('wcb-1968-hands', 'Protective hands and the name', 'Blue and black · as reprinted in 2017 (image)', '2017', '2017 Annual Report and 2018–2020 Service Plan', 'PDF page 52, second in the row of past logos', HANDS, 'The board’s 2017 report prints this small picture and says the logo was new in 1968. It gives the year only, so 1968 is a reported date.', WCB, timelineEra='wcb-1968', useDate=None,
        fidelity='The document’s own bitmap, only 112 × 34 pixels, unchanged. It comes from a publication of 2017, not from the logo’s own years. No better copy has been found, and it is not redrawn here.'),
    asset('wcb-1969-calendar', 'Protective hands and the name', 'On a January 1969 calendar (photo)', '2017', 'Statistics 2017', 'PDF page 81, photograph of a hard hat poster', HANDS, 'The calendar in the photograph is for January 1969. WorkSafeBC’s Statistics 2017 reprints it and says the logo was new in 1968.', WCB, timelineEra='wcb-1968', useDate='1969-01', variantOf='wcb-1968-hands',
        fidelity='A crop of a photograph in the report, at its own pixels. The calendar was photographed at an angle, so the logo leans.'),
]
PREPAREDBC = [
    asset('preparedbc-2024-blue', 'PreparedBC beside the BC mark', 'Blue · March 2024 guide', '2024-03', 'Earthquake and Tsunami Preparedness Guide', 'Back cover, PDF page 29, top', PREP_NOTES, 'The guide is dated March 2024. ' + SIGHTING, PREPARED, darkBackground=True),
    asset('preparedbc-2024-green', 'PreparedBC beside the BC mark', 'Green · March 2024 guide', '2024-03', 'Earthquake and Tsunami Preparedness Guide', 'Front cover, PDF page 2, top', PREP_NOTES, 'The guide is dated March 2024. ' + SIGHTING, PREPARED, darkBackground=True, variantOf='preparedbc-2024-blue'),
]

body = lambda **fields: {'to': None, 'current': False, 'status': 'asset-collected', 'observedDate': '2026-12-27', **fields, 'assets': []}
register = {
    'reviewed': '2026-12-27',
    'bodies': [
        body(id='legal-services-commission', name='Legal Services Commission', shortName='Legal Services Commission', kind='agency', **{'from': 1975}, to=1979,
             notes='The provincial commission set up in August 1975. It joined the Legal Aid Society on 1 October 1979 to form the Legal Services Society. Its wordmark is on its two annual reports and its Bulletin.'),
        body(id='motor-carrier-commission', name='Motor Carrier Commission', shortName='Motor Carrier Commission', kind='independent-regulator', **{'from': 1973}, to=2004,
             notes='The commission that regulated passenger and freight carriers from 1973 until the Passenger Transportation Board replaced it on 28 June 2004. Its seal is on its annual reports of 1993/94 and 1999/2000.'),
        body(id='bc-hog-marketing-commission', name='British Columbia Hog Marketing Commission', shortName='BC Hog Marketing Commission', kind='agency', graphNode=None, **{'from': 1980}, current=True,
             notes='No logo of the commission’s own has been found. Its report of June 2019 carries BC Pork, the industry’s brand.'),
        body(id='municipality-shishalh-nation-government-district', name='shíshálh Nation Government District', shortName='shíshálh Nation Government District', kind='self-government-district', graphNode=None, **{'from': None}, current=True,
             notes='The heading of the District council’s own minutes. The District is the local government on the shíshálh Nation’s lands. The Nation’s own logo is a separate record.'),
    ],
    'designUpdates': {
        # The wordmark is older than its 2003 vector, and the board's own two accounts of it disagree.
        'vector-worksafe-2003-serif-source-vector': {
            'alsoSeen': [also('1996', 275395, '1996 annual report, front cover, above the 1983 logo, PDF page 2 (image)')],
            'dateNote': 'The vector is from the 2003 annual report, whose PDF was created in April 2004. The sources disagree on when the wordmark began: it is on the cover of the 1996 annual report, but the board’s 2017 annual report (PDF page 52) says it started using the name WorkSafe in 1998. Neither gives a day.'},
        'bc-housing-houses': {
            'alsoSeen': [also('1994/95', 277316, '1994/95 annual report, front cover, PDF page 2; page 15 calls it BC Housing’s new corporate identity')],
            'dateNote': '2010 is the trademark’s advertisement. The 1994/95 annual report has the logo on its cover and says it was introduced with the launch of HOMES BC, without giving a day.'},
        **{design: {
            'alsoSeen': [also('2021/22', 307860, '2021/22 annual report, the flower alone, PDF page 8')],
            'dateNote': 'The file was uploaded on 9 November 2023. The 2021/22 annual report says the Tribunal began using the logo in August 2021. It gives the month only, so this is not dated as an adoption.',
            'notes': 'A flower of grey petals around a gold hexagon, with the Tribunal’s name. The 2021/22 annual report says Alice Joe designed it, and that the flower is oceanspray.'}
           for design in ('bchrt-primary-colour-2023', 'bchrt-secondary-colour-2023')},
    },
    'assets': inventory_assets + [{'program': 'worksafebc', **a} for a in WORKSAFE] + [{'program': 'prepared-bc', **a} for a in PREPAREDBC],
}
(HERE / 'source-register.json').write_text(json.dumps(register, indent=2, ensure_ascii=False) + '\n')

C2T2, HCTF, PCC = 'Centre for Curriculum, Transfer and Technology', 'Habitat Conservation Trust Foundation', 'Provincial Capital Commission'
HCTF_NOTES = 'The circle contains blue water, a teal sky and green reeds.'
PCC_NOTES = 'The dome of the Parliament Buildings, drawn as four curved ribs under a cap.'
recovery = {
    'reviewed': '2026-12-27',
    'additions': {
        'centre-for-curriculum-transfer-and-technology': [
            asset('c2t2-2002-navy', 'Arches and waves', 'Navy · 2001/02 report', '2001/02', '2001/2002 annual report', 'Back cover, PDF page 28, lower right', 'Three arches sit beneath two long strokes.', REPORT.format('2001/02'), C2T2, variantOf='c2t2-wave', role='historical')],
        'habitat-conservation-trust-foundation': [
            asset('hctf-2022-horizontal', 'Landscape beside the name', 'Full colour · 2022 strategic plan', '2022', 'Strategic Plan, 2022–2027', 'Front cover, PDF page 2, lower left', HCTF_NOTES, 'The Legislative Library dates the plan 2022. ' + SIGHTING, HCTF, variantOf='hctf-foundation-horizontal'),
            asset('hctf-2023-stacked-white', 'Landscape above the name', 'White lettering · 2023 impact report', '2023', 'Conservation Economic Stimulus Initiative impact report', 'PDF page 2, upper left', HCTF_NOTES + ' The lettering, ring and water lines are white.', 'The Legislative Library dates the report 2023. ' + SIGHTING, HCTF, variantOf='hctf-foundation-stacked', darkBackground=True)],
        'provincial-capital-commission': [
            asset('pcc-2012-blue', 'Dome over the spaced serif name', 'Blue · 2011/12 report', '2011/12', '2011/2012 annual report', 'PDF page 3, top', PCC_NOTES, REPORT.format('2011/12'), PCC, variantOf='historical-source-provincial-capital-2014-grey', role='historical'),
            asset('pcc-2011-dome-colour', 'Dome in purple, gold and red', None, '2011', 'Capital Connections, Summer/Fall 2011', 'PDF page 2, upper right', PCC_NOTES + ' This one has purple ribs on the left, and red and gold ones on the right.', 'The newsletter is dated Summer/Fall 2011. ' + SIGHTING, PCC, role='historical')],
        'bc-pension-corporation': [
            asset('bcpc-2000-signature-black', 'PENSION CORPORATION · BRITISH COLUMBIA', 'Black · Summer 2000 newsletter', '2000', 'Pensioner News, Summer 2000', 'PDF page 6, top', 'The corporation’s first signature, printed in black beside the account of its new logo.', 'The newsletter is dated Summer 2000.', 'British Columbia Pension Corporation', variantOf='bcpc-2004-05-signature-green', role='historical',
                adoption={'date': '2000-04-01', 'note': 'The corporation’s newsletter says: “the board of directors selected the new logo, effective April 1, 2000.” The day the board voted is not given.',
                          'source': {'title': 'Pensioner News, Summer 2000, PDF page 6', 'url': f'{HANDLE}284484'}})],
        'millennium-line': [
            asset('millennium-line-2005-rtp2000', 'M Line, from the builder’s reports', None, '2004/05', 'Rapid Transit Project 2000 Ltd., 2004–2005 annual report', 'Front cover, PDF page 2, upper right', 'The line’s own mark, not the company’s: a large M, “Line” in script, and “Millennium Line” below, from the annual report of the company that built it.', REPORT.format('2004/05'), RTP, role='historical',
                fidelity='The cover’s own mark, a bitmap in the file, drawn at 600 dpi on the dark ground it is printed on.')],
    },
    'assetPatches': {
        'c2t2-wave': {'preferredVector': 'c2t2-2002-navy'},
        'hctf-foundation-horizontal': {'preferredVector': 'hctf-2022-horizontal'},
        'hctf-foundation-stacked': {'preferredVector': 'hctf-2023-stacked-white'},
        'historical-source-provincial-capital-2014-grey': {
            # The design is no longer shown in grey first, so its name does not give a colour.
            'preferredVector': 'pcc-2012-blue', 'designLabel': 'Dome over the spaced serif name', 'versionLabel': 'Grey · 2014 (image)'},
        'source-expanded-west-coast-express-performance-report-logo': {
            'alsoSeen': [also('1995-02-24', 86869, 'The Buzzer, 24 February 1995, PDF page 3: the logo with the announcement of the new name')]},
    },
}
# The municipal register reads which municipalities have artwork, and where it came from, without the whole gallery.
district = 'municipality-shishalh-nation-government-district'
recovery['municipalities'] = [{
    **{key: each[key] for key in ('id', 'nextAction') if key in each},
    'assets': [{key: a[key] for key in ('id', 'sourceUrl', 'fidelityNote')} for a in register['assets'] if a.get('bodyId') == district],
} for each in register['bodies'] if each['id'] == district]
(ROOT / 'src/gallery/archiveLogos20261227.json').write_text(json.dumps(recovery, indent=2, ensure_ascii=False) + '\n')
print(len(register['assets']), 'in the register,', sum(map(len, recovery['additions'].values())), 'in the gallery package')
