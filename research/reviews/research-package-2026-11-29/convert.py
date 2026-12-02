"""Brings the 29 November 2026 research package (package/, kept as delivered) into the history.

Run from the repository root, after the Round 4 and LLBC converters (this one patches files they write):

    python3 -I research/reviews/research-package-2026-11-29/convert.py
    npm run build:government

Writes:
  research/atlas/events-research-package-2026-11-29.json   events, each citing the package record it
                                                            comes from and that record's own source
  research/history/links-research-package-2026-11-29.json  new links (BCTC's Key Agreements; the
                                                            Abbotsford hospital company's shareholders)
  research/history/bodies-research-package-2026-11-29.json day-level starts for four current Crown
                                                            bodies, and the Southern Interior
                                                            Development Initiative Trust

Patches, idempotently:
  research/history/bodies.json                    BCTC, PCC, Pacific Carbon Trust, Land and Water BC and
                                                  Expo 86 ends; EHSC's start meaning; the gap notes
  research/history/bodies-public-accounts-2026-11-27.json  FPSC's 1974 start
  research/history/bodies-round4.json             later sightings of five rural health boards
  research/history/links-2026-11-28.json          BC Ferries' share issue and terminal leases; BCTC's
                                                  operating period; Powerex's 2009 sighting
  research/history/sub-agencies-researched.json   Powerex, Catamaran Ferries, GPEB, Perinatal Services BC,
                                                  BC Parks and the Conservation Officer Service

Every date keeps the role its source gives it: an assent is not a commencement, an order's approval is
not its effective day, an announcement or a plan is not the thing done, an operational end is not a
legal dissolution, and a sighting is not a period. A record's `limits` travel with it as the event's
notes unless a note here says more.
"""

import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
RESEARCH = ROOT / 'research'
CHECKED = '2026-11-29'
DATA = json.loads((HERE / 'package/PofBC_Evidence_2026-11-29.json').read_text(encoding='utf-8'))
R = {record['id']: record for record in DATA['records']}
PACKAGE = 'research/reviews/research-package-2026-11-29/package/PofBC_Evidence_2026-11-29.json'

# Records whose source was opened again on 29 November 2026 during integration, and said what the
# record says (README, "Re-read").
REREAD = {'ROOT-004', 'ROOT-009', 'ROOT-016', 'ROOT-017', 'ROOT-018', 'ROOT-022', 'ROOT-024', 'ROOT-025',
          'ROOT-026', 'ROOT-027', 'ROOT-029', 'CROWN-002', 'CROWN-004', 'CROWN-006', 'CROWN-009',
          'CROWN-022', 'CROWN-027'}

# ── Ids ───────────────────────────────────────────────────────────────────────────────────────────

BCTC = 'bc-transmission-corporation'
HYDRO = 'bc-hydro'
BCFS = 'bc-ferry-services-inc'
BCFC = 'bc-ferry-corporation'
BCTFA = 'bc-transportation-financing-authority'
FERRY_COMMISSION = 'sub-bc-ferry-commission'
ICBC = 'icbc'
BCLC = 'bclc'
MVB = 'sub-motor-vehicle-branch'
GPEB = 'sub-gaming-policy-and-enforcement-branch'
GAMING_GONE = ['sub-gaming-policy-secretariat', 'sub-bc-gaming-commission', 'sub-gaming-audit-and-investigation-office']
POWEREX = 'sub-powerex'
OGC = 'oil-and-gas-commission'
BCER = 'bc-energy-regulator'
PCC = 'provincial-capital-commission'
PCT = 'pacific-carbon-trust'
LWBC = 'land-and-water-bc'
FII = 'forestry-innovation-investment'
FESBC = 'forest-enhancement-society'
BCFMA = 'bc-family-maintenance-agency'
BCIB = 'bc-infrastructure-benefits'
SIDIT = 'etsi-bc'
EXPO = 'expo-86-corporation'
PARKS = 'sub-bc-parks'
WILDFIRE = 'sub-bc-wildfire-service'
FPSC = 'forensic-psychiatric-services-commission'
EHSC = 'emergency-health-services-commission'
MSC = 'sub-medical-services-commission'
PHSA = 'provincial-health-services-authority'
PSBC = 'sub-perinatal-services-bc'
BCMHSUS = 'sub-bc-mental-health-and-substance-use-services'
FRASER = 'fraser-health'
CHILDRENS = 'sub-bc-childrens-hospital'
WOMENS = 'sub-bc-womens-hospital'
HEALTH_1973 = 'department-of-health-1973'
HSHI_1959 = 'department-of-health-services-and-hospital-insurance-1959'

PRECISION = {'day': 'day', 'month': 'month', 'year': 'year'}


# ── Helpers ───────────────────────────────────────────────────────────────────────────────────────

def source(rid):
    record = R[rid]
    return record['source_url'], record['source_title'], record['source_locator']


def evidence(rid):
    url, title, locator = source(rid)
    found = {'source_url': url, 'source_title': title, 'locator': locator, 'kind': R[rid]['evidence_grade'],
             'package_record': f'{PACKAGE}#{rid}'}
    if rid in REREAD:
        found['re_read_on'] = CHECKED
    return found


def act(title, chapter=None, relation=None, note=None):
    slug = ''.join(ch if ch.isalnum() else '-' for ch in title.lower().replace('’', '').replace("'", ''))
    while '--' in slug:
        slug = slug.replace('--', '-')
    entry = {'id': f'act-{slug.strip("-")}', 'type': 'act', 'title': title, 'relation': relation}
    if chapter:
        entry['citations'] = [chapter]
    if note:
        entry['note'] = note
    return entry


def oic(number, year, relation=None, note=None):
    entry = {'id': f'oic-{year}-{number}', 'type': 'order_in_council', 'title': f'OIC {number}/{year}', 'relation': relation}
    if note:
        entry['note'] = note
    return entry


def reg(number, year, relation=None, note=None):
    entry = {'id': f'bc-reg-{year}-{number}', 'type': 'regulation', 'title': f'B.C. Reg. {number}/{year}', 'relation': relation}
    if note:
        entry['note'] = note
    return entry


def notice(id, title, relation=None):
    return {'id': id, 'type': 'registry_notice', 'title': title, 'relation': relation}


events = []


def ev(key, rid, subject, etype, title, date=None, precision=None, notes=None, related=None, related_events=None,
       instruments=None, certainty=None, competing=None, end=None):
    record = R[rid]
    date = date or record['date']
    precision = precision or PRECISION[record['date_precision']]
    row = {
        'id': f'pkg20261129:{key}',
        'subject_id': subject,
        'event_type': etype,
        'title': title,
        'date': {'start': date, 'end': end, 'precision': precision, 'range_end_inclusive': False},
        'temporal_status': 'source_reported_past',
        'evidence': evidence(rid),
        'reviewed_on': CHECKED,
        'notes': notes or record.get('limits'),
    }
    if related:
        row['related_subject_ids'] = related
    if related_events:
        row['related_event_ids'] = related_events
    if instruments:
        row['instruments'] = instruments
    if certainty:
        row['certainty'] = certainty
    if competing:
        row['competing_event_ids'] = competing
    events.append(row)


# ── G1a: the British Columbia Transmission Corporation ─────────────────────────────────────────────

TCA = 'Transmission Corporation Act'
ev('bctc-act-assent-2003', 'ROOT-001', BCTC, 'legislation_assented', 'Transmission Corporation Act receives royal assent',
   instruments=[act(TCA, 'SBC 2003, c. 44')])
ev('bctc-act-order-2003', 'ROOT-002', BCTC, 'commencement_order_approved', 'OIC 723/2003 approved, bringing the Transmission Corporation Act into force',
   notes='The order\'s approval. The regulation bulletin dates the Act\'s force to the next day (the following event).',
   instruments=[oic(723, 2003), act(TCA)])
ev('bctc-act-in-force-2003', 'ROOT-003', BCTC, 'statute_in_force', 'Transmission Corporation Act in force (B.C. Reg. 306/2003)',
   notes='The statute\'s commencement, not BCTC\'s incorporation. BC Hydro\'s 2004/05 service plan says the Act "came into effect on July 24, 2003", the day OIC 723/2003 was approved (re-read 29 Nov. 2026, PDF text p. 2377 of the plan\'s text layer); the regulation bulletin\'s 25 July is kept as the commencement.',
   related_events=['pkg20261129:bctc-act-order-2003'],
   instruments=[act(TCA), reg(306, 2003)])
