"""Brings the reviewed Legislative Library findings (27 December 2026) into the history.

Run from the repository root:  python3 -I research/reviews/legislative-library-2026-12-27/convert.py
then                            npm run build:government

It reads findings/*.json (each row one claim with its item, PDF page and quotation) and applies the
decisions in README.md and INTEGRATION.md. It writes three new files:

  research/history/bodies-legislative-library-2026-12-27.json       bodies drawn for the first time
  research/history/responsible-legislative-library-2026-12-27.json  ministries, by period or on a date
  research/atlas/events-legislative-library-2026-12-27.json         dated events

and corrects held records in place, each only while it still holds the value being corrected or
already holds the new one, so it can be run again. Run it after the Round 4, LLBC and 29 November
converters: they rewrite bodies-round4.json and bodies-health-lineage.json, which this one amends.

Nothing here turns an observation into a period: a report that names a minister gives its own date.
"""

import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
RESEARCH = HERE.parents[1]
HISTORY = RESEARCH / 'history'
CHECKED = '2026-12-27'
NAME = 'legislative-library-2026-12-27'
F = {p.stem: json.loads(p.read_text()) for p in (HERE / 'findings').glob('*.json')}
CH, CM, BR, HP, HR, LG = (F[n] for n in ('crown-histories', 'crown-ministries', 'branches', 'health-provincial', 'health-regions', 'legislature'))
OIC_1999 = 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0897_1999'
OIC_1998 = 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0177_1998'

# ── Files, written back in the layout they had ───────────────────────────────────────────────────

FILES = {}


def load(path):
    if path not in FILES:
        text = path.read_text()
        FILES[path] = (json.loads(text), '\n' if text.endswith('\n') else '', text)
    return FILES[path][0]


def save():
    for path, (data, end, before) in FILES.items():
        text = json.dumps(data, indent=2, ensure_ascii=False) + end
        if text != before:
            path.write_text(text)


def cite(row, quote=True):
    """Where the claim is on its page, with the words that carry it."""
    page = f"PDF p. {row['page']}" if row.get('page') else 'the order'
    said = re.sub(r'\s+', ' ', row.get('quote') or '').strip()
    return f"{page}: “{said[:220]}{'…' if len(said) > 220 else ''}”" if quote and said else page


def url(row):
    return row['item'] if str(row.get('item', '')).startswith('http') else row['pdf_url'].split('#')[0]


# ── Bodies: held values corrected ────────────────────────────────────────────────────────────────

BODY_FILES = [p for p in sorted(HISTORY.glob('bodies*.json')) if NAME not in p.name]
changed = []


def body(body_id):
    for path in BODY_FILES:
        for row in load(path)['records']:
            if row['id'] == body_id:
                return row
    raise SystemExit(f'no body {body_id}')


def correct(body_id, field, old, new):
    row = body(body_id)
    held = row.get(field)
    assert held in (old, new), f'{body_id}.{field} holds {held!r}, not {old!r}'
    if held != new:
        changed.append((body_id, field, held, new))
    row[field] = new
    return row


def start(body_id, old, new, meaning, row, *, main=False):
    """A start with its own source; `main` when the held source is weaker and becomes a further one."""
    record = correct(body_id, 'established', old, new)
    record['establishedMeaning'] = meaning
    record['establishedSource'] = url(row)
    record['establishedLocator'] = cite(row)
    if main and record['source'] != url(row):
        record['otherSources'] = [*record.get('otherSources', []), record['source']]
        record['source'] = url(row)
    return record


def end(body_id, old, new, meaning):
    record = correct(body_id, 'ended', old, new)
    record['endedMeaning'] = meaning
    return record


def also(body_id, *rows):
    record = body(body_id)
    for row in rows:
        if url(row) not in [record['source'], *record.get('otherSources', [])]:
            record.setdefault('otherSources', []).append(url(row))


# E5, E7, E8, E9, E10, E12, G1a
start('bc-investment-management-corporation', '1999-07-15', '1999-11-01', 'established by section 16 of the Public Sector Pension Plans Act, in force that day (OIC 1441/1999, B.C. Reg. 345/99); the corporation’s own first report gives the same day', CH[25], main=True)
also('bc-investment-management-corporation', CH[26])
start('bc-pension-corporation', '2000', '2000-03-01', 'established by section 5 of the Public Sector Pension Plans Act, in force that day (OIC 190/2000, B.C. Reg. 66/2000); the corporation’s 2001/02 statements date it a month later, 1 April 2000', CH[27], main=True)
also('bc-pension-corporation', CH[28])
start('bc-safety-authority', '2004', '2003-05-08', 'incorporated; it took over its delegated powers on 1 April 2004', CH[45])
start('bc-innovation-council', '2004', '2004', 'the year the name came into use, for the Innovation and Science Council working with the Advanced Systems Institute; the two had not legally merged, and the Council’s own history dates its legal establishment to the 2006 amendment of its Act', {**CH[51], 'quote': 'During 2004, the Innovation and Science Council of British Columbia merged with the Advanced Systems Institute of BC ("ASI") to operate under the name of BC Innovation Council'})
end('bc-innovation-council', '2018', '2018-03-15', 'renamed Innovate BC')
record = body('bc-innovation-council')
if url(CH[49]) != record['source']:
    record['otherSources'] = [*record.get('otherSources', []), record['source']]
    record['source'] = url(CH[49])
start('innovate-bc', '2018', '2018-03-15', 'the BC Innovation Council renamed', CH[49], main=True)
record = start('science-council-of-bc', '1978', '1978-06', 'established, as the Council’s statements put it; its Act was assented to on 29 June 1978', CH[52])
record['names'] = [
    {'name': 'Science Council of British Columbia', 'to': '2003-03-12'},
    {'name': 'Innovation and Science Council of British Columbia', 'from': '2003-03-12', 'source': url(CH[51]), 'locator': cite(CH[51])},
]
start('inbc-investment-corp', '2021', '2020-09-17', 'the BC Immigrant Investment Fund Ltd., incorporated on 19 September 2000, renamed InBC Investment Corp. (another page of the same report implies 16 September); its board was appointed on 6 May 2021', CH[53])
start('wlc-developments', '1983-01', '1983-01-05', 'incorporated', CH[34])
end('wlc-developments', '1998-03-27', '1998-06-01', 'renamed British Columbia Assets and Land Corporation, by the company’s own statements; BC Archives gives 27 March 1998, and the registry’s name history would decide')
start('bc-assets-and-land-corporation', '1998-03-27', '1998-06-01', 'W.L.C. Developments Ltd. renamed, by the company’s own statements; BC Archives gives 27 March 1998, and the registry’s name history would decide', CH[35])
end('bc-assets-and-land-corporation', '2002', '2002-02-15', 'renamed Land and Water British Columbia Inc.: one company throughout')
start('land-and-water-bc', '2002', '2002-02-15', 'British Columbia Assets and Land Corporation renamed: one company throughout', CH[36])
start('civil-service-commission', '1917', '1918-07-01', 'the Civil Service Act, 1917 came into force under OIC 1792, approved 17 May 1918, and the Commissioner’s appointment took effect; 1917 is the year of the Act', LG[39])
start('bc-utilities-commission', '1980', '1980-09-11', 'the Utilities Commission Act, which establishes it, was proclaimed', CH[33])
start('open-learning-agency', '1988', '1988-04-01', 'established', CH[37])
end('open-learning-institute', '1988', '1988-04-01', 'dissolved, with the Knowledge Network of the West Communications Authority, as the Open Learning Agency was established')
also('open-learning-institute', CH[38])
start('columbia-power-corporation', '1994', '1994-04-18', 'incorporated', CH[39])
start('bc-human-rights-commission', '1997', '1997-01-01', 'began operating, taking over from the BC Council of Human Rights', CH[40])
record = end('bc-human-rights-commission', '2003', '2003-03-31', 'the Human Rights Code Amendment Act, 2002 (S.B.C. 2002, c. 62) came into force (OIC 213/2003, B.C. Reg. 79/2003)')
if record['source'] != url(CH[41]):
    record['otherSources'] = [*record.get('otherSources', []), record['source']]
    record['source'] = url(CH[41])
end('council-of-human-rights', '1997', '1997-01-01', 'the BC Human Rights Commission began operating in its place')
also('council-of-human-rights', CH[40])
start('human-rights-commission-1973', '1973', '1974-01-01', 'its first members took office; the Human Rights Code, passed in 1973, was proclaimed on 11 October 1974', CH[42])
start('partnerships-bc', '2002', '2002-05', 'established under the Company Act; it began operating on 30 June 2002', {**CH[44], 'quote': 'Established under the Company Act in May 2002'})
start('transportation-investment-corporation', '2008', '2008-06-25', 'established under the Transportation Investment Act', CH[46], main=True)
start('island-coastal-economic-trust', '2006', '2006-02-27', 'created', CH[47])
start('northern-development-initiative-trust', '2004', '2004-11-01', 'the Northern Development Initiative Trust Act came into force (B.C. Reg. 483/2004)', CH[48])
start('expo-86-corporation', '1979', '1981-02-12', 'the Transpo 86 Corporation Act, which incorporates it, came into force; BC Archives gives 1979, which no instrument found supports', CH[58])
end('expo-86-corporation', '1987', '1987-06-30', 'dissolved as at that day by OIC 1989/1987, which was approved on 9 October 1987: the audited statements give both dates')
also('expo-86-corporation', CH[59])
end('ocean-falls-corporation', '1986', '1986-04-01', 'dissolved; the Ocean Falls Corporation Repeal Act came into force the day before')
also('ocean-falls-corporation', CH[60])
end('merit-commissioner', '2026', '2026-06-30', 'sections 5.01 to 5.14 of the Public Service Act were repealed (S.B.C. 2026, c. 5, s. 16; B.C. Reg. 94/2026)')
also('merit-commissioner', CH[61])
start('greater-vancouver-transportation-authority', '1998', '1998-10-01', 'the first sections of its Act, 1 to 3 among them, came into force (OIC 1175/1998, B.C. Reg. 308/98); most of the rest followed on 31 March 1999', CH[43])
start('bc-transmission-corporation', '2003', '2003-05-02', 'incorporated, before its Act was assented to (29 May 2003); the Act took effect on 25 July 2003 and it began operating on 1 August 2003', CH[73])
start('bc-harbours-board', None, '1968', 'established, by the year the Board’s own accounts give; BC Archives gives 1967, and the Harbour Board Act’s commencement has not been read', CH[63])
record = body('bc-harbours-board')
record.pop('firstSeen', None)
record['endedMeaning'] = 'dissolved, its members’ appointments ending, when sections 2-3 of the Harbour Board Repeal Act came into force (OIC 1061/1985; Public Accounts 1984/85, C24 note 19(b)); its assets and liabilities had passed to BC Development Corporation and British Columbia Railway Company on 31 October 1983, under sections 4-5 (OIC 1703/1983)'
record['description'] = 'Provincial board, an agent of the Crown, that held harbour and port-railway assets under the Harbour Board Act. Its assets and liabilities went to BC Development Corporation and British Columbia Railway Company on 31 October 1983, and it was dissolved on 30 May 1985.'
also('bc-harbours-board', CH[64])
start('crown-corporations-committee-1977', '1977', '1977-08-25', 'the House amended its Standing Orders to establish it; its first fourteen members were appointed on 21 October 1977. The assent of the Crown Corporation Reporting Act is not given', CH[0])
record = start('crown-corporations-committee-2001', '2001', '2001-08-27', 'appointed by the Assembly to review the annual reports and service plans of Crown corporations', CH[2])
seen = {'date': '2019-02-21', 'source': url(CH[4]), 'locator': cite(CH[4]), 'scope': 'the Assembly agreed its terms of reference'}
if seen not in record['attestations']:
    record['attestations'].append(seen)
record['description'] = record['description'].replace('When it was last appointed is not traced here.', 'It was appointed again on 1 April 2004 and was in use in the 41st Parliament, to 2019; whether it was appointed after that is not traced here.')
start('first-peoples-cultural-council', '1990', '1990', 'formed as a Crown corporation', CH[55], main=True)
also('bc-transportation-financing-authority', CH[56])

# A1: seven rural boards. The legal end is a deduction, and says so.
ORDERS = [url(HR[i]) for i in (0, 1, 2, 3, 4, 5, 7)]
for board in ('west-kootenay-boundary', 'east-kootenay', 'cariboo', 'upper-island-central-coast', 'north-west', 'coast-garibaldi', 'peace-river-liard'):
    record = end(f'{board}-regional-health-board', None, '1999-02-28', 'its legal designation ended, by deduction: M45/1999 (B.C. Reg. 31/99) repealed the Health Boards Designation Regulation, B.C. Reg. 521/95, effective that day, and none of the four orders of 1996 and 1997 that amend it (M432, M441 and M444/1996, M7/1997) takes this board out of its Schedule A. No order names the board, and the ministry had stopped using the rural boards after its November 1996 plan')
    record.pop('endStatus', None)
    for source in ORDERS:
        if source not in [record['source'], *record.get('otherSources', [])]:
            record.setdefault('otherSources', []).append(source)
    record['responsible'][0]['to'] = '1999-02-28'
    record['responsible'][0]['note'] = 'A board answers to the minister under the Health Authorities Act, SBC 1993 c. 47, for as long as it is designated: to 28 February 1999, by deduction.'
    record['description'] = re.sub(r'How it ended in law is untraced: the 1999 repeal of Reg\. 521/95 is not its end, and no instrument', 'Its designation lapsed in law when Reg. 521/95 was repealed on 28 February 1999, a deduction from the orders. No instrument', record['description'])
body('west-kootenay-boundary-regional-health-board')['operationalEnd'] = {
    'date': '1996', 'meaning': 'the ministry disbanded the board in late 1996, a council chair told the Select Standing Committee on Health in 2001, and set up the Kootenay Boundary community health services society',
    'source': url(HR[8]), 'locator': cite(HR[8])}

# A5: a renaming order takes effect when it is deposited, unless it says otherwise.
for index, body_id, old, new, order in [
        (16, 'north-okanagan-health-region', '1998-01-21', '1998-01-23', 'M17/1998, made 21 January 1998; B.C. Reg. 15/98'),
        (17, 'bella-coola-and-district-transitional-health-authority', '1998-03-19', '1998-03-26', 'M149/1998, made 19 March 1998; B.C. Reg. 84/98'),
        (18, 'greater-trail-community-health-council', '1998-03-31', '1998-04-06', 'M161/1998, made 31 March 1998; B.C. Reg. 116/98'),
        (19, 'thompson-health-region', '1997-10-20', '1998-04-14', 'M356/1997, made 20 October 1997; B.C. Reg. 126/98'),
        (20, 'queen-charlotte-islands-haida-gwaii-community-health-council', '1998-04-09', '1998-04-16', 'M170/1998, made 9 April 1998; B.C. Reg. 128/98'),
        (21, 'south-peace-health-council', '1998-05-01', '1998-05-05', 'M192/1998, made 1 May 1998; B.C. Reg. 155/98'),
        (22, 'central-coast-transitional-health-authority', '1998-06-05', '1998-06-08', 'M223/1998, made 5 June 1998; B.C. Reg. 193/98'),
        (23, 'upper-skeena-community-health-council', '1999', '1999-12-30', 'M426/1999; B.C. Reg. 471/99')]:
    names = body(body_id)['names']
    assert names[-1]['from'] in (old, new) and names[-2]['to'] in (old, new), body_id
    if names[-1]['from'] != new:
        changed.append((body_id, f"name “{names[-1]['name']}” from", old, new))
    names[-1].update({'from': new, 'source': url(HR[index]), 'locator': f'{order}, deposited that day, when it took effect ({cite(HR[index], False)} of the B.C. Regulations Bulletin)'})
    names[-2]['to'] = new

# ── New bodies (E10): out until now for want of a date ───────────────────────────────────────────


def seen_on(index, date, scope, rows=CH):
    return {'date': date, 'source': url(rows[index]), 'locator': cite(rows[index]), 'scope': scope}


BODIES = [
    {
        'id': 'land-settlement-board', 'name': 'Land Settlement Board', 'kind': 'agency',
        'established': '1917', 'establishedMeaning': 'formed under the Land Settlement and Development Act', 'ended': None, 'endStatus': 'untraced',
        'attestations': [seen_on(70, '1921', 'described as a branch of the Department of Agriculture, in a booklet of 1921')],
        'becameId': None, 'predecessorIds': [], 'responsible': [],
        'description': 'Board formed in 1917 under the Land Settlement and Development Act and maintained as a branch of the Department of Agriculture. When it ended is not traced here.',
        'source': url(CH[70]),
    },
    {
        'id': 'law-reform-commission', 'name': 'Law Reform Commission of British Columbia', 'kind': 'agency',
        'established': '1969', 'establishedMeaning': 'established by the Law Reform Commission Act; it began functioning in 1970', 'ended': None, 'endStatus': 'untraced',
        'attestations': [seen_on(68, '1982', 'its annual report for 1982')],
        'becameId': None, 'predecessorIds': [], 'responsible': [],
        'description': 'Commission established by statute in 1969 to review the law of the province, at work from 1970. When it ended is not traced here.',
        'source': url(CH[68]),
    },
    {
        'id': 'alcohol-and-drug-commission', 'name': 'Alcohol and Drug Commission', 'kind': 'agency',
        'established': None, 'firstSeen': {'date': '1975-12-23', 'source': url(CH[69]), 'locator': cite(CH[69])}, 'ended': None, 'endStatus': 'untraced',
        'attestations': [seen_on(69, '1975-12-23', 'transferred from the Department of Human Resources to the Department of Health')],
        'becameId': None, 'predecessorIds': [], 'responsible': [],
        'description': 'Commission moved from the Department of Human Resources to the Department of Health by Order in Council 3845 of 23 December 1975. Its start and its end are not traced here.',
        'source': url(CH[69]),
    },
]

# ── Which ministry answered for a body ───────────────────────────────────────────────────────────

RESPONSIBLE = {}


def period(body_id, ministry, start_day, end_day, row, note, locator=None, source=None):
    RESPONSIBLE.setdefault(body_id, []).append({'ministry': ministry, 'from': start_day, 'to': end_day, 'source': source or url(row), 'locator': locator or cite(row), 'note': note})


def observed(body_id, ministry, on, row, note=None):
    held = RESPONSIBLE.setdefault(body_id, [])
    if any(r.get('coverage') and r['ministry'] == ministry and r['observed_on'][:4] == on[:4] for r in held):
        return
    held.append({'ministry': ministry, 'observed_on': on, 'coverage': 'observation_only', 'source': url(row), 'locator': cite(row), **({'note': note} if note else {})})


CAWS = 'Ministry of Community, Aboriginal and Women\'s Services'
CSE = 'Ministry of Competition, Science and Enterprise'
PSSG = 'Ministry of Public Safety and Solicitor General'
SDES = 'Ministry of Social Development and Economic Security'
LPH = 'Ministry of Lands, Parks and Housing'
SSH = 'Ministry of Social Services and Housing'
MAH = 'Ministry of Municipal Affairs and Housing'
HRCS = 'Ministry of Housing, Recreation and Consumer Services'
AGJ = 'Ministry of Justice'
AG = 'Ministry of Attorney General'
SDL = 'Ministry of Skills Development and Labour'
EI = 'Ministry of Employment and Investment'
ETC = 'Ministry of Energy, Transport and Communications'
MED = 'Ministry of Economic Development'
TCH = 'Ministry of Transportation, Communications and Highways'
MTH = 'Ministry of Transportation and Highways'
EMPR = 'Ministry of Energy, Mines and Petroleum Resources'
HSD = 'Ministry of Housing and Social Development'
FR = 'Ministry of Forests and Range'