ev('bctc-operations-2003', 'ROOT-004', BCTC, 'operational_start', 'BCTC officially begins operation',
   notes='"The British Columbia Transmission Corporation (BCTC) officially began operation on August 1, 2003, following the government\'s designation of a Transition Agreement and an Employee Transfer Agreement" (re-read). Until it had its own BCUC-approved tariff it operated BC Hydro\'s wholesale transmission tariff as BC Hydro\'s agent.',
   related=[HYDRO])
ev('bctc-key-agreements-dated-2003', 'ROOT-005', HYDRO, 'agreement_signed', 'Five Key Agreements between BC Hydro and BCTC dated as of 12 November 2003 (master; asset management and maintenance; asset lease, licence and transfer; transmission operating; support services)',
   notes='A common "as of" date, not proof that each was executed that day.', related=[BCTC],
   instruments=[oic(1083, 2003, note='Schedule A lists the five agreements and their date.')])
ev('bctc-key-agreements-designated-2003', 'ROOT-006', BCTC, 'designation_order_made', 'OIC 1083/2003 designates the five Key Agreements with BC Hydro under s. 3 of the Transmission Corporation Act',
   notes='The order\'s approval day. Its online resume has an apparent typo in the statutory authority; the original order is cited.',
   related=[HYDRO], related_events=['pkg20261129:bctc-key-agreements-dated-2003'],
   instruments=[oic(1083, 2003), act(TCA, relation=None, note='Designation under s. 3.')])
ev('bctc-transfer-to-hydro-2010', 'ROOT-007', BCTC, 'assets_and_obligations_transferred', 'Clean Energy Act transfers BCTC\'s shares, employees and specified property and obligations to BC Hydro',
   notes='Part 7, ss. 21-33, in force 5 July 2010 (s. 77). Contracts governed by, and permits issued under, another jurisdiction\'s law, with their obligations and liabilities, are excepted. This ends BCTC\'s operations as a separate company; it is not its legal dissolution (BC Hydro still lists it as a dormant subsidiary on 31 March 2025).',
   related=[HYDRO],
   instruments=[act('Clean Energy Act', 'SBC 2010, c. 22', relation='reorganized_by', note='Part 7, ss. 21-33.')])
ev('bctc-key-agreements-ceased-2010', 'ROOT-008', BCTC, 'agreements_ceased', 'The designated Key Agreements between BC Hydro and BCTC cease (Clean Energy Act, s. 33)',
   related=[HYDRO], related_events=['pkg20261129:bctc-key-agreements-designated-2003'],
   instruments=[act('Clean Energy Act', note='Section 33.')])
ev('bctc-dormant-2025', 'ROOT-009', BCTC, 'corporate_status_observed', 'BC Hydro lists British Columbia Transmission Corporation among its inactive or dormant subsidiaries',
   notes='"As of March 31, 2025": a sighting of the company, not of the 2003-2010 operating corporation (re-read, Appendix B). Its legal end is not traced.',
   related=[HYDRO])

# ── E4: the modern ferry structure ─────────────────────────────────────────────────────────────────

ev('bcfs-shares-issued-2003', 'ROOT-011', BCFS, 'share_issue', 'BC Ferry Services issues one Class B voting common share and 75,477 Class C preferred shares',
   notes='Audited accounts (Note 7(b)), not the share register or the executed memorandum. The shares\' holders are recorded as links (the Authority\'s voting share; the Province\'s preferred shares).',
   related=['bc-ferry-authority-2003'])
ev('ferry-terminal-master-agreement-2003', 'ROOT-013', BCTFA, 'agreement_signed', 'The ferry terminal Master Agreement takes effect (amended 1 April 2003)',
   notes='The Master Agreement\'s effective day; the terminal leases have their own date (1 April 2003, the link "Leases property to"). The prospectus does not name the parties on this page; the day is before BC Ferry Services\' 2 April conversion.',
   related=[BCFS, BCFC])
ev('ferries-commissioner-crilly-2003', 'ROOT-015', FERRY_COMMISSION, 'executive_appointment', 'Martin Crilly appointed British Columbia Ferries Commissioner (OIC 784/2003)',
   notes='Dates the person\'s appointment, effective 11 August 2003; the office keeps its own start (the Act\'s force, 1 April 2003). It does not show that no one was appointed earlier. His term\'s end is not traced, so he is not entered as the office\'s holder.',
   instruments=[oic(784, 2003)])

# ── E12: Motor Vehicle Branch, gaming, Accenture, Powerex ──────────────────────────────────────────

ev('mvb-icbc-phase-one-1996', 'ROOT-016', MVB, 'functions_transferred', 'First phase of the merger of ICBC and the Motor Vehicle Branch in place',
   notes='As the Premier\'s 1999 backgrounder reports it (re-read). The first phase, not the end of every Motor Vehicle Branch function.',
   related=[ICBC], related_events=['llbc2008:icbc-mvb-amalgamation-announced-1996'])
ev('mvb-icbc-phase-two-1997', 'ROOT-017', MVB, 'functions_transferred', 'Second phase of the ICBC-Motor Vehicle Branch merger completed: vehicle standards and inspections and commercial vehicle transport regulation',
   notes='Month only. What remained of the branch after December 1997, and its ministries, are not traced.',
   related=[ICBC], related_events=['pkg20261129:mvb-icbc-phase-one-1996'])
ev('gaming-restructuring-announced-2001', 'ROOT-018', GPEB, 'policy_announced', 'Five gaming organizations to be consolidated into two: a gaming policy and enforcement division of the Ministry of Public Safety and Solicitor General, and BCLC',
   notes='Release dated 14 September 2001 (its identifier says 2002; re-read). The five: the Gaming Policy Secretariat, the B.C. Gaming Commission, the B.C. Racing Commission, the Gaming Audit and Investigation Office and BCLC. An announcement in the future tense, not a day on which the predecessors ended.',
   related=[BCLC, 'ministry-of-public-safety-and-solicitor-general-2001'] + GAMING_GONE,
   related_events=['llbc2008:gaming-consolidation-2001'])
ev('gaming-control-act-commenced-2002', 'ROOT-019', GPEB, 'statute_in_force', 'Specified provisions of the Gaming Control Act in force (B.C. Reg. 208/2002)',
   notes='Only the provisions enumerated in paragraph (a) of OIC 645/2002; not the whole Act, and not GPEB\'s first appearance (it is named by 20 November 2001). The order was approved and the regulation deposited on 19 July 2002.',
   related=[BCLC], related_events=['llbc2008:gaming-control-act-2002'],
   instruments=[act('Gaming Control Act', 'SBC 2002, c. 14'), reg(208, 2002), oic(645, 2002)])
ev('bingo-transfer-scheduled-2002', 'ROOT-021', BCLC, 'transfer_scheduled', 'Commercial bingo responsibility scheduled to pass to BCLC',
   notes='The minister\'s letter of 20 November 2001 schedules the transfer for 15 January 2002. A schedule, not evidence that the transfer happened that day.',
   related=[GPEB])
ev('hydro-accenture-transfer-2003', 'ROOT-022', HYDRO, 'operations_transferred', 'Accenture Business Services of British Columbia takes over BC Hydro\'s back-office services; about 1,600 employees transfer',
   notes='"In early 2003 BC Hydro signed a 10-year, $1.45 billion agreement and on April 1, 2003, Accenture Business Services of British Columbia (ABSBC) assumed responsibility" (re-read). The operational transfer, not the signing.',
   related_events=['llbc2008:hydro-accenture-2003'])
ev('hydro-accenture-repatriation-2018', 'ROOT-023', HYDRO, 'operations_transferred', 'Services outsourced to Accenture, and the employees doing them, return to BC Hydro',
   notes='As a BC Hydro-MoveUP letter of understanding (December 2018) records it. It does not show that every Accenture contract ended that day.',
   related_events=['pkg20261129:hydro-accenture-transfer-2003'])
ev('powerex-operations-1989', 'ROOT-025', POWEREX, 'operational_start', 'Powerex Corp. begins operations',
   notes='BC Hydro\'s 2024/25 report, Appendix B (re-read): incorporated 13 December 1988 (its start), operations from 1 April 1989. The separately listed British Columbia Power Exchange and Power Export corporations are other companies.',
   related=[HYDRO])

# ── E9/E10: Crown corporations ─────────────────────────────────────────────────────────────────────