period('homeowner-protection-office', SDES, '1999-07-21', '2001-06-05', None, 'OIC 897/1999 charges the minister with the Homeowner Protection Act on 21 July 1999. Ends with that ministry: the reorganization of 5 June 2001 lists the office under Community, Aboriginal and Women’s Services.', 'OIC 897/1999, approved 21 July 1999, appendix s. 25 (PDF p. 5)', OIC_1999)
period('homeowner-protection-office', CAWS, '2001-06-05', '2005-06-16', CM[20], 'Listed under the ministry the day it was formed, and named by the office’s own reports for 2000/01 to 2004/05. The end is the ministry’s own.')
for i, on in ((191, '2006-03-31'), (192, '2007-03-31'), (193, '2008-03-31')):
    observed('homeowner-protection-office', FR, on, CM[i])
for i, on in ((194, '2009-03-31'), (195, '2010-03-31')):
    observed('homeowner-protection-office', HSD, on, CM[i])

for i in (0, 2):
    observed('provincial-rental-housing-corporation', MAH, CM[i]['date'], CM[i], 'Under its Department of Housing')
for i in range(4, 13):
    observed('provincial-rental-housing-corporation', LPH, CM[i]['date'], CM[i], 'The auditor’s report is addressed to the minister')
for i in (13, 14):
    observed('provincial-rental-housing-corporation', SSH, CM[i]['date'], CM[i], 'The auditor’s report is addressed to the minister')
observed('provincial-rental-housing-corporation', MAH, '1998', CM[15], 'In early 1998, before the assignment of 18 February')
period('provincial-rental-housing-corporation', SDES, '1999-07-21', '2001-06-05', None, 'An express transfer. Ends with that ministry: the reorganization of 5 June 2001 lists the corporation under Community, Aboriginal and Women’s Services.', 'OIC 897/1999, approved 21 July 1999, appendix s. 23 (PDF p. 5), which prints “Provincial Rental Housing Commission”', OIC_1999)
observed('provincial-rental-housing-corporation', CAWS, '2001-06-05', CM[17], 'The release prints “Provincial Rental Housing Commission”')
observed('provincial-rental-housing-corporation', CAWS, '2002-03-31', CM[18])

observed('bc-housing', MAH, '1977', CM[117])
observed('bc-housing', LPH, '1978-12-04', CM[67], 'The whole Department of Housing moved to the new ministry')
for i, on in ((102, '1979'), (103, '1980'), (104, '1981'), (105, '1984')):
    observed('bc-housing', LPH, on, CM[i])
observed('bc-housing', HRCS, '1994-03-31', CM[118])
observed('bc-housing', HRCS, '1995-03-31', CM[109])
for i in (110, 111):
    observed('bc-housing', MAH, CM[i]['date'], CM[i])
period('bc-housing', EI, '1998-02-18', '1999-07-21', None, 'Express transfers define both bounds.', 'OIC 177/1998, approved 18 February 1998, appendix s. 15 (PDF p. 3); OIC 897/1999, approved 21 July 1999, appendix s. 23 (PDF p. 5)', OIC_1998)

observed('liquor-distribution-branch', 'Ministry of Small Business, Tourism and Culture', '2000-07-20', CM[161])
period('liquor-distribution-branch', CSE, '2001-06-05', '2003-04-27', CM[179], 'Listed under the ministry on the day of the reorganization, 5 June 2001 (news release, Legislative Library item 239591, PDF p. 9). The branch’s 2002/03 report dates its move to Public Safety and Solicitor General.')
observed('liquor-distribution-branch', PSSG, '2003-04-27', CM[179], 'The day it moved to this ministry')
for i in (164, 165, 166, 167):
    observed('liquor-distribution-branch', PSSG, CM[i]['date'], CM[i])
for i in (168, 169):
    observed('liquor-distribution-branch', HSD, CM[i]['date'], CM[i])
observed('liquor-distribution-branch', PSSG, '2011-03-31', CM[170])
observed('liquor-distribution-branch', 'Ministry of Energy and Mines', '2012-03-31', CM[171])
for i in (172, 173, 174):
    observed('liquor-distribution-branch', AGJ, CM[i]['date'], CM[i], 'Attorney General and Minister of Justice')
period('liquor-distribution-branch', 'Ministry of Small Business and Red Tape Reduction', '2015-07-30', '2017-07-18', CM[180], 'The branch’s report dates the move. It still names this ministry at 31 March 2017; the end is the ministry’s own.')
observed('liquor-distribution-branch', AG, '2018', BR[339], 'For the fiscal year 2018/19')
observed('liquor-distribution-branch', AG, '2019-02-13', CM[182])
observed('liquor-distribution-branch', AG, '2020', CM[183])
observed('liquor-distribution-branch', 'Ministry of Finance', '2021-07-26', CM[176])
for i in (177, 178):
    observed('liquor-distribution-branch', PSSG, CM[i]['date'], CM[i])

for i in range(70, 97):
    observed('civil-service-commission', 'Department of the Provincial Secretary', CM[i]['date'], CM[i], 'The Commission’s annual report is addressed to the Provincial Secretary')

# The reorganization papers of October 1976, 4 December 1978 and 23 November 1979, and 5 June 2001.
for i, body_id, ministry in [
        (41, 'bc-railway-company', MED), (42, 'bc-steamship-company', ETC), (43, 'motor-carrier-commission', ETC), (44, 'bc-harbours-board', ETC),
        (46, 'bc-hydro', ETC), (50, 'emergency-health-services-commission', 'Ministry of Health'), (51, 'forensic-psychiatric-services-commission', 'Ministry of Health'),
        (53, 'housing-corporation-of-bc', MAH), (54, 'royal-bc-museum', 'Ministry of the Provincial Secretary and Travel Industry'), (55, 'bc-cellulose-company', 'Office of the Premier'),
        (56, 'panco-poultry', 'Ministry of Agriculture'), (57, 'provincial-land-commission', 'Ministry of Environment'),
        (59, 'bc-railway-company', MED), (60, 'motor-carrier-commission', TCH), (61, 'bc-energy-commission', EMPR), (62, 'bc-steamship-company', 'Ministry of Tourism and Small Business Development'),
        (63, 'housing-corporation-of-bc', LPH), (64, 'bc-ferry-corporation', TCH), (65, 'bc-harbours-board', MED), (68, 'bc-energy-commission', EMPR),
        (24, 'bc-arts-council', CAWS), (21, 'first-peoples-cultural-council', CAWS), (28, 'bc-community-financial-services-corporation', CSE),
        (29, 'bc-utilities-commission', 'Ministry of Energy and Mines'), (30, 'emergency-health-services-commission', 'Ministry of Health Services'), (31, 'forensic-psychiatric-services-commission', 'Ministry of Health Services'),
        (37, 'motor-carrier-commission', 'Ministry of Transportation'), (38, 'rapid-transit-project-2000', 'Ministry of Transportation'), (39, 'open-learning-agency', 'Ministry of Advanced Education'),
        (40, 'private-post-secondary-education-commission', 'Ministry of Advanced Education')]:
    observed(body_id, ministry, CM[i]['date'], CM[i])
RESPONSIBLE['royal-bc-museum'][0]['note'] = 'Agrees with the public accounts, which have the museum under the Provincial Secretary for all of 1976/77'

for i, body_id, ministry in [
        (140, 'motor-carrier-commission', MTH), (141, 'motor-carrier-commission', MTH), (142, 'motor-carrier-commission', MTH), (143, 'motor-carrier-commission', MTH),
        (144, 'bc-film-commission', 'Ministry of Small Business, Tourism and Culture'), (145, 'bc-film-commission', 'Ministry of Small Business, Tourism and Culture'), (146, 'bc-film-commission', 'Ministry of Small Business, Tourism and Culture'),
        (130, 'wlc-developments', 'Ministry of Finance and Corporate Relations'),
        (199, 'first-peoples-cultural-council', 'Ministry of Aboriginal Affairs'), (204, 'rapid-transit-project-2000', 'Ministry of Transportation'),
        (205, 'rapid-transit-project-2000', 'Ministry of Transportation'), (206, 'rapid-transit-project-2000', 'Ministry of Transportation')]:
    observed(body_id, ministry, CM[i]['date'], CM[i])
RESPONSIBLE['first-peoples-cultural-council'][-1]['note'] = 'The ministry that administered the Council’s Act'
observed('emergency-health-services-commission', 'Department of Health', '1975', CM[203], 'The department’s report for 1975 covers the Commission')
RESPONSIBLE.setdefault('rapid-transit-project-2000', []).append({'ministry': 'Ministry of Women\'s Equality', 'observed_on': '1999-07-21', 'coverage': 'observation_only', 'source': OIC_1999, 'locator': 'OIC 897/1999, approved 21 July 1999, appendix s. 28 (PDF p. 6)', 'note': 'The day responsibility was transferred to this ministry'})
RESPONSIBLE['science-council-of-bc'] = [
    {'ministry': EI, 'observed_on': '1997', 'coverage': 'observation_only', 'source': url(CM[136]), 'locator': cite(CM[136]), 'note': 'The ministry’s 1997/98 report has it reporting there until 18 February 1998'},
    {'ministry': 'Ministry of Advanced Education, Training and Technology', 'observed_on': '1998-02', 'coverage': 'observation_only', 'source': url(CM[137]), 'locator': cite(CM[137]), 'note': 'From February 1998, by the Council’s own review'}]
observed('science-council-of-bc', CSE, '2002-03-31', CM[138])
# Four rows filed with the Passenger Transportation Board name the Commission it replaced.
for i, on, ministry in ((328, '1986', MTH), (256, '1990', None), (72, '2001', None)):
    said = re.search(r'(Ministry of [^.]+?) in (?:Public|Estimates|Ministry)', BR[i]['claim'])
    observed('motor-carrier-commission', ministry or said[1], on, BR[i], f"For the fiscal year {BR[i]['date']}")
RESPONSIBLE['land-settlement-board'] = [{'ministry': 'Department of Agriculture', 'observed_on': '1921', 'coverage': 'observation_only', 'source': url(CH[70]), 'locator': cite(CH[70])}]
RESPONSIBLE['alcohol-and-drug-commission'] = [{'ministry': 'Department of Health', 'observed_on': '1975-12-23', 'coverage': 'observation_only', 'source': url(CH[69]), 'locator': cite(CH[69])}]

# Held rows these findings correct.
record = body('homeowner-protection-office')['responsible'][0]
assert record['to'] in ('2001-06-05', '1999-07-21')
if record['to'] != '1999-07-21':
    changed.append(('homeowner-protection-office', 'Ministry of Municipal Affairs to', record['to'], '1999-07-21'))
record.update({'to': '1999-07-21', 'note': 'Ends when OIC 897/1999 charges the Minister of Social Development and Economic Security with the Homeowner Protection Act (appendix s. 25).'})
for row in body('liquor-distribution-branch')['responsible']:
    if row['ministry'] == 'Ministry of Agriculture and Food':
        assert row['from'] in ('2025', '2025-07-17')
        if row['from'] != '2025-07-17':
            changed.append(('liquor-distribution-branch', 'Ministry of Agriculture and Food from', row['from'], '2025-07-17'))
        row.update({'from': '2025-07-17', 'source': url(CM[181]), 'locator': cite(CM[181])})
    elif '; who answered' in row['note']:
        row['note'] = row['note'].split('; who answered')[0] + '; from then to 2000 no source found names its minister.'


def correct_row(name, body_id, ministry, field, old, new, note=None):
    """One value in a responsible-*.json file, changed as text so that the rest of the file stays as it is."""
    path = HISTORY / name
    text = path.read_text()
    row = next(r for r in json.loads(text)['records'][body_id] if r['ministry'] == ministry)
    if row[field] == new:
        return
    assert row[field] == old, (body_id, row[field])
    at = text.index(f'"{ministry}"', text.index(f'"{body_id}"'))
    spot = text.index(f'"{field}": "{old}"', at)
    assert spot - at < 80
    path.write_text(text[:spot] + f'"{field}": "{new}"' + text[spot + len(f'"{field}": "{old}"'):])
    changed.append((body_id, f'{ministry} {field}', old, new))


correct_row('responsible-2.json', 'bc-investment-management-corporation', 'Ministry of Finance and Corporate Relations', 'from', '1999-07-15', '1999-11-01')
correct_row('responsible-2.json', 'civil-service-commission', 'Department of the Provincial Secretary', 'from', '1917', '1918-07-01')

# The Provincial Museum left Recreation and Conservation between two fiscal years, not in December 1977.
# The public accounts were read after the search, so they are cited here and not in findings/.
REC, PSTI = 'Department of Recreation and Conservation', 'Ministry of the Provincial Secretary and Travel Industry'
ACCOUNTS_1976 = 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/88921'
path = HISTORY / 'responsible-1.json'
museum = json.loads(path.read_text())['records']['royal-bc-museum']  # not load(), which would reformat the file
as_held = lambda: '"royal-bc-museum": ' + json.dumps(museum, ensure_ascii=False, indent=1).replace('\n', '\n  ')
if not any(row['from'] == '1976-04-01' for row in museum):
    text, old = path.read_text(), as_held()
    assert text.count(old) == 1
    before = next(row for row in museum if row['ministry'] == REC)
    after = next(row for row in museum if row['ministry'] == PSTI)
    assert before['to'] == after['from'] == '1977-12'
    before.update({'to': '1976-03-31', 'note': before['note'] + '. Vote 242 of this department for all of 1975/76 (public accounts 1975/76, p. D 51). '
                   'The end is that fiscal year’s: the day of the move has not been found'})
    after.update({'from': '1976-10-29', 'note': 'Named in the October 1976 reorganization paper. OIC 3159/1977, approved 13 October 1977, charges this minister with the Provincial Museum Act, 1967'})
    museum.insert(museum.index(after), {
        'ministry': 'Department of the Provincial Secretary', 'from': '1976-04-01', 'to': '1976-10-29', 'source': ACCOUNTS_1976,
        'locator': 'Public accounts 1976/77, p. C 9 (PDF p. 50): vote 170, British Columbia Provincial Museum',
        'note': 'The accounts mark the votes that changed department during the year, and this is not one. The start is the fiscal year’s, an assumption: '
                'the department’s 1975 report expected the museum back “in the months ahead”, and the day of the move has not been found'})
    path.write_text(text.replace(old, as_held()))
    changed.append(('royal-bc-museum', f'{REC} to', '1977-12', '1976-03-31'))
    changed.append(('royal-bc-museum', f'{PSTI} from', '1977-12', '1976-10-29'))

# ── Sub-agencies ─────────────────────────────────────────────────────────────────────────────────

SUBS = load(HISTORY / 'sub-agencies-researched.json')
SOURCES = load(HISTORY / 'sub-agencies-sources.json')
by_id = {row['id']: row for group in ('records', 'gone') for row in SUBS[group]}
catalogue = {row['id'] for row in SOURCES['sources']}


def source_of(row, kind):
    key = f"llbc-{url(row).rstrip('/').split('/')[-1]}"
    if key not in catalogue:
        catalogue.add(key)
        SOURCES['sources'].append({'id': key, 'url': url(row), 'title': row['title'], 'evidence': kind, 'checked': CHECKED, 'access_mode': 'pdf'})
    return {'evidence': kind, 'source': url(row), 'source_id': key}


def kind_of(row):
    title = row['title'].lower()
    return ('public_accounts' if 'public accounts' in title else 'estimates' if 'estimates' in title else 'regulation' if 'regulations bulletin' in title
            else 'annual_report' if 'report' in title else 'secondary')


sub_count = {'parents': 0, 'first': 0, 'starts': 0}


def sub_start(sub_id, date, precision, meaning, row, kind=None):
    record = by_id[sub_id]
    claim = {'date': date, 'precision': precision, 'meaning': meaning, **source_of(row, kind or kind_of(row)), 'locator': cite(row), 'checked': CHECKED}
    held = record['established']
    assert held is None or held['date'] == date, (sub_id, held)
    if held is None:
        changed.append((f'sub-{sub_id}', 'established', None, date))
        record['established'] = claim
    sub_count['starts'] += 1


left_out = []
clashes = []


def parent(sub_id, ministry, on, precision, row, extra=None):
    """A ministry a source shows the body under on one date. A year already held is left alone."""
    record = by_id[sub_id]
    year = on[:4]
    started = (record.get('established') or {}).get('date')
    if started and started[:4] > year:
        left_out.append((sub_id, on, 'before the record’s own start'))
        return
    mine = [p for p in record['parents'] if p.get('checked') != CHECKED]
    covered = any((p.get('observed_on') or '')[:4] == year for p in mine)
    said = cite(row)
    for other in record['parents']:
        if (other.get('observed_on') or '')[:4] == year and other['ministry_as_printed'].replace('’', "'") != ministry and other.get('source') != url(row):
            clashes.append((sub_id, year, other['ministry_as_printed'], ministry))
    claim = {'ministry_as_printed': ministry, 'from': None, 'to': None, 'relation': 'part_of', 'observed_on': on, 'coverage': 'observation_only',
             **source_of(row, kind_of(row)), 'locator': f'{extra}, {said}' if extra else said, 'checked': CHECKED}
    if not covered and not any(p.get('checked') == CHECKED and p['observed_on'][:4] == year for p in record['parents']):
        record['parents'].append(claim)
        record['parents'].sort(key=lambda p: p.get('observed_on') or p.get('from') or '')
        sub_count['parents'] += 1
    first(sub_id, on, precision, row, extra)


def first(sub_id, on, precision, row, extra=None, meaning='Named in the source on this date; a sighting, not its start'):
    record = by_id[sub_id]
    if record.get('established') and record['established'].get('date'):
        return
    held = (record.get('first_observed') or {}).get('date')
    if held and held <= on:
        return
    record['first_observed'] = {'date': on, 'precision': precision, 'meaning': meaning, **source_of(row, kind_of(row)), 'locator': f'{extra}, {cite(row)}' if extra else cite(row), 'checked': CHECKED}
    sub_count['first'] += 1


sub_start('bc-gaming-commission', '1987-04-01', 'day', 'Established (OIC 612/1987, as the Cullen Commission’s overview report cites it; the order was not read)', CH[5], 'secondary')
sub_start('gaming-audit-and-investigation-office', '1995-11', 'month', 'Created under the Attorney General', BR[107])
sub_start('gaming-policy-secretariat', '1998-04', 'month', 'Formed', BR[106])
sub_start('duke-point-development', '1977-10-26', 'day', 'Incorporated under the Company Act', CH[23])
sub_start('bc-pharmacare', '1974-01-01', 'day', 'The program commenced, under the Department of Human Resources', HP[22])
for sub_id in ('bc-gaming-commission', 'gaming-audit-and-investigation-office', 'gaming-policy-secretariat'):
    by_id[sub_id]['note'] = 'The day it was folded into the Gaming Policy and Enforcement Branch is not given.'