ev('ogc-rename-assent-2022', 'CROWN-001', OGC, 'legislation_assented', 'Energy Statutes Amendment Act, 2022 receives royal assent: s. 5 renames the Oil and Gas Commission the British Columbia Energy Regulator and continues it',
   notes='Assent, not the rename\'s effect: s. 5 came into force on 17 February 2023 (B.C. Reg. 45/2023, held as hc:evt-012).',
   related=[BCER], related_events=['hc:evt-012'],
   instruments=[act('Energy Statutes Amendment Act, 2022', 'SBC 2022, c. 42', relation='continued_under', note='Section 5, in force 17 February 2023.')])
ev('pcc-dissolution-assent-2014', 'CROWN-003', PCC, 'legislation_assented', 'Provincial Capital Commission Dissolution Act receives royal assent',
   notes='Assent, not the dissolution: s. 2(1) took effect when the Act came into force on 25 March 2014 (B.C. Reg. 43/2014, held as hc:evt-022).',
   related_events=['hc:evt-022'],
   instruments=[act('Provincial Capital Commission Dissolution Act', 'SBC 2014, c. 1')])
ev('pcc-wharves-to-bctfa-2014', 'CROWN-005', PCC, 'assets_transferred', 'On dissolution the Commission\'s assets and liabilities pass to the government, except the designated Belleville wharves, which vest in the BC Transportation Financing Authority',
   date='2014-03-25', precision='day',
   notes='Sections 2(3)-(4) and 3(2), in force on 25 March 2014 (CROWN-004). The parcels are designated in Appendix 1 of B.C. Reg. 43/2014.',
   related=[BCTFA], related_events=['hc:evt-022'],
   instruments=[act('Provincial Capital Commission Dissolution Act', note='Sections 2(3)-(4) and 3(2).')])
ev('pct-staff-to-branch-2014', 'CROWN-007', PCT, 'workforce_change', 'Five business development positions to continue in the Ministry of Environment\'s Climate Investment Branch',
   notes='Stated in the future tense in the 2013/14 annual report; not an executed transfer, and not the corporation\'s end.')
ev('pct-offsets-to-minister-2014', 'CROWN-008', PCT, 'functions_transferred', 'The carbon-neutral government offset role passes from Pacific Carbon Trust to the minister (B.C. Reg. 124/2014)',
   notes='Regulatory responsibilities, not the corporation itself. Approved 20 June and deposited 23 June 2014; effective 1 July.',
   instruments=[reg(124, 2014), oic(391, 2014)])
ev('pct-dissolved-2014', 'CROWN-006', PCT, 'dissolution', 'Pacific Carbon Trust Inc. voluntarily dissolved',
   notes='"0819444 PACIFIC CARBON TRUST INC. at 10:58 AM Pacific Time", under 13 November 2014 in the Corporate Registry Notices of 20 November 2014 (re-read). The 2013 announcement of its elimination, its staff transition and the July 2014 regulatory change are separate events.',
   instruments=[notice('bc-corporate-registry-notices-2014-11-20', 'Corporate Registry Notices, 20 November 2014')])
ev('lwbc-responsibilities-to-ministries-2005', 'CROWN-010', LWBC, 'functions_transferred', 'Land and Water BC\'s responsibilities stated as being formally transferred to eight ministries',
   notes='The September 2005 fiscal plan\'s statement of the transfer, effective 30 September 2005; not evidence of each executed transfer, and not the company\'s end.')
ev('lwbc-dissolved-2006', 'CROWN-009', LWBC, 'dissolution', 'Land and Water British Columbia Inc. dissolved',
   notes='"0258741 LAND AND WATER BRITISH COLUMBIA INC. at 11:10 AM Pacific Time", under 31 March 2006 (re-read). The notice page is headed 30 March 2006 although its entries run into April; the row\'s own date is kept, pending the company\'s registry history.',
   instruments=[notice('bc-corporate-registry-notices-2006-03-30', 'Corporate Registry Notices, 30 March 2006')])
ev('fesbc-societies-act-2017', 'CROWN-014', FESBC, 'legal_status_change', 'Forest Enhancement Society of BC transitions to the new Societies Act',
   notes='Not its incorporation (16 February 2016) and not the day of the government reporting entity decision.')
ev('fesbc-crown-agency-2017', 'CROWN-015', FESBC, 'governance_change', 'Forest Enhancement Society of BC enters the government reporting entity and begins operating as a Crown agency',
   notes='June 2017, no day. Applying the accounting framework back to 16 February 2016 does not make it a Crown agency from incorporation.')
ev('bcfma-operations-2019', 'CROWN-018', BCFMA, 'operational_start', 'BC Family Maintenance Agency commences operations',
   notes='Incorporated 17 June 2019 (its start). The Family Maintenance Enforcement Program\'s 1988 start is the program\'s, not the company\'s.')
ev('sidit-act-assent-2005', 'CROWN-021', SIDIT, 'enabling_statute_assented', 'Southern Interior Development Initiative Trust Act receives royal assent; s. 5(1) establishes the Trust as a corporation',
   notes='Establishment took effect when the Act came into force on 27 February 2006 (B.C. Reg. 35/2006, the Trust\'s start). Section 5(3): the Trust is not an agent of the government.',
   instruments=[act('Southern Interior Development Initiative Trust Act', 'SBC 2005, c. 39', relation='established_by', note='Section 5(1), in force 27 February 2006.')])
ev('expo-act-in-force-1981', 'CROWN-027', EXPO, 'statute_in_force', 'Expo 86 Corporation Act proclaimed in force; s. 2 establishes the corporation',
   notes='The 1994 archived consolidation\'s note: "Act proclaimed in force February 12, 1981, B.C. Reg. 58/81" (re-read). Assent was 21 August 1980. The atlas keeps BC Archives\' 1979 start, which this date does not explain (conflict 4 in the README).',
   instruments=[act('Expo 86 Corporation Act', 'SBC 1980, c. 59', relation='established_by', note='Section 2; proclaimed by B.C. Reg. 58/81.')])
ev('expo-agreement-effective-1987', 'CROWN-025', EXPO, 'agreement_effective', 'The agreement scheduled to OIC 1989/1987 takes 30 June 1987 as its Effective Date',
   notes='A date the agreement defines for its transactions; the attached copy\'s execution day and signatures are blank. Not proof of a transfer or dissolution that day.',
   instruments=[oic(1989, 1987, note='Attached agreement, s. 1.6.')])
ev('expo-dissolution-reported-1987', 'CROWN-026', EXPO, 'reported_end', 'The Auditor General reports that Expo 86 Corporation was dissolved on 30 June 1987',
   notes='A later report\'s date, which conflicts with the dissolution order of 9 October 1987. Both are kept; the end is drawn at year precision (1987).',
   certainty='conflicting', competing=['pkg20261129:expo-dissolution-order-1987'])
ev('expo-dissolution-order-1987', 'CROWN-024', EXPO, 'dissolution', 'OIC 1989/1987 orders Expo 86 Corporation dissolved',
   notes='The order\'s approval day (Executive Council met on 7 October). Its attached agreement defines 30 June 1987 as its effective date, and the Auditor General later gives 30 June as the dissolution; both kept.',
   certainty='conflicting', competing=['pkg20261129:expo-dissolution-reported-1987'],
   instruments=[oic(1989, 1987, relation='ended_by')])

# ── F4/F4a: BC Parks and its ministries ────────────────────────────────────────────────────────────

ev('parks-1957-organization', 'branches-1957-recreation-organization', PARKS, 'organizational_establishment', 'OIC 736/1957 sets the Department of Recreation and Conservation\'s establishment, including Provincial Parks, effective 1 April 1957',
   notes='Approved 29 March 1957 under the Civil Service Act, s. 15. It recites that the department already exists; it is not the department\'s Act and does not itself transfer powers or assets. This is the implementing order WANTED F4 sought.',
   related=['department-of-recreation-and-conservation-1957'], related_events=['atlas:parks-branch-1957-03-28'],
   instruments=[oic(736, 1957)])
ev('parks-functions-1986', 'branches-1986-parks-functions-transfer', 'ministry-of-environment-and-parks-1986', 'functions_transferred', 'OIC 1496/1986 transfers specified parks and outdoor recreation functions from Lands, Parks and Housing to Environment and Parks',
   notes='Clauses (c)-(e) and the Schedule; published in the Gazette on 21 August 1986. OIC 1495/1986 establishes the ministry. A transfer of functions, mapped to the division only as a parent observation.',
   related=['ministry-of-lands-parks-and-housing-1978', PARKS],
   instruments=[oic(1496, 1986)])