# F2: a branch keeps its identity only where the printed name is one the record already carries, or a
# plain variant of it. The names left out, and why, are in INTEGRATION.md.
ACCEPT = {
    'animal-health-centre': ['Animal Health Centre'], 'bc-archives': ['BC Archives'], 'bc-bid': ['BC Bid'], 'bc-bus-pass-program': ['Bus Pass Program'],
    'bc-centre-for-disease-control': ['British Columbia Centre for Disease Control'],
    'bc-coroners-service': ['B.C. Coroners Service', 'Coroners Services', 'Coroners Service', 'Coroners'], 'bc-corrections': ['Corrections', 'Corrections Branch'],
    'bc-gaming-commission': ['BC Gaming Commission', 'B.C. Gaming Commission', 'Gaming Commission', 'British Columbia Gaming Commission'],
    'bc-milk-marketing-board': ['Milk Board'], 'bc-online': ['BC OnLine'], 'bc-parks': ['Parks and Outdoor Recreation', 'BC Parks', 'B.C. Parks', 'Parks Branch'],
    'bc-pharmacare': ['Pharmacare', 'Pharmacare Programs'], 'bc-provincial-nominee-program': ['Provincial Nominee Program'], 'bc-review-board': ['B.C. Review Board'],
    'bc-sheriff-services': ['Sheriff Services', 'sheriff services'], 'bc-stats': ['BC Stats'],
    'bc-vital-statistics-agency': ['Vital Statistics Agency', 'Vital Statistics (SOA)', 'Vital Statistics', 'Division of Vital Statistics', 'Vital Statistics Division'],
    'british-columbia-geological-survey': ['Geological Survey Branch'], 'building-code-appeal-board': ['BC Building Code Appeal Board'], 'buy-bc': ['Buy BC'],
    'child-and-youth-mental-health-services': ['Child and Youth Mental Health Services'], 'conservation-officer-service': ['Conservation Officer Service'],
    'court-services-branch': ['Court Services Branch', 'Court Services'], 'criminal-records-review-program': ['Criminal Records Review Program', 'Criminal Records Review'],
    'crown-agencies-secretariat': ['Crown Corporations Secretariat', 'Crown Agencies Secretariat'], 'disaster-financial-assistance': ['Disaster Financial Assistance (DFA)'],
    'emergency-medical-assistants-licensing-board': ['E.M.A. Licensing Board', 'Emergency Medical Assistants Licensing Board'],
    'employers-advisers-office': ['Employers’ Advisers Branch'], 'employment-standards-branch': ['Employment Standards Branch'], 'employment-standards-tribunal': ['Employment Standards Tribunal'],
    'environmental-appeal-board': ['Environmental Appeal Board'], 'environmental-assessment-office': ['Environmental Assessment Office (EAO)'],
    'family-justice-services-division': ['Family Justice Services'], 'first-citizens-fund': ['First Citizens’ Fund Special Account'], 'forest-appeals-commission': ['Forest Appeals Commission'],
    'gaming-audit-and-investigation-office': ['Gaming Audit Investigations Office', 'Gaming Audit and Investigation Office'], 'gaming-policy-and-enforcement-branch': ['Gaming Policy and Enforcement'],
    'gaming-policy-secretariat': ['Gaming Policy Secretariat'], 'heritage-branch': ['Heritage (branch)'], 'inland-ferries': ['Inland Ferries'],
    'internal-audit-and-advisory-services': ['Internal Audit and Advisory Services', 'Internal Audit Services'], 'kings-printer': ['Queen’s Printer', 'Queen’s Printer and Publishing'],
    'legal-services-branch': ['Legal Services'], 'liquor-and-cannabis-regulation-branch': ['Liquor Control and Licensing', 'Liquor Control and Licensing Branch'],
    'maples-adolescent-treatment-centre': ['Maples Adolescent Treatment Centre'], 'mcfd-adoption-services': ['Adoption Services'], 'medical-services-commission': ['Medical Services Commission'],
    'medical-services-plan': ['Medical Services Plan'], 'motor-vehicle-branch': ['Motor Vehicle Branch'], 'office-of-the-comptroller-general': ['Office of the Comptroller General'],
    'office-of-the-fire-commissioner': ['Office of the Fire Commissioner', 'office of the Fire Commissioner'],
    'office-of-the-provincial-health-officer': ['Office of the Provincial Health Officer', 'Provincial Health Officer'],
    'physical-fitness-and-amateur-sports-fund': ['Physical Fitness and Amateur Sports Fund'], 'property-assessment-appeal-board': ['Property Assessment Appeal Board'],
    'property-assessment-review-panels': ['Property Assessment Review Panels'], 'provincial-treasury': ['Provincial Treasury', 'Provincial Treasury Operations'],
    'public-guardian-and-trustee': ['Public Trustee of B.C.', 'Office of the Public Trustee', 'Public Trustee', 'Public Guardian and Trustee of British Columbia'],
    'residential-tenancy-branch': ['Residential Tenancy Office', 'Residential Tenancy'], 'revenue-division': ['Revenue Division'],
    'security-programs': ['Security Programs', 'Security Programs Division', 'Security Programs Branch'],
    'small-business-forest-enterprise-program': ['Small Business Forest Enterprise program', 'Small Business Forest Enterprise Program', 'Small Business Forest Enterprise'],
    'treasury-board-staff': ['Treasury Board Staff'], 'tree-improvement-branch': ['Tree Improvement Branch'], 'university-endowment-lands': ['University Endowment Lands'],
    'workers-advisers-office': ['Workers’ Advisers Branch', 'Workers’ Advisors office'], 'workers-compensation-review-board': ['Workers’ Compensation Review Board'],
}
# A vote that moved during the year: the year's opening description would show the ministry it left.
# The move itself gives the ministry at the year's end (31 March).
MOVED = [
    (220, 'motor-vehicle-branch', 'Ministry of Solicitor General', '1988/89'), (221, 'bc-corrections', 'Ministry of Solicitor General', '1988/89'),
    (222, 'security-programs', 'Ministry of Solicitor General', '1988/89'), (223, 'physical-fitness-and-amateur-sports-fund', 'Ministry of Municipal Affairs, Recreation and Culture', '1988/89'),
    (286, 'bc-corrections', 'Ministry of Attorney General', '1991/92'), (287, 'security-programs', 'Ministry of Attorney General', '1991/92'),
    (288, 'liquor-and-cannabis-regulation-branch', 'Ministry of Attorney General', '1991/92'), (289, 'bc-parks', 'Ministry of Environment, Lands and Parks', '1991/92'),
    (292, 'physical-fitness-and-amateur-sports-fund', 'Ministry of Municipal Affairs, Recreation and Housing', '1991/92'),
    (330, 'liquor-and-cannabis-regulation-branch', 'Ministry of Labour and Consumer Services', '1986/87'),
    (336, 'physical-fitness-and-amateur-sports-fund', 'Ministry of Tourism, Recreation and Culture', '1986/87'),
    (427, 'crown-agencies-secretariat', 'Ministry of Employment and Investment', '1993/94'), (429, 'physical-fitness-and-amateur-sports-fund', 'Ministry of Government Services and Sports', '1993/94'),
]
moved_years = {(sub_id, fiscal) for _, sub_id, _, fiscal in MOVED}
fiscal_end = lambda fiscal: f'{int(fiscal[:4]) + 1}-03-31'

PLACED = re.compile(r'^“(.+?)” is placed in the (.+) in (.+?)\.$')
MINISTRY = re.compile(r'((?:Ministry|Department) (?:of|for) .+|Office of the Premier)$')
for i, row in enumerate(BR):
    if row['gap'] != 'F2' or row['status'] == 'lead':
        continue
    said = PLACED.match(row['claim'])
    if not said:
        continue
    sub_id, date = row['subject'], row['date']
    if said[1] not in ACCEPT.get(sub_id, []):
        left_out.append((i, sub_id, said[1]))
        continue
    ministry = MINISTRY.search(said[2])
    # One vote under three ministers names no one parent.
    if not ministry or '; Minister' in said[2]:
        left_out.append((i, sub_id, said[2]))
        continue
    ministry = ministry[1].replace('’', "'")
    if '/' in date:
        # A fiscal year's report or Estimates: the year it opened in, whose December it covers.
        # The Solicitor General's whole ministry went to the Attorney General during 1991/92.
        if (sub_id, date) in moved_years or (ministry == 'Ministry of Solicitor General' and date == '1991/92'):
            left_out.append((i, sub_id, 'the vote moved during that year'))
            continue
        parent(sub_id, ministry, date[:4], 'year', row, f'for the fiscal year {date}, printed “{said[1]}”')
    else:
        parent(sub_id, ministry, date, 'day' if len(date) == 10 else 'month', row, f'printed “{said[1]}”')
for i, sub_id, ministry, fiscal in MOVED:
    if by_id[sub_id].get('id') == 'bc-parks' and fiscal == '1986/87':
        continue
    parent(sub_id, ministry, fiscal_end(fiscal), 'day', BR[i], f'after a transfer of the vote during {fiscal}')
for i, sub_id, ministry, on in [
        (20, 'university-endowment-lands', CAWS, '2001'), (21, 'first-citizens-fund', CAWS, '2001'), (22, 'physical-fitness-and-amateur-sports-fund', CAWS, '2001'),
        (45, 'property-assessment-appeal-board', 'Ministry of Sustainable Resource Management', '2002-04-01'), (46, 'property-assessment-review-panels', 'Ministry of Sustainable Resource Management', '2002-04-01'),
        (59, 'gaming-policy-secretariat', PSSG, '2001-06-05'), (60, 'bc-gaming-commission', PSSG, '2001-06-05'),
        (369, 'family-justice-services-division', AG, '2001'), (132, 'conservation-officer-service', 'Ministry of Environment', '2008'),
        (143, 'environmental-appeal-board', 'Ministry of Environment, Lands and Parks', '2001-03-31'),
        (120, 'mcfd-adoption-services', 'Ministry for Children and Families', '1999'), (70, 'inland-ferries', 'Ministry of Transportation', '2001'),
        (145, 'small-business-forest-enterprise-program', 'Ministry of Forests', '1999-08'), (64, 'small-business-forest-enterprise-program', 'Ministry of Forests', '2001'),
        (49, 'bc-parks', 'Ministry of Water, Land and Air Protection', '2001'), (138, 'bc-parks', 'Ministry of Environment and Parks', '1988-05-25'),
        (246, 'bc-parks', 'Ministry of Parks', '1990'), (140, 'bc-parks', 'Ministry of Environment, Lands and Parks', '1998-06'), (168, 'bc-parks', 'Ministry of Environment, Lands and Parks', '1995'),
        *((i, BR[i]['subject'], CAWS, '2001') for i in range(23, 32))]:
    fiscal = f"for the fiscal year {BR[i]['date']}" if '/' in BR[i]['date'] else None
    parent(sub_id, ministry, on, {4: 'year', 7: 'month', 10: 'day'}[len(on)], BR[i], fiscal)
first('electrical-safety-advisory-committee', '1989', 'year', BR[337], 'catalogued “1989, c1991”')
for sub_id in {BR[i]['subject'] for i in range(23, 32)}:
    by_id[sub_id]['evidence_status'] = by_id[sub_id].get('evidence_status') or 'observation_only'

# The half-yearly lists of ministers and deputies: the first and last list that place the body.
LISTED = re.compile(r'The list dated (\S+) puts this body in the (.+?) section(?:; \d+ of the half-yearly lists read do so, the last dated (\S+))?\.$')
for i, row in enumerate(BR):
    said = LISTED.match(row['claim'])
    # The lists print a deputy minister for emergency management, not the agency; the Council, not its
    # secretariat, is what they print beside the Public Sector Employers' Council until 2010.
    if not said or row['subject'] == 'emergency-management-bc':
        continue
    if row['subject'] == 'public-sector-employers-council-secretariat' and i != 772:
        left_out.append((i, row['subject'], 'the list names the Council'))
        continue
    parent(row['subject'], said[2], said[1], 'day', row, 'half-yearly list of ministers and deputy ministers')

# Crown-ministries rows whose subject is a tribunal drawn with the branches.
for i, sub_id, ministry, on in [
        (35, 'employment-standards-tribunal', SDL, '2001-06-05'), (34, 'workers-compensation-review-board', SDL, '2001-06-05'),
        (49, 'workers-compensation-review-board', 'Ministry of Labour', '1976-10'), (151, 'workers-compensation-review-board', 'Ministry of Labour', '1997'),
        (153, 'workers-compensation-review-board', 'Ministry of Labour', '1998'), (160, 'workers-compensation-appeal-tribunal', SDL, '2004-03-25')]:
    parent(sub_id, ministry, on, {4: 'year', 7: 'month', 10: 'day'}[len(on)], CM[i], f"for the fiscal year {CM[i]['date']}" if '/' in CM[i]['date'] else None)
# Subsidiaries: the owner on a day.
parent('bcr-properties', 'British Columbia Railway Company', '1984-06-19', 'day', CH[20])
parent('bcr-properties', 'British Columbia Railway Company', '1995-03-31', 'day', CH[21])
parent('powertech-labs', 'BC Hydro', '1989-03-31', 'day', CH[72])
parent('bc-renal', 'Provincial Health Services Authority', '2002-04-01', 'day', HP[1]) if not any(p.get('from') for p in by_id['bc-renal']['parents']) else None
parent('bc-childrens-hospital', 'Provincial Health Services Authority', '2003-10-24', 'day', HP[20])

# ── Events ───────────────────────────────────────────────────────────────────────────────────────

EVENTS = []


def event(slug, subject, kind, title, date, row, *, until=None, note=None, related=(), certainty='documented', source=None):
    precision = {4: 'year', 7: 'month', 10: 'day'}[len(date)]
    EVENTS.append({
        'id': f'llbc2026:{slug}', 'subject_id': subject, **({'related_subject_ids': list(related)} if related else {}), 'event_type': kind, 'title': title,
        'date': {'start': date, 'end': until, 'precision': f'{precision}_range' if until else precision, 'range_end_inclusive': bool(until)},
        'temporal_status': 'source_reported_past', 'certainty': certainty,
        'evidence': source or {'source_url': url(row), 'source_title': row['title'], 'locator': cite(row)},
        **({'interpretation_notes': note} if note else {}), 'reviewed_on': CHECKED})


# A7, A11
event('richmond-hospital-1997', 'vancouver-richmond-health-board', 'amalgamation', 'Richmond Hospital amalgamates with the board, through the Richmond Health Services Society', '1997-05-01', HR[25])
event('richmond-health-department-1997', 'vancouver-richmond-health-board', 'functions_transferred', 'The Richmond Health Department follows into the board', '1997-06-01', HR[25])
event('fnhc-2007', 'first-nations-health-authority', 'related_body_origin', 'First Nations Health Council established', '2007-02', HR[34], note='The Authority’s own later history, which says the Council was a political body, not a legal entity. No day found.')
event('tripartite-plan-2007', 'first-nations-health-authority', 'agreement_signed', 'Tripartite First Nations Health Plan signed', '2007-06-11', HR[32], note='Approved by the parties on 27 May 2007.')
event('tripartite-framework-2011', 'first-nations-health-authority', 'agreement_signed', 'British Columbia Tripartite Framework Agreement on First Nation Health Governance made', '2011-10-13', HR[33], note='“Made as of” this day, between Canada, British Columbia and the First Nations Health Society.')
# B, C3, C4
event('renal-phsa-agreement-2002', 'sub-bc-renal', 'governance_observed', 'PHSA’s first performance agreement lists the BC Provincial Renal Agency among the agencies it governs, manages and funds', '2002-04-01', HP[1], related=['provincial-health-services-authority'], note='The agreement runs from this day; it is not the instrument that transferred the agency.')
event('bccdc-funding-phsa-2002', 'sub-bc-centre-for-disease-control', 'financial_provision', 'BCCDC’s funding from the Ministry of Health Services begins to come through PHSA', '2002-04-01', HP[6], related=['provincial-health-services-authority'], note='A funding relation, not accountability.')
event('fpsc-phsa-grants-2002', 'forensic-psychiatric-services-commission', 'financial_provision', 'PHSA pays the Commission’s operating grants, $49.9 million in 2002/03; the ministry paid them the year before', '2002-04-01', HP[8], until='2003-03-31', related=['provincial-health-services-authority'])
event('fpsc-riverside-1975', 'forensic-psychiatric-services-commission', 'functions_transferred', 'Administration of the Riverside Unit at Essondale formally passes to the Commission', '1975-12', HP[10], note='Not the start of the corporation.')
event('ehsc-phsa-announced-2010', 'emergency-health-services-commission', 'policy_announced', 'The Health Services Minister announces that the Commission and the BC Ambulance Service will move to PHSA', '2010-03-11', HP[12], related=['provincial-health-services-authority'])
event('ehsc-effective-1974', 'emergency-health-services-commission', 'legal_establishment', 'The Department of Health’s report has the Commission established effective 1 July 1974', '1974-07-01', HP[14], certainty='conflicting', note='Kept beside the royal assent of its Act on 30 May 1974, which had no deferred commencement, and the members’ appointments of 12 June. The report ties this day to the ambulance takeover, so it may date the start of operations.')
event('cardiac-program-2003', 'sub-cardiac-services-bc', 'organizational_milestone', 'PHSA has appointed Dr. Robert Halpenny to lead the establishment of a provincial cardiac services program', '2003-08', HP[16], related=['provincial-health-services-authority'], note='A progress report of August 2003: the program was then being set up.')
event('childrens-agency-2003', 'sub-bc-childrens-hospital', 'roster_observed', 'PHSA’s agreement lists BC Children’s Hospital with Sunny Hill, and BC Women’s Hospital, as separate agencies', '2003-10-24', HP[20], related=['provincial-health-services-authority'], note='The 2002/03 agreement listed one Children’s and Women’s Health Centre. The society stayed one body.')
event('correctional-health-instrument-2017', 'provincial-health-services-authority', 'agreement_effective', 'PHSA takes on health care in provincial correctional centres under an operational agreement and a direction from the Ministry of Health', '2017-10-01', HP[21], related=['sub-bc-mental-health-and-substance-use-services'])
event('hibc-2005', 'sub-bc-pharmacare', 'administration_contracted', 'Administration of the Medical Services Plan and PharmaCare passes to MAXIMUS BC, as Health Insurance BC', '2005-04-01', HP[24], related=['sub-medical-services-plan'], note='An administrative contract, not an incorporation; policy stayed with the ministry.')
event('hospital-insurance-plan-1949', 'bc-hospital-insurance-service', 'program_launch', 'Provincial hospital insurance begins', '1949-01-01', HP[26], note='The day set for the plan. The body was at work before it.')
event('hospital-act-moved-1948', 'bc-hospital-insurance-service', 'functions_transferred', 'Administration of the Hospital Act passes from the Provincial Secretary to the Minister of Health and Welfare', '1948', HP[27])
event('hospital-act-merged-1949', 'bc-hospital-insurance-service', 'functions_transferred', 'Administration of the Hospital Act is merged with the Hospital Insurance Act’s, under the Commissioner of Hospital Insurance', '1949', HP[28])
event('board-of-health-1943', 'sub-office-of-the-provincial-health-officer', 'administrative_placement', 'The Provincial Board of Health’s services are organized as a branch of the Provincial Secretary’s Department, the Provincial Health Officer serving as the Board’s Secretary', '1943', HP[30], note='The Board itself was the Lieutenant Governor in Council. Seen for this year only.')
# D1, F
FY = {i: fiscal for i, _, _, fiscal in MOVED}
for i, slug, subject, title in [
        (220, 'motor-vehicle-department-1988', 'sub-motor-vehicle-branch', 'The Motor Vehicle Department, with its Motor Carrier Branch, moves from Transportation and Highways to the Solicitor General'),
        (221, 'corrections-1988', 'sub-bc-corrections', 'Corrections moves from the Attorney General to the Solicitor General'),
        (222, 'security-programs-1988', 'sub-security-programs', 'Police Services, with the Security Programs Division, moves from the Attorney General to the Solicitor General'),
        (286, 'corrections-1991', 'sub-bc-corrections', 'Corrections moves with the rest of the Solicitor General’s ministry to the Attorney General'),
        (287, 'security-programs-1991', 'sub-security-programs', 'Security Programs moves with the rest of the Solicitor General’s ministry to the Attorney General'),
        (288, 'liquor-licensing-1991', 'sub-liquor-and-cannabis-regulation-branch', 'Liquor administration moves from Labour and Consumer Services to the Attorney General'),
        (330, 'liquor-licensing-1986', 'sub-liquor-and-cannabis-regulation-branch', 'Liquor Control and Licensing moves from Consumer and Corporate Affairs to Labour and Consumer Services'),
        (427, 'crown-corporations-secretariat-1993', 'sub-crown-agencies-secretariat', 'The Crown Corporations Secretariat moves from Finance and Corporate Relations to the new Ministry of Employment and Investment'),
        (223, 'sports-fund-1988', 'sub-physical-fitness-and-amateur-sports-fund', 'The Physical Fitness and Amateur Sports Fund moves from Tourism and Provincial Secretary to Municipal Affairs, Recreation and Culture'),
        (429, 'sports-fund-1993', 'sub-physical-fitness-and-amateur-sports-fund', 'The Physical Fitness and Amateur Sports Fund moves from Municipal Affairs to Government Services and Sports'),
        (336, 'sports-fund-1986', 'sub-physical-fitness-and-amateur-sports-fund', 'Recreation and Sport, which administers the Physical Fitness and Amateur Sports Fund, moves to Tourism, Recreation and Culture')]:
    opened = int(FY[i][:4])
    event(slug, subject, 'functions_transferred', title, f'{opened}-04-01', BR[i], until=f'{opened + 1}-03-31', note='The Public Accounts give the fiscal year of the transfer, not the day.')