ev('parks-functions-1988', 'branches-1988-parks-function-transfer', 'ministry-of-parks-1988', 'functions_transferred', 'OIC 1307/1988 establishes the Ministry of Parks and moves the Parks and Outdoor Recreation vote to it; Environment and Parks becomes the Ministry of Environment',
   notes='Clauses 1, 4 and 6; Gazette, 21 July 1988. The order does not rename the division. OCR misreads the approval stamp\'s last digit; the Gazette and the drafting date confirm 1988.',
   related=['ministry-of-environment-and-parks-1986', 'ministry-of-environment-1988', PARKS],
   instruments=[oic(1307, 1988)])
ev('parks-functions-april-1991', 'branches-1991-april-parks-transfer', 'ministry-of-lands-and-parks-1991', 'functions_transferred', 'OIC 497/1991 disestablishes the Ministry of Parks; its duties, functions and Acts pass to the new Ministry of Lands and Parks',
   notes='Ministry succession and functions, not a change to the parks division itself.',
   related=['ministry-of-parks-1988', PARKS],
   instruments=[oic(497, 1991)])
ev('parks-functions-november-1991', 'branches-1991-november-parks-transfer', 'ministry-of-environment-lands-and-parks-1991', 'functions_transferred', 'OIC 1374/1991 disestablishes the Ministry of Lands and Parks; its duties, functions and Acts pass to the new Ministry of Environment, Lands and Parks',
   notes='Approved 5 November (drafted 4 November); Gazette, 14 November 1991. No change to the division\'s identity is claimed.',
   related=['ministry-of-lands-and-parks-1991', PARKS],
   instruments=[oic(1374, 1991)])
ev('parks-bc-parks-name-1987', 'branches-1987-bc-parks-alias', PARKS, 'name_observed', '"BC Parks" used as the Parks and Outdoor Recreation Division\'s parenthetical name',
   notes='The earliest sighting of the name found, in the 1986/87 annual report (the next was 2015). Not a rename or an adoption: the division keeps its long name.')
ev('wildfire-plan-amendment-2015', 'branches-2015-wildfire-document-amendment', WILDFIRE, 'name_observed', 'A provincial coordination plan\'s amendment log substitutes "BC Wildfire Service" for "Wildfire Management Branch"',
   notes='The log\'s 6 June 2015 row, printed in the July 2016 revision. Not the renaming order: provincial bulletins still used Wildfire Management Branch on 28 June and BC Wildfire Service on 2 July 2015.',
   related_events=['atlas:bcws-operating-name-change-2015', 'atlas:bcws-name-first-observed-2015'])

# ── B3, B6, B7, B9, C4: health ─────────────────────────────────────────────────────────────────────

ev('cw-amalgamation-order-1997', 'H-B3-01', CHILDRENS, 'amalgamation_authorized', 'M249/1997 names Sunny Hill among three hospital corporations and provides for designating the new Children\'s and Women\'s society a hospital on amalgamation',
   notes='Conditional on the amalgamation; not its certificate. Clause 1 prints the second hospital society\'s name without "Women\'s". Evidence that Sunny Hill was part of the 1997 plan; the certified parties to S0037131 are still wanted (WANTED B3).',
   related=[WOMENS, PHSA],
   instruments=[{'id': 'mo-1997-249', 'type': 'ministerial_order', 'title': 'Ministerial Order M249/1997', 'relation': None}])

FPSC_ACT = 'Forensic Psychiatric Services Commission Act'
ev('fpsc-act-assent-1974', 'H-B6-01', FPSC, 'enabling_statute_assented', 'Forensic Psychiatric Services Commission Act receives royal assent',
   notes='The original statute is SBC 1974, c. 35, not a "Forensic Psychiatry Act". Section 13 defers the substantive Act to proclamation; s. 2(4) makes the members a corporation on appointment. Assent, appointment and commencement are kept as three events.',
   instruments=[act(FPSC_ACT, 'SBC 1974, c. 35')])
ev('fpsc-members-appointed-1974', 'H-B6-03', FPSC, 'executive_appointment', 'OIC 2307/1974 appoints the Commission\'s ten members, with Frederick Gordon Tucker as chair and Bernard Gail Robinson as vice-chair',
   notes='Before the Act\'s substantive force; what an anticipatory appointment did in law needs the contemporary Interpretation Act.',
   instruments=[oic(2307, 1974)])
ev('fpsc-act-administration-1974', 'H-B6-04', FPSC, 'statute_administration_assigned', 'OIC 3335/1974 charges the Minister of Health with the administration of the Forensic Psychiatric Services Commission Act',
   notes='An Act-administration assignment, not a dated ministry period for the Commission.',
   related=[HEALTH_1973],
   instruments=[oic(3335, 1974), act(FPSC_ACT, relation='administers')])
ev('fpsc-act-in-force-1974', 'H-B6-02', FPSC, 'statute_in_force', 'Sections 1-12 of the Forensic Psychiatric Services Commission Act in force',
   notes='OIC 3334/1974 (approved 17 October) orders the proclamation; the proclamation itself is not recovered.',
   related_events=['pkg20261129:fpsc-members-appointed-1974'],
   instruments=[oic(3334, 1974), act(FPSC_ACT)])
ev('fpsc-ministry-resources-1999', 'H-B6-05', FPSC, 'operations_transferred', 'The Commission assumes the Ministry of Health\'s forensic psychiatric budget and staff under a transfer agreement',
   notes='As the Commission\'s 2024/25 statements describe it; the agreement is not recovered. Their claim that OIC 1424/1998 established the corporation is not imported: that order reconstitutes the board of a commission that existed from 1974.')

EHS_ACT = 'Emergency Health Services Act'
ev('ehsc-act-assent-1974', 'H-B7-01', EHSC, 'enabling_statute_assented', 'Emergency Health Services Act receives royal assent',
   notes='The original title is the Emergency Health Services Act, SBC 1974, c. 30, not the "Health Emergency Act" of the held event atlas:ehsc-created-1974. It has no deferred-commencement clause; whether it took effect on assent (Interpretation Act, RSBC 1960, c. 199, s. 6) is not settled here.',
   related_events=['atlas:ehsc-created-1974'],
   instruments=[act(EHS_ACT, 'SBC 1974, c. 30')])
ev('ehsc-members-appointed-1974', 'H-B7-02', EHSC, 'executive_appointment', 'OIC 1927/1974 appoints five Commission members, with Alan Cameron as chair and Brent Parfitt as vice-chair, and Peter Ransford as executive officer',
   notes='Approved 12 June (Executive Council met 11 June).',
   instruments=[oic(1927, 1974)])
ev('ehsc-ambulance-costs-1974', 'H-B7-04', EHSC, 'financial_provision', 'The Commission assumes the cost of ambulance services (B.C. Reg. 471/74)',
   notes='Effective 1 July 1974; OIC 2305/1974 was approved on 11 July and the regulation filed on 16 July. Compare the held operational start, atlas:bcas-operations-1974.',
   related_events=['atlas:bcas-operations-1974'],
   instruments=[reg(471, 1974)])
ev('ehsc-act-administration-1974', 'H-B7-03', EHSC, 'statute_administration_assigned', 'OIC 4041/1974 charges the Minister of Health with the administration of the Emergency Health Services Act',
   notes='Approved 23 December (Executive Council met 19 December). An Act-administration assignment, not a dated ministry period for the Commission.',
   related=[HEALTH_1973],
   instruments=[oic(4041, 1974), act(EHS_ACT, relation='administers')])

ev('pls-established-2003', 'H-B9-01', PHSA, 'program_launch', 'PHSA establishes Provincial Language Services',
   notes='Year only, from PHSA\'s own history. Its predecessor was the Office for Cross-cultural Care and Diversity.')
ev('bcrcp-initiated-1988', 'H-B9-02', PSBC, 'program_launch', 'The Ministry of Health and the BC Medical Association initiate the British Columbia Reproductive Care Program',
   notes='A predecessor of Perinatal Services BC, as the program\'s 2011 history tells it.')
ev('bcrcp-joins-phsa-2001', 'H-B9-03', PSBC, 'operations_transferred', 'The British Columbia Reproductive Care Program becomes part of PHSA',
   related=[PHSA])