event('family-justice-2001', 'sub-family-justice-services-division', 'functions_transferred', 'The Family Justice Services Division, until then in Corrections, goes to the Attorney General in the 2001 reorganization', '2001', BR[369])
event('crown-secretariat-premier-2001', 'sub-crown-agencies-secretariat', 'functions_transferred', 'The Crown Corporations Secretariat goes from Finance to the Office of the Premier in the 2001 reorganization', '2001', BR[373])
event('paab-2002', 'sub-property-assessment-appeal-board', 'responsibility_changed', 'The Property Assessment Appeal Board moves to the Ministry of Sustainable Resource Management', '2002-04-01', BR[45])
event('parp-2002', 'sub-property-assessment-review-panels', 'responsibility_changed', 'The Property Assessment Review Panels move to the Ministry of Sustainable Resource Management', '2002-04-01', BR[46])
event('gaming-secretariat-2001', 'sub-gaming-policy-secretariat', 'responsibility_changed', 'The Gaming Policy Secretariat moves from the labour ministry to Public Safety and Solicitor General', '2001-06-05', BR[59])
event('gaming-commission-2001', 'sub-bc-gaming-commission', 'responsibility_changed', 'The BC Gaming Commission moves from the labour ministry to Public Safety and Solicitor General', '2001-06-05', BR[60])
event('gaming-labour-1999', 'sub-bc-gaming-commission', 'responsibility_changed', 'The Gaming Commission, the Racing Commission, the Lottery Corporation and gaming, except audit and investigation, move from Employment and Investment to Labour', '1999-07-21', None, related=['bclc', 'bc-racing-commission'], source={'source_url': OIC_1999, 'source_title': 'Order in Council 897/1999', 'locator': 'Approved 21 July 1999, appendix s. 13 (PDF p. 4)'})
event('motor-vehicle-icbc-announced-1996', 'sub-motor-vehicle-branch', 'policy_announced', 'The Premier announces that the Motor Vehicle Branch will be merged with ICBC', '1996-03-04', BR[184], related=['icbc'])
event('youth-mental-health-1997', 'sub-child-and-youth-mental-health-services', 'functions_transferred', 'Child and youth mental health staff and programs move from the Ministry of Health to the new Ministry for Children and Families', '1997', BR[149], note='In the final months of the fiscal year 1996/97; no day is given.')
event('sheriffs-fees-1973', 'sub-bc-sheriff-services', 'organizational_milestone', 'The last sheriffs paid by fees are replaced with public servants', '1973-04', BR[129], note='Second-hand: the source cites the Sheriff Services Program Inventory and Review.')
event('parks-offices-1991', 'sub-bc-parks', 'office_abolished', 'The separate offices of the Minister of Crown Lands and the Minister of Parks end; a Minister of Lands and Parks follows', '1991-04-15', BR[290])
# E2, E4, E5, E7, E8, E10, E11, E12
event('crown-committee-members-1977', 'crown-corporations-committee-1977', 'executive_appointment', 'The committee’s first fourteen members are appointed', '1977-10-21', CH[1])
event('crown-committee-2004', 'crown-corporations-committee-2001', 'governance_change', 'The committee is appointed again', '2004-04-01', CH[3])
event('crown-committee-2018', 'crown-corporations-committee-2001', 'governance_change', 'The Assembly gives the committee terms of reference on transportation network services', '2018-11-27', CH[4], note='Extended on 21 February 2019.')
event('gaming-act-2003', 'sub-gaming-policy-and-enforcement-branch', 'statute_in_force', 'The remaining cited sections of the Gaming Control Act come into force (B.C. Reg. 59/2003)', '2003-04-01', CH[11], related=['bc-racing-commission'])
event('bclc-bingo-2001', 'bclc', 'function_added', 'BCLC takes over the management of commercial bingo during 2001/02', '2001-04-01', CH[12], until='2002-03-31', note='Fits the transfer scheduled for 15 January 2002; the report gives no day.')
event('vancouver-wharves-1993', 'bc-railway-company', 'acquisition', 'BC Rail Ltd. buys all the common shares of Vancouver Wharves Ltd.', '1993-03-25', CH[16], note='The price is stated two ways: $15.75 million cash in these accounts, and $5.8 million cash with $10.3 million in loans to the subsidiary in the next year’s (Legislative Library item 271192, PDF p. 195).')
event('vancouver-wharves-shares-1993', 'bc-railway-company', 'ownership_transferred', 'The shares of Vancouver Wharves pass from BC Rail Ltd. to British Columbia Railway Company', '1993-12-31', CH[18])
event('bc-rail-ltd-1984', 'bc-railway-company', 'assets_transferred', 'British Columbia Railway Company sells its railway undertaking to BC Rail Ltd., and its undeveloped land and industrial parks to BCR Properties Ltd.', '1984-06-19', CH[19], related=['sub-bcr-properties'], note='By the company’s audited statements. The Environmental Appeal Board’s later account, also held, gives 12 June 1984.')
event('hcbc-subsidiaries-1989', 'housing-corporation-of-bc', 'dissolution', 'Two subsidiaries, Dunhill Development Corporation and HCBC Construction Ltd., are wound up', '1989-02-01', CH[22], note='The registry struck company No. 91003 off on 12 June 1989.')
event('duke-point-shares-1989', 'sub-duke-point-development', 'ownership_transferred', 'Duke Point Development’s shares, passed from BC Development Corporation to BC Enterprise Corporation, go to the Minister of Finance', '1989-08-31', CH[23])
event('ferry-commissioner-first-order-2003', 'sub-bc-ferry-commission', 'function_milestone', 'The Ferries Commissioner makes Order 03-01, the earliest found', '2003-10-31', CH[24])
# E5, land titles: the Authority is a related body, not a drawn one, so its dates are in src/government/relatedBodies.js.
event('partnerships-bc-start-2002', 'partnerships-bc', 'operational_start', 'Partnerships BC begins operating', '2002-06-30', CH[44])
event('bciif-2000', 'inbc', 'related_body_origin', 'BC Immigrant Investment Fund Ltd., the company later renamed InBC, incorporated', '2000-09-19', CH[53])
event('forest-practices-start-1995', 'forest-practices-board', 'operational_start', 'The Forest Practices Board begins work', '1995-01', CH[57])
event('harbours-bcdc-1983', 'bc-harbours-board', 'assets_transferred', 'The Board’s other assets and liabilities pass to British Columbia Development Corporation (OIC 1703/1983)', '1983-10-31', CH[64], related=['bc-development-corporation'])
event('eao-act-proclaimed-1995', 'sub-environmental-assessment-office', 'statute_in_force', 'Environmental Assessment Act proclaimed', '1995-06-30', CH[67], note='The office’s own report has it established during the winter of 1994–95.')
event('powertech-origin-1989', 'sub-powertech-labs', 'retrospective_origin_claim', 'BC Hydro dates Powertech’s formation, from its research and development unit, to 1989', '1989', CH[71])
# G2, G3
event('ombudsman-operating-1979', 'ombudsperson', 'operational_start', 'The Ombudsman’s 1994 report has the office operating from 1 July 1979', '1979-07-01', LG[3], certainty='conflicting', note='Kept beside 1 October 1979, when the office opened. The two may date different steps.')
event('ombudsman-schools-1992', 'ombudsperson', 'jurisdiction_expansion', 'The Ombudsman’s jurisdiction extends to schools and school boards', '1992-11-01', LG[2])
event('ombudsman-hospitals-1993', 'ombudsperson', 'jurisdiction_expansion', 'The Ombudsman’s jurisdiction extends to hospitals, universities and colleges', '1993-04', LG[1])
event('ombudsman-professions-1993', 'ombudsperson', 'jurisdiction_expansion', 'The Ombudsman’s jurisdiction extends to self-regulating professional bodies', '1993-10', LG[1])
event('ombudsman-local-1995', 'ombudsperson', 'jurisdiction_expansion', 'The Ombudsman acquires jurisdiction over local governments', '1995-06-15', LG[0])
event('foippa-1993', 'information-and-privacy-commissioner', 'statute_in_force', 'The Freedom of Information and Protection of Privacy Act is proclaimed, for ministries, agencies and Crown corporations', '1993-10-04', LG[7])
event('foippa-professions-1995', 'information-and-privacy-commissioner', 'jurisdiction_expansion', 'The Freedom of Information and Protection of Privacy Act extends to self-governing professional bodies', '1995-11-06', LG[5])
event('auditor-appointed-1978', 'auditor-general', 'roster_observed', 'The first annual report lists 25 public bodies of which the Auditor General is the appointed auditor', '1978-03-31', LG[9])
event('auditor-appointed-1979', 'auditor-general', 'roster_observed', 'The Auditor General is the appointed auditor of 27 public bodies', '1979-03-31', LG[10])
event('auditor-appointed-1993', 'auditor-general', 'roster_observed', 'The Auditor General lists the government entities and trust funds the office audits, and those with private auditors', '1993-03', LG[13])
event('wcb-governors-1991', 'workers-compensation-board', 'governance_change', 'All 13 governors of the Board are appointed by the Lieutenant Governor in Council', '1991-06-03', CM[210])
event('apprenticeship-board-1980', 'provincial-apprenticeship-board', 'executive_appointment', 'The Minister of Labour appoints the 13 members of the new Provincial Apprenticeship Board', '1980-01-01', CM[214])
# G5
event('franchise-registration-1859', 'legislative-assembly', 'franchise_change', 'Vancouver Island’s Registration of Voters Act passed: a voter must first be registered', '1859-10-07', LG[17], note='A colonial Act, before the province.')
event('franchise-vancouver-island-1859', 'legislative-assembly', 'franchise_change', 'Vancouver Island’s Franchise Act passed: male British subjects of full age, four months resident, who meet a property or professional test', '1859-11-03', LG[16], note='A colonial Act, before the province. The day it passed; the assent is not printed.')
event('franchise-colony-1870', 'legislative-assembly', 'franchise_change', 'The united colony’s vote goes to men of 21 with a British subject’s privileges who can read English, with no property test stated', '1870-08-09', LG[19], note='For the elected members of the Legislative Council. No racial exclusion is stated.')
event('franchise-residence-1870', 'legislative-assembly', 'franchise_change', 'Voters must have lived three months in their district', '1870-10-13', LG[20])
event('election-regulation-1871', 'legislative-assembly', 'legislation_enacted', 'The Election Regulation Act, 1871 regulates elections to the Legislature', '1871-03-22', LG[21], note='The date the Act carries. Who could vote was in the separate Qualification and Registration of Voters Act, 1871.')
event('franchise-repeal-1871', 'legislative-assembly', 'legislation_repealed', 'The Statute Repeal Act, 1871 repeals Vancouver Island’s franchise, representation and registration Acts', '1871-03-27', LG[18])
event('franchise-language-1985', 'legislative-assembly', 'legislation_assented', 'The Charter of Rights Amendment Act, 1985 removes gender differences from the Election Act', '1985-12-02', LG[27])
event('franchise-prisoners-2003', 'legislative-assembly', 'legislation_assented', 'The disqualification of prisoners serving two years or more is removed from provincial elections (S.B.C. 2003, c. 37)', '2003-05-29', LG[28])
# H3, H4, H5
event('legislative-library-1894', 'legislative-assembly', 'unit_established', 'The Legislative Library is established by statute, under a committee chaired by the Speaker', '1894-04-11', LG[37], note='Its statutory footing: the Act takes in a collection the Assembly already had.')
event('civil-service-1948', 'civil-service-commission', 'measure_context', '6,417 civil servants are enrolled under the Civil Service Act', '1948-12-31', LG[41], note='Enrolment under the Act, not all government workers.')
event('civil-service-1963', 'civil-service-commission', 'measure_context', 'The civil service numbers 10,445', '1963-12-31', LG[43], note='8,988 permanent or probationary and 1,457 casual.')
event('civil-service-1970', 'civil-service-commission', 'measure_context', 'Departments employ 22,763, and 26,790 with the Liquor Control Board and BC Ferries', '1970-12-31', LG[44], note='A wider measure than the earlier reports’: the two series do not join.')
event('ola-divisions-2004', 'open-learning-agency', 'functions_transferred', 'International Credit and Evaluation Services joins BCIT, and Open School moves to a ministry', '2004-05', LG[47], note='The Agency’s 2006/07 report names the Ministry of Labour and Citizens’ Services, which was formed in 2005.')
event('ola-skills-centres-2004', 'open-learning-agency', 'function_ended', 'The Agency’s Skills Centres close', '2004-08', LG[47])
event('ola-tru-2005', 'open-learning-agency', 'functions_transferred', 'BC Open University and Open College pass to Thompson Rivers University', '2005-04-01', LG[46], note='The day the audited statements give for the transfer of $2.2 million of deferred contributions. The ministry had written on 28 February 2005 that the University would take legal responsibility on 31 March.')