ev('bcphp-named-2007', 'H-B9-04', PSBC, 'name_change', 'With Provincial Specialized Perinatal Services added, the Reproductive Care Program is renamed the BC Perinatal Health Program')
ev('psbc-created-2010', 'H-B9-05', PSBC, 'replacement_of_predecessor_bodies', 'Perinatal Services BC created to replace the Reproductive Care Program and the BC Perinatal Health Program',
   notes='Year only. A new identity in 2010 (its start), so PHSA reports of 2002/03-2004/05 cannot date it; they may date its predecessors.')
ev('correctional-health-approved-2017', 'H-B9-06', PHSA, 'governance_change', 'PHSA\'s board approves taking on correctional health services',
   notes='As the October 2017 minutes recount the February approval; not the resolution itself.',
   related=[BCMHSUS, 'ministry-of-public-safety-and-solicitor-general-2017'])
ev('correctional-health-transfer-2017', 'H-B9-07', BCMHSUS, 'operations_transferred', 'BC Mental Health and Substance Use Services takes operational responsibility for correctional health services, on PHSA\'s behalf',
   notes='A transfer of existing services, previously delivered for BC Corrections through private contractors; not their start, and not a new legal body.',
   related=[PHSA, 'ministry-of-public-safety-and-solicitor-general-2017'],
   related_events=['pkg20261129:correctional-health-approved-2017'])
ev('arhcc-shares-2008', 'H-B9-08', FRASER, 'acquisition', 'Fraser Health acquires 85% (102 common shares) of Abbotsford Regional Hospital and Cancer Centre Inc. from Partnerships BC; PHSA takes the other 15% (18 shares)',
   notes='Note 2 of Fraser Health\'s 2008/09 statements; the share transfer agreement is not recovered. An ownership event, not the company\'s incorporation or the hospital\'s opening. Recorded as links too.',
   related=[PHSA, 'partnerships-bc'])

MSA = 'Medical Services Act'
ev('msc-members-appointed-1967', 'H-C4-02', MSC, 'executive_appointment', 'OIC 965/1967 appoints Geoffrey Alexander Stewart chair and Peter John Banks and Gerald Stuart Bryson members of the Medical Services Commission',
   notes='Effective 24 March 1967, the day the Act took effect apart from s. 9 (OIC 964/1967, the Commission\'s held start); approved 23 March.',
   instruments=[oic(965, 1967)])
ev('msa-section-9-1967', 'H-C4-03', MSC, 'statute_in_force', 'Section 9 of the Medical Services Act in force',
   notes='OIC 966/1967 (approved 23 March) orders the proclamation; the proclamation itself is not recovered. Kept apart from the Commission\'s constitution on 24 March.',
   instruments=[oic(966, 1967), act(MSA)])
ev('msa-minister-1972', 'H-C4-04', MSC, 'statute_administration_assigned', 'OIC 4085/1972 designates the Minister of Health Services and Hospital Insurance under the Medical Services Act, in place of the Provincial Secretary',
   notes='Shows the Provincial Secretary held the role before, without dating its start. OIC 4080/1974 cites this order as approved on 25 November; the original\'s heading gives 21 November, kept here.',
   related=[HSHI_1959],
   instruments=[oic(4085, 1972), act(MSA, relation='administers')])
ev('msa-minister-1974', 'H-C4-05', MSC, 'statute_administration_assigned', 'OIC 4080/1974 rescinds OIC 4085/1972 and charges the Minister of Health with the administration of the Medical Services Act',
   notes='Approved 23 December (Executive Council met 19 December). The 1967 designation instrument is still wanted.',
   related=[HEALTH_1973], related_events=['pkg20261129:msa-minister-1972'],
   instruments=[oic(4080, 1974), act(MSA, relation='administers')])


# ── Links ─────────────────────────────────────────────────────────────────────────────────────────

def link_evidence(rid, kind, quote=None, observed=None):
    url, title, locator = source(rid)
    row = {'kind': kind, 'title': title, 'url': url, 'locator': locator}
    if quote:
        row['quote'] = quote
    if observed:
        row['observedOn'] = observed
    row['note'] = f'Package record {rid}.'
    return row


LINKS = [
    {
        'id': 'bc-hydro-contracts-with-bctc-key-agreements',
        'type': 'contracts_with',
        'from': HYDRO,
        'to': BCTC,
        'start': '2003-11-12',
        'startMeaning': 'the common "as of" date of the five Key Agreements (Schedule A to OIC 1083/2003); designated by that order on 20 November 2003. Each agreement\'s execution day is not recovered',
        'end': '2010-07-05',
        'endMeaning': 'the designated agreements ceased under s. 33 of the Clean Energy Act, in force that day',
        'terms': 'Five Key Agreements: a master agreement; asset management and maintenance; asset lease, licence and transfer; transmission operating; and support services. They were designated under s. 3 of the Transmission Corporation Act.',
        'evidence': [link_evidence('ROOT-006', 'regulation'), link_evidence('ROOT-008', 'statute')],
    },
    {
        'id': 'fraser-health-holds-arhcc',
        'type': 'holds_voting_control',
        'from': FRASER,
        'to': {'name': 'Abbotsford Regional Hospital and Cancer Centre Inc.'},
        'start': '2008-05-06',
        'startMeaning': 'the share transfer from Partnerships BC, as Fraser Health\'s audited statements give it',
        'lastSeen': '2009-03-31',
        'terms': '102 common shares, 85% of the company, acquired from Partnerships British Columbia under a share transfer agreement (not recovered). Drawn to the statements\' year end only.',
        'evidence': [link_evidence('H-B9-08', 'financial_statement', observed='2009-03-31')],
    },
    {
        'id': 'phsa-holds-arhcc-shares',
        'type': 'holds_minority_shares',
        'from': PHSA,
        'to': {'name': 'Abbotsford Regional Hospital and Cancer Centre Inc.'},
        'start': '2008-05-06',
        'startMeaning': 'the share transfer from Partnerships BC, as Fraser Health\'s audited statements give it',
        'lastSeen': '2009-03-31',
        'terms': '18 common shares, 15% of the company, at one dollar a share. Later statements that name BC Cancer as the holder are not read back to 2008.',
        'evidence': [link_evidence('H-B9-09', 'financial_statement', observed='2009-03-31')],
    },
]


# ── Bodies ────────────────────────────────────────────────────────────────────────────────────────

def established_from(rid):
    url, _, locator = source(rid)
    return url, locator


BODIES = []


def body(id, name, short, kind, rid, meaning, description, extra=None):
    url, locator = established_from(rid)
    record = {
        'id': id, 'name': name, 'kind': kind,
        'established': R[rid]['date'], 'establishedMeaning': meaning,
        'establishedSource': url, 'establishedLocator': f'{locator} (package record {rid})',
        'ended': None, 'becameId': None, 'predecessorIds': [], 'responsible': [],
        'description': description, 'source': url,
    }
    if short:
        record['shortName'] = short
    record.update(extra or {})
    BODIES.append(record)


body(FII, 'Forestry Innovation Investment Ltd.', 'FII', 'crown-corporation', 'CROWN-011',
     'incorporated, as the Registrar\'s notice records it (published 17 April 2003)',
     'The Province\'s forest-products market development company. Its incorporation is not the start of the earlier Forestry Innovation Investment program, which is not backdated to it.')
body(FESBC, 'Forest Enhancement Society of BC', 'FESBC', 'crown-corporation', 'CROWN-013',
     'incorporated as a society; it entered the government reporting entity and began operating as a Crown agency in June 2017',
     'A society funding wildfire risk reduction, forest rehabilitation and better use of fibre. Incorporated in February 2016; a Crown agency from June 2017 (an event).')
body(BCFMA, 'BC Family Maintenance Agency Ltd.', 'BCFMA', 'crown-corporation', 'CROWN-017',
     'incorporated; operations began on 1 November 2019',
     'The Crown corporation that runs family maintenance enforcement. The Family Maintenance Enforcement Program\'s 1988 start is the program\'s, not the company\'s.')
body(BCIB, 'BC Infrastructure Benefits Inc.', 'BCIB', 'crown-corporation', 'CROWN-019',
     'incorporated, as its audited statements record it',
     'The Crown corporation that employs the workforce on public infrastructure projects under Community Benefits Agreements. Its incorporation is distinct from each agreement\'s execution and operation.')