# E3: the 1976 report that the November review could not retrieve, now read (item 77178, PDF p. 73).
for held in load(RESEARCH / 'atlas/events-prhc-2026-11-12.json')['events']:
    if held['id'] == 'atlas:prhc-name-1976-report' and held['evidence']['source_url'] is None:
        held['title'] = 'Named “Provincial Rental Housing Corporation” in the 1976 ministry annual report'
        held['evidence'] = {
            'source_url': 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/77178',
            'locator': 'Ministry of Municipal Affairs and Housing, annual report 1976, printed page 70 (PDF page 73)',
            'basis': 'page_read', 'date_basis': 'reporting_year'}
        held['interpretation_notes'] = 'The name heads both columns of the page in three lines of bold capitals: a page heading, not shown to be a corporate mark. The page lists Hon. Hugh A. Curtis as president; PDF page 52 puts the corporation under the Department of Housing. The year is the one reported on, not a publication or logo-adoption date.'
        held['reviewed_on'] = CHECKED

held_ids = {e['id'] for p in (RESEARCH / 'atlas').glob('events-*.json') if NAME not in p.name for e in json.loads(p.read_text())['events']}
ids = [e['id'] for e in EVENTS]
assert len(ids) == len(set(ids)) and not held_ids & set(ids), 'an event id is used twice'

# ── Write ────────────────────────────────────────────────────────────────────────────────────────


def write(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n')


BY = f'research/reviews/{NAME}/convert.py'
write(HISTORY / f'bodies-{NAME}.json', {'note': f'Bodies the Legislative Library’s digital collections give a date for (WANTED.md E10). Written by {BY}.', 'records': BODIES})
write(HISTORY / f'responsible-{NAME}.json', {
    'note': f'Which ministry answered for a body, from the Legislative Library’s digital collections and the orders they led to (WANTED.md E1, E3). A row with `coverage: observation_only` is what one source shows on one date, and is used in that year alone. Written by {BY}.',
    'records': {key: sorted(rows, key=lambda r: r.get('from') or r['observed_on']) for key, rows in sorted(RESPONSIBLE.items())}})
write(RESEARCH / 'atlas' / f'events-{NAME}.json', {
    'metadata': {'title': 'Legislative Library of British Columbia, digital collections: reviewed findings', 'as_of': CHECKED, 'produced_by': BY,
                 'conventions': {'date_precision': 'kept as the source states it; a fiscal year is a day range, never a day'}},
    'conflicts': [{
        'subject': 'Nisga’a Valley Health Board (not drawn)', 'gap': 'A10',
        'claims': [
            {'claim': 'Registered as a society on 16 October 1984 (S0019586), renamed Authority on 31 August 2004', 'source': 'BC Registries, as WANTED.md A10 records it'},
            {'claim': 'The Nisga’a have run their own health care through the board since 1989', 'source': url(HR[30]), 'locator': cite(HR[30])},
            {'claim': 'Established under the Health Authorities Act, and still under its old name at 31 March 2005', 'source': url(HR[31]), 'locator': cite(HR[31])}],
        'resolution': 'Unresolved: the audited statements and the registry disagree on what the board is in law. Both are kept.'}],
    'events': EVENTS})
save()

print(f'{len(changed)} held values changed this run')
for row in changed:
    print('  ', ' | '.join(str(v) for v in row))
print(f'{len(EVENTS)} events, {len(BODIES)} new bodies, {sum(1 for r in RESPONSIBLE.values() for x in r if x.get("from"))} periods and {sum(1 for r in RESPONSIBLE.values() for x in r if x.get("coverage"))} observations for {len(RESPONSIBLE)} bodies')
for row in sorted(set(clashes)):
    print('two ministries in one year:', ' | '.join(row))
print('sub-agencies', sub_count, 'F2 rows left out', len(left_out))