body(SIDIT, 'Economic Trust of the Southern Interior', 'ETSI-BC', 'independent', 'CROWN-022',
     'its establishing statute came into force on deposit of the commencement regulation (approved 25 February 2006)',
     'A regional economic development trust established in 2006. Its legal name is Southern Interior Development Initiative Trust (SIDIT). It began operating as Economic Trust of the Southern Interior (ETSI-BC) on March 10, 2021. Regional advisory committees and the Province appoint its directors. Section 5(3) of its Act places it outside government as an independent corporation.',
     {'names': [
         {'name': 'Southern Interior Development Initiative Trust', 'shortName': 'SIDIT',
          'from': '2006-02-27', 'to': '2021-03-10', 'source': R['CROWN-021']['source_url'],
          'locator': 'Section 5(1) gives the corporation its legal name.'},
         {'name': 'Economic Trust of the Southern Interior', 'from': '2021-03-10',
          'source': 'https://www.etsi-bc.ca/introducing-etsibc/',
          'locator': 'The trust announced its new operating name on March 10, 2021. Its bylaws retain the statutory name.'}
     ], 'otherSources': [R['CROWN-021']['source_url'], 'https://www.etsi-bc.ca/wp-content/uploads/2023/10/ETSI-BC-Bylaw-and-Board-Policy-Manual-last-updated-June-2023-Fully-Signed.pdf#page=7']})


# ── Patches ───────────────────────────────────────────────────────────────────────────────────────

def patch_bodies(data):
    by_id = {record['id']: record for record in data['records']}

    def other(record, *urls):
        held = record.setdefault('otherSources', [])
        for url in urls:
            if url and url != record.get('source') and url not in held:
                held.append(url)

    bctc = by_id[BCTC]
    bctc['ended'] = '2010-07-05'
    bctc['endedMeaning'] = 'drawn until its shares, employees and specified property and obligations passed to BC Hydro under Part 7 of the Clean Energy Act, in force that day. The company itself was not dissolved: BC Hydro lists it among its dormant subsidiaries on 31 March 2025'
    bctc['endedSource'] = R['ROOT-007']['source_url']
    bctc['establishedMeaning'] = 'the year its statute took effect (25 July 2003) and it began operating (1 August 2003); its incorporation day is not recovered'
    bctc['establishedSource'] = R['ROOT-004']['source_url']
    bctc['establishedLocator'] = 'BC Hydro Service Plan 2004/05-2006/07, Relationship Development, Transmission Corporation: "officially began operation on August 1, 2003"'
    other(bctc, R['ROOT-001']['source_url'], R['ROOT-009']['source_url'])

    pcc = by_id[PCC]
    pcc['ended'] = '2014-03-25'
    pcc['endedMeaning'] = 'dissolved by s. 2(1) of its dissolution statute, brought into force by regulation deposited that day (OIC 128/2014). Assent was the day before'
    pcc['endedSource'] = R['CROWN-004']['source_url']
    other(pcc, R['CROWN-003']['source_url'])

    pct = by_id[PCT]
    pct['ended'] = '2014-11-13'
    pct['endedMeaning'] = 'voluntarily dissolved, as the Registrar records (company 0819444). Its elimination was announced in 2013; staff were to continue in the Climate Investment Branch from 1 April 2014, and its regulatory role passed to the minister on 1 July 2014'
    pct['endedSource'] = R['CROWN-006']['source_url']
    other(pct, R['CROWN-007']['source_url'], R['CROWN-008']['source_url'])

    lwbc = by_id[LWBC]
    lwbc['ended'] = '2006-03-31'
    lwbc['endedMeaning'] = 'dissolved, as the Registrar\'s notice records under that day (company 0258741). Its responsibilities were stated as transferred to eight ministries effective 30 September 2005'
    lwbc['endedSource'] = R['CROWN-009']['source_url']
    other(lwbc, R['CROWN-010']['source_url'])

    expo = by_id[EXPO]
    expo['ended'] = '1987'
    expo['endedMeaning'] = 'dissolved in 1987: the dissolution order was approved on 9 October 1987, while its attached agreement takes 30 June 1987 as its effective date and the Auditor General later gives 30 June. The day is drawn at year precision until the two are reconciled'
    expo['endedSource'] = R['CROWN-024']['source_url']
    other(expo, R['CROWN-026']['source_url'], R['CROWN-027']['source_url'])

    ehsc = by_id[EHSC]
    ehsc['establishedMeaning'] = 'the year its statute received royal assent (30 May 1974, with no deferred commencement) and its members were appointed (12 June 1974); it assumed the cost of ambulance services from 1 July 1974'
    ehsc['establishedSource'] = R['H-B7-01']['source_url']
    ehsc['establishedLocator'] = 'SBC 1974, c. 30, printed pp. 145-148; OIC 1927/1974; B.C. Reg. 471/74, s. 1'
    other(ehsc, R['H-B7-02']['source_url'], R['H-B7-04']['source_url'])

    replace = {
        'BC Oil and Gas Commission -> BC Energy Regulator': None,
        'Pacific Carbon Trust:': 'Pacific Carbon Trust: elimination announced 19 Nov 2013; dissolved 13 Nov 2014 (Corporate Registry Notices; research package 29 Nov 2026).',
        'Land and Water BC:': 'Land and Water BC: responsibilities stated as transferred to eight ministries effective 30 Sept 2005; the company was dissolved on 31 March 2006 (Corporate Registry Notices, whose page header says 30 March; research package 29 Nov 2026).',
        'Provincial Capital Commission:': 'Provincial Capital Commission: elimination announced November 2013; dissolved 25 March 2014, when B.C. Reg. 43/2014 brought its dissolution Act into force (research package 29 Nov 2026).',
        'Expo 86 Corporation:': 'Expo 86 Corporation: BC Archives gives 1979-1986 for dates of existence; its Act was proclaimed in force on 12 February 1981 (B.C. Reg. 58/81). It was dissolved in 1987: OIC 1989/1987 (9 October) against 30 June in its attached agreement and the Auditor General\'s 1993/94 report. The 1979 start is kept, unexplained.',
    }
    gaps = []
    for gap in data['gaps']:
        key = next((prefix for prefix in replace if gap.startswith(prefix)), None)
        if key is None:
            gaps.append(gap)
        elif replace[key]:
            gaps.append(replace[key])
    data['gaps'] = [gap.replace(', Southern Interior Development Initiative Trust (2006 only from a ZoomInfo summary)', '')
                       .replace('Crown agencies such as BC Council for International Education, BC Family Maintenance Agency, Forest Enhancement Society, Forestry Innovation Investment and BC Infrastructure Benefits (all on the 2026 gov.bc.ca Crown list)', 'BC Council for International Education (on the 2026 gov.bc.ca Crown list)')
                    for gap in gaps]


def patch_fpsc(data):
    fpsc = next(record for record in data['records'] if record['id'] == FPSC)
    fpsc['established'] = '1974'
    fpsc['establishedMeaning'] = 'the year its statute was passed (30 May), its members appointed (11 July) and its substantive sections brought into force (31 October). Which of these began the corporation is not settled; the 1998 order reconstituted its board, and it took over the ministry\'s forensic budget and staff on 1 April 1999'
    fpsc['establishedSource'] = R['H-B6-01']['source_url']
    fpsc['establishedLocator'] = 'SBC 1974, c. 35, printed pp. 165-168 (s. 2(4) makes the members a corporation on appointment; s. 13 proclamation); OIC 2307/1974; OIC 3334/1974'
    held = fpsc.setdefault('otherSources', [])
    for rid in ('H-B6-02', 'H-B6-03', 'H-B6-05'):
        if R[rid]['source_url'] not in held:
            held.append(R[rid]['source_url'])


BOARD_SIGHTINGS = {
    'north-west-regional-health-board': ['H-A1-01'],
    'east-kootenay-regional-health-board': ['H-A1-02'],
    'upper-island-central-coast-regional-health-board': ['H-A1-03', 'H-A1-06'],
    'west-kootenay-boundary-regional-health-board': ['H-A1-04'],
    'cariboo-regional-health-board': ['H-A1-05'],
}
BOARD_SCOPE = {
    'H-A1-01': 'a member appointed (M55/1996); a membership order, not a continuation',
    'H-A1-02': 'a member\'s appointment rescinded (M143/1996)',
    'H-A1-03': 'a member\'s appointment rescinded (M151/1996)',
    'H-A1-04': 'a member\'s appointment rescinded (M376/1996)',
    'H-A1-05': 'four members\' appointments rescinded (M646/1995; the handwritten day is 18, OCR reads 19)',
    'H-A1-06': 'a delegation of the "Upper Island regional health board", with its chair, introduced in the Legislature',
}


def patch_boards(data):
    by_id = {record['id']: record for record in data['records']}
    for board, rids in BOARD_SIGHTINGS.items():
        record = by_id[board]
        rows = [row for row in record.get('attestations', []) if 'research package 29 Nov 2026' not in row.get('locator', '')]
        for rid in rids:
            url, _, locator = source(rid)
            rows.append({'date': R[rid]['date'], 'scope': BOARD_SCOPE[rid], 'source': url,
                         'locator': f'{locator} (research package 29 Nov 2026, {rid})'})
        record['attestations'] = sorted(rows, key=lambda row: row['date'])


def patch_links(data):
    by_id = {link['id']: link for link in data['links']}

    def add(link, row):
        if not any(held.get('note') == row['note'] for held in link['evidence']):
            link['evidence'].append(row)

    shares = by_id['province-preferred-shares-bcfs']
    shares['start'] = '2003-04-02'
    shares['startMeaning'] = 'the day the 75,477 Class C preferred shares were issued, as the 2004 prospectus\'s audited statements give it'
    shares['lastSeen'] = '2026-03-31'
    shares.pop('observed', None)  # a period now; the 2025 and 2026 statements stay as its evidence
    shares['note'] = 'Issued 2 April 2003 (prospectus of 5 October 2004, audited Note 7(b)); the 2003 proposal planned 75,000. Drawn from the issue to the latest statements that show them; the share register and executed memorandum are not recovered.'
    add(shares, link_evidence('ROOT-011', 'financial_statement', observed='2004-10-05'))

    vote = by_id['bcfa-holds-bcfs-voting-share']
    add(vote, link_evidence('ROOT-012', 'financial_statement', quote=None, observed='2004-10-05'))

    leases = by_id['bctfa-terminal-leases-bcfs']
    leases['start'] = '2003-04-01'
    leases['startMeaning'] = 'the terminal leases are dated and effective 1 April 2003; their Master Agreement took effect on 31 March 2003, amended 1 April'
    leases['lastSeen'] = '2004-10-05'
    leases.pop('observed', None)
    leases['terms'] = 'Leases of the ferry terminals for an initial 60 years, with a conditional 20-year renewal. A contractual term is not a sighting: drawn to the 2004 prospectus that describes them.'
    leases['note'] = 'BC Ferries\' 2025/26 statements show right-of-use terminal lease assets without naming the lessor, so they are not counted as a sighting.'
    add(leases, link_evidence('ROOT-014', 'financial_statement', observed='2004-10-05'))

    operates = by_id['bctc-operates-bc-hydro-transmission']
    operates['start'] = '2003-08-01'
    operates['end'] = '2010-07-05'
    add(operates, link_evidence('ROOT-004', 'service_plan', quote='The British Columbia Transmission Corporation (BCTC) officially began operation on August 1, 2003', observed='2004'))
    add(operates, link_evidence('ROOT-007', 'statute'))

    powerex = by_id['powerex-transmission-customer-of-bctc']
    if '2009-09' not in powerex['observed']:
        powerex['observed'].append('2009-09')
    add(powerex, link_evidence('ROOT-010', 'service_plan', observed='2009-09'))


def claim(rid, meaning, evidence_kind):
    url, _, locator = source(rid)
    return {'date': R[rid]['date'], 'precision': R[rid]['date_precision'], 'meaning': meaning, 'evidence': evidence_kind,
            'source': url, 'source_id': f'pkg20261129-{rid}', 'locator': locator, 'checked': CHECKED}


def observation(rid, name=None, parent=None, relation='part_of', date=None, note=None):
    url, _, locator = source(rid)
    row = {'observed_on': date or R[rid]['date'], 'coverage': 'observation_only', 'evidence': 'primary',
           'source': url, 'source_id': f'pkg20261129-{rid}', 'locator': locator + (f'; {note}' if note else ''), 'checked': CHECKED}
    if name:
        row = {'name': name, **row}
    if parent:
        row = {'ministry_as_printed': parent, 'relation': relation, **row}
    return row


def without_package(rows):
    return [row for row in rows if not str(row.get('source_id', '')).startswith('pkg20261129-')]


def patch_sub_agencies(data):
    by_id = {record['id']: record for record in data['records'] + data['gone']}

    powerex = by_id['powerex']
    powerex['established'] = claim('ROOT-024', 'Incorporated under the Company Act; operations began on 1 April 1989', 'official_report')

    cfi = by_id['catamaran-ferries-international']
    cfi['established'] = claim('ROOT-027', 'Incorporated as a wholly owned subsidiary of the British Columbia Ferry Corp., as the government\'s backgrounder gives it (month only)', 'news_release')
    cfi['ended'] = {**claim('ROOT-029', 'Voluntarily dissolved, as the Registrar\'s notice records under 1 April 2006 (company 0516275); its wind-up was announced on 13 March 2000', 'registry_notice'),
                    'boundary': 'exclusive'}
    cfi.pop('end_status', None)
    cfi['last_observed'] = cfi['first_observed']

    gpeb = by_id['gaming-policy-and-enforcement-branch']
    gpeb['first_observed'] = claim('ROOT-020', 'Named in the minister\'s letter to BCLC of 20 November 2001; a sighting, not its start', 'letter')

    psbc = by_id['perinatal-services-bc']
    psbc['established'] = claim('H-B9-05', 'Created to replace the British Columbia Reproductive Care Program (1988) and the BC Perinatal Health Program (2007), as the program\'s 2011 history gives it', 'official_retrospective')

    parks = by_id['bc-parks']
    parks['names'] = without_package(parks['names']) + [
        observation('branches-1948-parks-division-creation', name='Division of Parks and Recreation', date='1948',
                    note='"During the year the Parks Section ... became a separate Division of Parks and Recreation": the Forest Service\'s 1948 report, against the archives\' 1949 for the Parks and Recreation Division name'),
        observation('branches-1948-parks-parent-observation', name='Parks Division'),
        observation('branches-1956-parks-parent-observation', name='Parks and Recreation Division'),
        observation('branches-1976-parks-parent-observation', name='Provincial Parks Branch'),
        observation('branches-1977-parks-parent-observation', name='Provincial Parks Branch'),
        observation('branches-1978-parks-nested-parent', name='Parks Branch'),
        observation('branches-1987-bc-parks-alias', name='Parks and Outdoor Recreation Division', note='printed with "BC Parks" as its parenthetical name'),
    ]
    parks['parents'] = without_package(parks['parents']) + [
        observation('branches-1948-parks-parent-observation', parent='Department of Lands and Forests', note='through the Forest Service'),
        observation('branches-1956-parks-parent-observation', parent='Department of Lands and Forests', note='through the Forest Service'),
        observation('branches-1976-parks-parent-observation', parent='Department of Recreation and Conservation', note='title page; the outer cover prints Ministry of Recreation and Travel Industry'),
        observation('branches-1977-parks-parent-observation', parent='Ministry of Recreation and Conservation'),
        observation('branches-1978-parks-nested-parent', parent='Ministry of Recreation and Conservation', note='through its internal Department of Recreation'),
        observation('branches-1987-parks-chart-parent', parent='Ministry of Environment and Parks'),
    ]
    marker = ' Research package 29 Nov 2026:'
    if marker not in parks['note']:
        parks['note'] += marker + ' the Forest Service\'s own 1948 report has the separate division formed during 1948 (the archives say 1949 for the name); the 1957 establishment order is OIC 736/1957, effective 1 April 1957; "BC Parks" is printed as the division\'s parenthetical name in the 1986/87 report; ministry function transfers of 1986, 1988 and 1991 are events.'

    cos = by_id['conservation-officer-service']
    cos['parents'] = without_package(cos.get('parents', [])) + [
        observation('branches-1987-chart-cos', parent='Ministry of Environment and Parks', note='under the Assistant Deputy Minister for Environment'),
    ]


def write(path, value, newline=True):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + ('\n' if newline else ''), encoding='utf-8')


def load(relative):
    return json.loads((RESEARCH / relative).read_text(encoding='utf-8'))


CORROBORATES = [
    {'record': 'CROWN-002', 'held': 'hc:evt-012', 'note': 'BCER rename in force 17 February 2023 (B.C. Reg. 45/2023), re-read.'},
    {'record': 'CROWN-004', 'held': 'hc:evt-022', 'note': 'PCC Dissolution Act in force 25 March 2014 (B.C. Reg. 43/2014), re-read.'},
    {'record': 'CROWN-011', 'held': 'bcfs:286:forestry-innovation-investment', 'note': 'FII incorporated 31 March 2003 (Gazette notice).'},
    {'record': 'CROWN-012', 'held': 'history/responsible-0.json#forestry-innovation-investment', 'note': 'The Minister of Forests as sole shareholder, 2003/04.'},
    {'record': 'CROWN-016', 'held': 'history/responsible-1.json#forest-enhancement-society', 'note': 'FESBC accountable to the forests minister, 2017/18.'},
    {'record': 'CROWN-020', 'held': 'history/responsible-3.json#bc-infrastructure-benefits', 'note': 'BCIB accountable to the Minister of Finance, 2022/23.'},
    {'record': 'ROOT-028', 'held': 'llbc2008 (13 March 2000 release)', 'note': 'Catamaran Ferries\' wind-up announced 13 March 2000.'},
    {'record': 'branches-1948-parks-division-creation', 'held': 'bcfs:150:sub-bc-parks', 'note': 'A separate Parks and Recreation division during 1948; against atlas:parks-recreation-division-1949.'},
    {'record': 'branches-1988-ministry-parks-created', 'held': 'ministers-1975-1991.json#ministry-of-parks-1988', 'note': 'Ministry of Parks from 6 July 1988 (the minister\'s start).'},
    {'record': 'H-C4-01', 'held': 'history/sub-agencies-researched.json#medical-services-commission', 'note': 'The Commission constituted 24 March 1967 (OIC 964/1967).'},
]

CONFLICTS = [
    {'id': 'tca-in-force-day', 'records': ['ROOT-003'], 'note': 'The regulation bulletin dates the Transmission Corporation Act\'s force to 25 July 2003; BC Hydro\'s 2004/05 service plan says 24 July (the order\'s approval). The bulletin is kept.'},
    {'id': 'expo-dissolution-day', 'records': ['CROWN-024', 'CROWN-025', 'CROWN-026'], 'note': 'OIC 1989/1987 (approved 9 October 1987) against 30 June 1987 (its agreement\'s effective date; the Auditor General). Both kept; drawn at year precision.'},
    {'id': 'parks-division-year', 'records': ['branches-1948-parks-division-creation'], 'note': 'The Forest Service\'s 1948 report has the separate Division of Parks and Recreation formed during 1948; the held name period starts it in 1949 from BC Archives. Both kept as name rows; the held period is not moved.'},
    {'id': 'expo-start', 'records': ['CROWN-027'], 'note': 'BC Archives\' 1979 start against the Act\'s proclamation (12 February 1981), whose s. 2 establishes the corporation. The 1979 start may describe a predecessor (Transpo 86); kept until traced.'},
    {'id': 'ehsc-act-title', 'records': ['H-B7-01'], 'note': 'The held event atlas:ehsc-created-1974 names the "Health Emergency Act"; the statute is the Emergency Health Services Act, SBC 1974, c. 30. The held event is left as compiled; the new events use the right title.'},
    {'id': 'fpsc-founding', 'records': ['H-B6-01', 'H-B6-05'], 'note': 'The Commission\'s own statements say OIC 1424/1998 established it; the 1974 Act and orders show it existed from 1974. Its start is moved to 1974; the 1998 order is a board reconstitution.'},
]

LEADS = [
    {'records': ['ROOT-026'], 'lead': 'British Columbia Hydro International Limited: a dormant BC Hydro subsidiary on 31 March 2025 (and named a subsidiary in 1995). Not drawn: its formation and operating end are not traced.'},
    {'records': ['CROWN-023'], 'lead': 'SIDIT is not an agent of the government (s. 5(3)). Check whether the Northern Development Initiative Trust and Island Coastal Economic Trust statutes say the same; the atlas draws both as agencies.'},
    {'records': ['CROWN-028'], 'lead': 'PRHC\'s 1973 acquisition day: no instrument found in this pass; the year stays.'},
    {'records': ['H-A2-01'], 'lead': 'M432/1996 makes the 1997 council rescissions conditional on amalgamation; its 16 December 1996 effective clause is for the attached regulation only. The 43 amalgamation days remain open.'},
    {'records': ['H-A4-01'], 'lead': 'M96/1997\'s handwritten day in March 1997 is ambiguous (4 or 11); a deposited copy or Gazette entry is wanted.'},
    {'records': ['H-C4-06'], 'lead': 'The 1991 consolidation traces the Commission to 1967 c. 24 s. 3, against the held 1 July 1968 retrospective claim (atlas:institutional-history-msc-1968).'},
    {'records': ['branches-1987-chart-wildlife', 'branches-1987-chart-recreational-fisheries', 'branches-1987-chart-waste-management', 'branches-1987-chart-water-management'],
     'lead': 'The April 1987 chart places the Wildlife, Recreational Fisheries, Waste Management and Water Management branches under the ADM for Environment, Ministry of Environment and Parks. None is matched to an atlas identity yet (the Fish and Wildlife Branch is not the 1987 Wildlife Branch without evidence).'},
    {'records': ['ROOT-021'], 'lead': 'Commercial bingo\'s transfer to BCLC was scheduled for 15 January 2002; evidence that it took effect is wanted.'},
    {'records': ['branches-1948-oldham-appointment'], 'lead': 'OIC 687/1948 dates E.G. Oldham\'s appointment for parks administration to 1 May 1948; it is not the division\'s creation, and may be where the held "May 1948" Parks Division date comes from.'},
]


def main():
    write(RESEARCH / 'atlas/events-research-package-2026-11-29.json', {
        'metadata': {
            'title': 'Research package of 29 November 2026 — events for the atlas',
            'source': {'package': 'research/reviews/research-package-2026-11-29/package/', 'records': len(R), 'kind': 'research_handoff'},
            'method': 'Each event comes from one package record, cites that record\'s own public source and locator, and keeps its limits as notes. Records whose sources were opened again on 29 November 2026 carry re_read_on. Held events the package confirms are listed under corroborates, not repeated. Planned, scheduled and announced steps are titled as such.',
            'events_kept': len(events),
            'integration': 'research/reviews/research-package-2026-11-29/README.md',
            'corroborates': CORROBORATES,
        },
        'conflicts': CONFLICTS,
        'leads': LEADS,
        'events': events,
    })
    write(RESEARCH / 'history/links-research-package-2026-11-29.json', {
        'schema_version': 'body-links/1',
        'about': 'Relationships the 29 November 2026 research package dates: BC Hydro and BCTC\'s designated Key Agreements (2003-2010), and the shareholders of the Abbotsford hospital project company from 2008. Changes to links already held are made in links-2026-11-28.json. See that file for the rules.',
        'checked': CHECKED,
        'sources_reviewed': sorted({R[rid]['source_title'] for rid in ('ROOT-006', 'ROOT-008', 'H-B9-08')}),
        'links': LINKS,
    })
    write(RESEARCH / 'history/bodies-research-package-2026-11-29.json', {
        'note': 'Day-level starts the 29 November 2026 research package gives for four Crown bodies already drawn from the current list (their held start was a year or none), and the Southern Interior Development Initiative Trust, drawn outside government because its statute says it is not an agent of the government. Events are in atlas/events-research-package-2026-11-29.json.',
        'records': BODIES,
    })

    bodies = load('history/bodies.json')
    patch_bodies(bodies)
    write(RESEARCH / 'history/bodies.json', bodies)

    accounts = load('history/bodies-public-accounts-2026-11-27.json')
    patch_fpsc(accounts)
    write(RESEARCH / 'history/bodies-public-accounts-2026-11-27.json', accounts, newline=False)

    round4 = load('history/bodies-round4.json')
    patch_boards(round4)
    write(RESEARCH / 'history/bodies-round4.json', round4)

    links = load('history/links-2026-11-28.json')
    patch_links(links)
    write(RESEARCH / 'history/links-2026-11-28.json', links)

    subs = load('history/sub-agencies-researched.json')
    patch_sub_agencies(subs)
    write(RESEARCH / 'history/sub-agencies-researched.json', subs)

    used = {event['evidence']['package_record'].split('#')[1] for event in events}
    print(f'{len(events)} events from {len(used)} records, {len(LINKS)} new links, {len(BODIES)} bodies, '
          f'{len(CONFLICTS)} conflicts, {len(LEADS)} leads, {len(CORROBORATES)} corroborations')


if __name__ == '__main__':
    main()
