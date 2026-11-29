#!/usr/bin/env python3
"""Integrate the Legislative Library's *Timelines of Major B.C. Crown Corporations* (2008).

Emily Yearwood-Lee, Background Paper 2007:01, April 2007, updated May 2008. A secondary
compilation: each entry is kept at the precision the paper's own text gives, with the paper's
printed page and the source the paper credits for it in the locator. Where the paper disagrees
with a date the atlas holds, both are kept and `conflicts` says so; nothing here moves a held date.

A few claims were checked in primary sources during integration and say so in their own evidence
(OIC 3490/1976 and the 1975 Liquor Control and Licensing Act; BCUC's decision of 12 November 2003).

Writes, from this one script (run from the repository root, then `npm run build:government`):
  research/atlas/events-llbc-crown-timelines-2008.json
  research/history/links-llbc-crown-timelines-2026-11-29.json
  research/history/bodies-llbc-crown-timelines-2026-11-29.json
and patches, idempotently:
  research/history/holders.json                 (the Liquor Control Board's sole commissioners)
  research/history/sub-agencies-researched.json (Crown Corporations Secretariat, LCLB, Powerex, and
                                                 six gone bodies)
  research/history/bodies.json                  (removes the Western Canada Lottery Foundation from
                                                 the 'not included' gap note, now that it is drawn)
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
RESEARCH = ROOT / 'research'
CHECKED = '2026-11-29'

PAPER_URL = 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/323848'
PAPER_TITLE = ('Legislative Library of British Columbia, Timelines of Major B.C. Crown Corporations '
               '(Background Paper 2007:01, Emily Yearwood-Lee, April 2007, updated May 2008)')
PAPER_SHORT = 'LLBC Background Paper 2007:01 (2008)'

# Printed page = PDF page - 1 (the Library's download cover is PDF p. 1).
SECTION = {
    'rail': (3, 4, '17-18'),
    'hydro': (5, 6, '18-21'),
    'ferries': (7, 8, '21-22'),
    'icbc': (9, 10, '22-24'),
    'liquor': (11, 12, '24-26'),
    'lottery': (13, 14, '26-28'),
    'governance': (15, 16, '28-29'),
}

PRECISION = {4: 'year', 7: 'month', 10: 'day'}

events = []


def ev(key, section, page, subject, etype, title, date, quote, credited, notes=None, related=None,
       related_events=None, certainty=None, competing=None, end=None):
    """One event the paper reports. `page` is the printed page of the entry."""
    sources_pages = SECTION[section][2]
    locator = f'{PAPER_SHORT}, p. {page} (PDF p. {page + 1}), entry {date[:4]}: “{quote}”'
    if credited:
        locator += f' The paper credits (sources, pp. {sources_pages}): {credited}'
    record = {
        'id': f'llbc2008:{key}',
        'subject_id': subject,
        'event_type': etype,
        'title': title,
        'date': {'start': date, 'end': end, 'precision': PRECISION[len(date)], 'range_end_inclusive': False},
        'temporal_status': 'source_reported_past',
        'evidence': {
            'source_url': PAPER_URL,
            'source_title': PAPER_TITLE,
            'locator': locator,
            'kind': 'secondary_compilation',
        },
        'reviewed_on': CHECKED,
    }
    if notes:
        record['notes'] = notes
    if related:
        record['related_subject_ids'] = related
    if related_events:
        record['related_event_ids'] = related_events
    if certainty:
        record['certainty'] = certainty
    if competing:
        record['competing_event_ids'] = competing
    events.append(record)


def primary(key, subject, etype, title, date, url, source_title, locator, notes=None, related=None):
    """An event read in a primary source during this integration."""
    record = {
        'id': f'llbc2008:{key}',
        'subject_id': subject,
        'event_type': etype,
        'title': title,
        'date': {'start': date, 'end': None, 'precision': PRECISION[len(date)], 'range_end_inclusive': False},
        'temporal_status': 'source_reported_past',
        'evidence': {'source_url': url, 'source_title': source_title, 'locator': locator,
                     'basis': 'direct_statement_in_official_source'},
        'reviewed_on': CHECKED,
    }
    if notes:
        record['notes'] = notes
    if related:
        record['related_subject_ids'] = related
    events.append(record)


COMMITTEE_77 = 'crown-corporations-committee-1977'
COMMITTEE_01 = 'crown-corporations-committee-2001'
WCLF = 'western-canada-lottery-foundation'
PGE = 'pacific-great-eastern-railway'
BCR = 'bc-railway-company'
TOLL = 'bc-toll-highways-and-bridges-authority'
BCFA = 'bc-ferry-authority'
BCFC = 'bc-ferry-corporation'
BCFS = 'bc-ferry-services-inc'
LCB = 'liquor-control-board'
LDB = 'liquor-distribution-branch'
LCLB = 'sub-liquor-and-cannabis-regulation-branch'
CAS = 'sub-crown-agencies-secretariat'
GPEB = 'sub-gaming-policy-and-enforcement-branch'
AG = 'auditor-general'

# ── BC Rail (pp. 3-4) ────────────────────────────────────────────────────────────────────────────

ev('pge-select-committee-1917', 'rail', 3, PGE, 'legislative_inquiry',
   'A select committee of the Legislature investigates the PGE; a witness is jailed for refusing to answer',
   '1917', 'PGE is investigated by a legislative committee, which leads to the incarceration of a witness for refusing to answer questions.',
   'Journals of the Legislative Assembly, Session 1917, Vol. XLVI, pp. 89-91, 112-116, 184; Report of the Royal Commission on the British Columbia Railway (1978), Vol. 2, p. 16.')
ev('pge-settlement-agreement-1918', 'rail', 3, PGE, 'agreement_signed',
   'After the railway defaults on its bond obligations, a settlement agreement for the Province to take over the PGE is reported signed',
   '1918-02', 'The provincial government acquires PGE when the railway defaults on bond obligations.',
   '“Suit called off; P.G.E. pays $1,100,000,” Vancouver Daily Province, 22 Feb. 1918; “P.G.E. agreement has been signed,” Vancouver Daily Province, 25 Feb. 1918; Select Standing Committee on Crown Corporations, Report on the Inquiry into British Columbia Railway (1982), p. 1.1.',
   notes='Dated by the credited report of 25 February 1918 that the agreement had been signed; the paper gives the year of the acquisition. The Pacific Great Eastern Settlement Act that authorized it is held separately (23 April 1918).',
   related_events=['atlas:pge-province-acquires-1918'])
ev('pge-quesnel-1921', 'rail', 3, PGE, 'operational_milestone',
   'The line reaches Quesnel; construction then stops until the 1950s',
   '1921', 'A line expansion to Quesnel is completed, then construction stops until the 1950s.',
   '“P.G.E. tracks enter Quesnel,” Times, 22 July 1921; Royal Commission on the British Columbia Railway (1978), Vol. 2, p. 14.')
ev('pge-galliher-commission-1924', 'rail', 3, PGE, 'royal_commission',
   'The Galliher Royal Commission investigates charges of mismanagement and misappropriation of railway funds',
   '1924', 'The Galliher Commission investigates charges of mismanagement and misappropriation of railway funds.',
   'Royal Commission on the Pacific Great Eastern Railway, Report re the Pacific Great Eastern Railway (King’s Printer, 1924); Royal Commission on the British Columbia Railway (1978), Vol. 2, p. 21.')
ev('pge-first-train-prince-george-1956', 'rail', 3, PGE, 'operational_milestone',
   'The first train runs from North Vancouver to Prince George',
   '1956', 'The first train finally travels from North Vancouver to Prince George.',
   'Alex Young, “Inland city pops cork for PGE,” Vancouver Sun, 30 Aug. 1956, p. 55; “First PGE train halted by slide in Howe Sound,” Vancouver Sun, 27 Aug. 1956, p. 1; Department of Railways, Report of the Railway Department, Sessional Papers 1957, p. HH 13.',
   notes='The credited reports are of late August 1956; the paper gives the year.')
ev('pge-peace-river-1958', 'rail', 3, PGE, 'operational_milestone',
   'The line from Prince George to Fort St. John and Dawson Creek is completed, linking the Peace River country to Vancouver',
   '1958', 'The expansion of the line connecting Prince George to Fort St. John and Dawson Creek is completed.',
   'Alex Young, “Dawson Creek goes wild greeting PGE,” Vancouver Sun, 3 Oct. 1958, p. 17; Royal Commission on the British Columbia Railway (1978), Vol. 2, p. 25.')
ev('bcr-royal-commission-1978', 'rail', 3, BCR, 'royal_commission',
   'The Royal Commission on the B.C. Railway recommends transfer to CN or, failing that, a genuinely autonomous Crown corporation',
   '1978', 'The Royal Commission on the B.C. Railway recommends the railway’s transfer to CN or, “in the more likely event that management of the railway remains with the province… that it be made a genuinely autonomous Crown corporation.”',
   'Report of the Royal Commission on the British Columbia Railway (1978), Vol. 1, p. 85.')
ev('bcr-finance-act-1979', 'rail', 3, BCR, 'legislation_enacted',
   'British Columbia Railway Finance Act provides for continuing government financial assistance to the railway',
   '1979', 'The British Columbia Railway Finance Act “enshrines the principle of ongoing government financial assistance for the railway.”',
   'British Columbia Railway Finance Act, S.B.C. 1979, c. 39; Report on the Inquiry into British Columbia Railway (1982), p. 2.5.')
ev('bcr-committee-inquiry-1982', 'rail', 3, BCR, 'legislative_inquiry',
   'The Select Standing Committee on Crown Corporations reports on its inquiry into the railway, calling for its financial reorganization',
   '1982', 'The Select Standing Committee on Crown Corporations issues a report calling for the railway’s financial reorganization.',
   'Select Standing Committee on Crown Corporations, Report on the Inquiry into British Columbia Railway (1982), p. 7.8.',
   related=[COMMITTEE_77])
ev('bcr-tumbler-ridge-first-full-year-1984', 'rail', 3, BCR, 'operational_milestone',
   'First full year of coal shipments over the electrified line from Tumbler Ridge',
   '1984', 'This is the first full year that BC Rail ships coal over its new electrified line from Tumbler Ridge.',
   'BC Rail, BC Railway Group of Companies Annual Report for 1984, p. 3.',
   related_events=['atlas:bcrail-tumbler-ridge-1983'])
ev('bcr-back-to-work-1993', 'rail', 3, BCR, 'labour_dispute',
   'The labour minister orders BC Rail workers back to work after a five-week shutdown',
   '1993-08', 'In August, the B.C. labour minister orders BC Rail workers back to work after five-week shutdown.',
   '“Sihota orders end to rail strike,” Vancouver Sun, 23 Aug. 1993, p. A1.',
   related=['ministry-of-skills-training-and-labour-1993'])
ev('bcr-investment-properties-2000', 'rail', 3, BCR, 'asset_sale_announced',
   'BC Rail’s president announces the sale of 18 investment properties',
   '2000', 'BC Rail’s president announces the sale of 18 investment properties.',
   'Wyng Chow, “BC Rail ready to peddle 18 investment properties,” Vancouver Sun, 17 June 2000, p. C1.')
ev('bcr-marine-division-sale-2002', 'rail', 3, BCR, 'asset_sale_announced',
   'The BCR Group announces it will sell its marine division',
   '2002-03-28', 'The rail line also says it will sell its marine division.',
   'BCR Group of Companies, “BCR Group of Companies to Sell Marine Division” (press release dated 28 March 2002); Alan Daniels, “BC Rail set to unload marine divisions,” Vancouver Sun, 29 March 2002, p. F1.',
   notes='Dated by the group’s own release, which is the announcement; the paper gives the year.')
ev('bcr-last-coal-train-2003', 'rail', 4, BCR, 'operational_milestone',
   'The last BC Rail coal train leaves after the Bullmoose mine near Tumbler Ridge closes',
   '2003', 'The last BC Rail coal train leaves after the closure of the Bullmoose mine near Tumbler Ridge.',
   'British Columbia Railway Company, 2003 Annual Report, p. 8; “Electric engines go south,” BCRail Inside Track 2:1 (Feb./March 2004), p. 1; Don Whitely, “BC Rail era ends with last coal train,” Vancouver Sun, 20 April 2003, p. D05.')
ev('bcr-expressions-of-interest-2003', 'rail', 4, BCR, 'policy_announced',
   'The government seeks expressions of interest from private operators to run the railway',
   '2003-05', 'In May, the government issues a “request for expressions of interest” from private operators who’d like to take operation of the railway.',
   'Ministry of Transportation, “Private-sector investor sought to revitalize BC Rail” (press release dated 15 May 2003); Barbara McLintock, “Province selling off B.C. Rail to top bidder,” Province, 16 May 2003, p. A6.',
   notes='The atlas holds the Premier’s announcement of the sale on 13 May 2003 (atlas:bcrail-sale-announced-2003). The ministry’s release the paper credits is dated 15 May. They may be one announcement and its release, or two steps; both are kept.',
   related_events=['atlas:bcrail-sale-announced-2003'])
ev('bcr-cn-lease-mandate-2004', 'rail', 4, BCR, 'mandate_change',
   'CN takes over BC Rail under a long-term lease; the Crown corporation’s prime mandate becomes managing the lease of the corridor and track',
   '2004', 'CN takes over BC Rail under a long-term lease agreement with the provincial government, with the government maintaining ownership of the rail bed and rail line.',
   'Petti Fong and Chad Skelton, “B.C. Rail sale clears regulator,” Times-Colonist, 3 July 2004, p. B1; BC Rail, British Columbia Railway Company Annual Service Plan, 2007-2009, p. i.',
   notes='The transaction’s closing is held at 14 July 2004 from the Public Accounts (atlas:bcrail-cn-lease-2004); this entry adds the change of mandate the 2007 service plan describes.',
   related_events=['atlas:bcrail-cn-lease-2004'])

# ── BC Hydro (pp. 5-6) ───────────────────────────────────────────────────────────────────────────

BCE = 'bc-electric-company-crown'
ev('victoria-gas-lights-1862', 'hydro', 5, BCE, 'related_body_origin',
   'The Victoria Gas Company, founded two years earlier, turns on gas lights in Victoria: the earliest of BC Hydro’s predecessors',
   '1862', 'Two years after its founding, the Victoria Gas Company turns on gas lights in the city.',
   '“Gas at last,” British Colonist, 1 Oct. 1862, p. 3; James K. Nesbitt, Early Days of the Victoria Gas Company: Our 100th Year 1860-1960, p. 9; BC Hydro, A Brief History of B.C. Hydro (1995).',
   notes='A private company, later part of the B.C. Electric group; recorded as lineage, not drawn as a body.',
   related=['bc-hydro'])
ev('bcer-first-hydro-plant-1898', 'hydro', 5, BCE, 'operational_milestone',
   'The British Columbia Electric Railway Company’s first hydroelectric plant is built near Victoria',
   '1898', 'A year later, the company’s first hydroelectric plant is built near Victoria.',
   'Henry Ewert, The Story of the B.C. Electric Railway Company (1986), p. 34; “BC Electric Company,” Encyclopedia of British Columbia Online; BC Transit, People Moving People (1987), p. 18.',
   notes='The paper dates the company’s founding to 1897 and the plant to the year after.')
ev('hydro-columbia-treaty-ratified-1964', 'hydro', 5, 'bc-hydro', 'agreement_ratified',
   'The Columbia River Treaty on the river’s hydroelectric development is ratified by Canada and the United States',
   '1964', 'The Columbia River Treaty on the river’s hydroelectric development is ratified by Canada and U.S.',
   '“Columbia River Treaty,” Encyclopedia of British Columbia Online.')
ev('hydro-duncan-dam-1967', 'hydro', 5, 'bc-hydro', 'infrastructure_completed',
   'Duncan Dam, the first of the Columbia River Treaty dams, is completed',
   '1967', 'The first (Duncan) dam on the Columbia River is completed.',
   'British Columbia Hydro and Power Authority, Sixth Annual Report 1968, p. 4; BC Hydro, A Brief History of B.C. Hydro (1995).')
ev('hydro-bennett-dam-power-1968', 'hydro', 5, 'bc-hydro', 'infrastructure_completed',
   'Power is switched on at the W.A.C. Bennett Dam, the first phase of the Peace River project',
   '1968', 'Power is switched on at the W.A.C. Bennett Dam, completed as the first phase of the Peace River project.',
   'Ron Rose, “Beaming Bennett hits switch to release power on Peace,” Vancouver Sun, 30 Sept. 1968, p. 3; Seventh Annual Report 1969, p. 16.',
   notes='The credited report is of 30 September 1968; the paper gives the year.')
ev('hydro-transit-interim-report-1978', 'hydro', 5, 'bc-hydro', 'legislative_inquiry',
   'The Committee on Crown Corporations’ interim report recommends ending Hydro’s urban transit business; the Urban Transit Authority is established',
   '1978', 'Ending Hydro’s urban transit business – a role inherited from B.C. Electric – is recommended in an interim report of the Legislative Assembly’s Committee on Crown Corporations.',
   'Committee on Crown Corporations, Inquiry into BC Hydro and Power Authority: BC Hydro Transit Interim Report (1978), p. 13; “Transit expected to be split from BC Hydro,” Province, 31 May 1978.',
   related=[COMMITTEE_77, 'urban-transit-authority'])
ev('hydro-transit-ends-1980-04-01', 'hydro', 5, 'bc-hydro', 'functions_transferred',
   'BC Hydro stops running the Greater Vancouver and Greater Victoria transit systems',
   '1980-04-01', 'the corporation maintains transit systems in Greater Vancouver and Greater Victoria until April 1, 1980.',
   'BC Hydro, Annual Report 1980, p. 1.',
   notes='Gives the day for the 1980 transfer the atlas holds at year precision (atlas:uta-takes-operations-1980). An end is exclusive: Hydro ran the systems until that day.',
   related=['urban-transit-authority'], related_events=['atlas:uta-takes-operations-1980'])
ev('hydro-columbia-projects-report-1979', 'hydro', 5, 'bc-hydro', 'legislative_inquiry',
   'The Committee on Crown Corporations reports on Hydro’s construction management of the Columbia River Treaty projects',
   '1979', 'The Committee on Crown Corporations publishes a report on BC Hydro’s Columbia River Projects.',
   'Committee on Crown Corporations, Inquiry into British Columbia Hydro and Power Authority’s Construction Management Practices of Columbia River Treaty Projects (1979).',
   related=[COMMITTEE_77])
ev('hydro-begins-selling-businesses-1979', 'hydro', 5, 'bc-hydro', 'asset_sale',
   'Hydro begins selling businesses acquired with B.C. Electric; subsidiaries take over parts of its business in the following decade',
   '1979', 'Hydro begins selling additional businesses that were acquired with purchase of B.C. Electric.',
   'BC Hydro, A Brief History of B.C. Hydro (1995); Annual Report 1978/79, p. 10.')
ev('bcuc-site-c-hearings-1981', 'hydro', 5, 'bc-utilities-commission', 'regulatory_hearing',
   'The BC Utilities Commission begins nearly a year of public hearings on Hydro’s proposed Site C project',
   '1981', 'The BC Utilities Commission (BCUC) begins holding public hearings on Hydro’s proposed Site C project for the Peace River.',
   'Hugh Wilson, Gaslights to Gigawatts (1998), pp. 189-90; BCUC, Site C Report (1983), p. 1.',
   related=['bc-hydro'])
ev('bcuc-site-c-ruling-1983', 'hydro', 5, 'bc-utilities-commission', 'regulatory_decision',
   'The BCUC rules that Hydro has not shown Site C to be the only possible source for the project',
   '1983', 'The BCUC issues its ruling, stating Hydro has not demonstrated that Site C is the only possible source for the project.',
   'BCUC, Site C Report, Vol. 1 (1983), p. 125.',
   related=['bc-hydro'])
ev('hydro-workforce-1985', 'hydro', 6, 'bc-hydro', 'workforce_change',
   'Hydro reports its workforce cut by more than 3,000 since July 1982',
   '1985', 'Hydro’s annual report states the workforce has been reduced by more than 3000 employees since July 1982.',
   'BC Hydro, Annual Report 1984/85, p. 7.')
ev('hydro-rail-and-gas-sold-1988', 'hydro', 6, 'bc-hydro', 'asset_sale',
   'Hydro’s rail freight division and its mainland gas division are sold',
   '1988', 'Hydro’s rail freight division and mainland gas division are sold.',
   'Alan Daniels, “Railway sale ‘good return,’ Davis says,” Vancouver Sun, 28 July 1988, p. F6; BC Hydro, Annual Report 1988, p. 3.',
   notes='The gas division’s sale is held separately (atlas:power-steamship-hydro-gas-division-1988); the rail freight division is new here.',
   related_events=['atlas:power-steamship-hydro-gas-division-1988'])
ev('hydro-alcan-contract-1990', 'hydro', 6, 'bc-hydro', 'agreement_signed',
   'Alcan signs a 20-year contract with BC Hydro for the sale of electricity, beginning in 1995',
   '1990', 'Alcan signs a 20-year contract with BC Hydro for the sale of electricity, beginning in 1995.',
   'BCUC, Kemano Completion Project Review: Report and Recommendations to the Lieutenant Governor in Council (1994), p. 16.')
ev('hydro-restructure-1995', 'hydro', 6, 'bc-hydro', 'reorganization',
   'Hydro restructures around three business units and two subsidiaries, Powerex and B.C. Hydro International',
   '1995', 'Hydro restructures around three core business unites – power supply, transmission and distribution, and customer services – and two subsidiaries, Powerex and B.C. Hydro International Ltd.',
   'BC Hydro, 1995 Annual Report, p. 1; A Brief History of B.C. Hydro (1995).',
   notes='Dates the restructuring, not when either subsidiary was formed.',
   related=['sub-powerex'])
ev('hydro-rate-freeze-1996', 'hydro', 6, 'bc-hydro', 'rate_freeze',
   'The government announces a freeze on Hydro rates, unchanged since 1993',
   '1996', 'The government announces a freeze on Hydro rates, which have not increased since 1993.',
   '“Premier maintains he’s not trying to buy votes with good news,” Times-Colonist, 16 April 1996, p. 1; Rod Nutt, “B.C. power bill going up by $200 million,” Vancouver Sun, 9 Dec. 1993, p. E1.')
ev('hydro-expressions-of-interest-2001', 'hydro', 6, 'bc-hydro', 'policy_announced',
   'BC Hydro seeks expressions of interest in its information technology, vehicle fleet and customer service operations',
   '2001-10-04', 'The government issues a request for expression of interest from parties interested in buying its information technology, vehicle fleet, and customer service operations.',
   'BC Hydro, “BC Hydro issues Request for Expressions of Interest in Competitive Service areas” (press release dated 4 Oct. 2001); Terri Theodore, “BC Hydro operations up for sale,” National Post, 5 Oct. 2001, p. A12.',
   notes='Dated by BC Hydro’s release; the paper gives the year.')
ev('hydro-accenture-2003', 'hydro', 6, 'bc-hydro', 'agreement_announced',
   'BC Hydro announces a ten-year agreement under which Accenture takes over customer services, IT, human resources, financial systems, building services and purchasing',
   '2003-02-28', 'Accenture signs a 10-year deal to take over Hydro’s customer services, information technology, human resources, computer services, financial systems, building and office services and purchasing functions.',
   'BC Hydro, “BC Hydro and Accenture agreement designed to save $250 million in costs” (press release dated 28 Feb. 2003); “B.C. privatizes big piece of province’s power utility,” Edmonton Journal, 1 March 2003, p. H2.',
   notes='Dated by the announcement; the day the services passed to Accenture is not given.')
ev('hydro-first-rate-increase-2004', 'hydro', 6, 'bc-hydro', 'rate_change',
   'Hydro raises its rates for the first time since 1993',
   '2004', 'Hydro increases its rates for the first time since 1993.',
   'Scott Simpson, “Hydro to refund $40 million to customers,” Vancouver Sun, 17 Nov. 2004, p. D3; BC Hydro news release of 25 May 2006 on its revenue requirements application.')

# ── BC Ferries (pp. 7-8) ─────────────────────────────────────────────────────────────────────────

ev('ferries-black-ball-1951', 'ferries', 7, TOLL, 'private_service_context',
   'The privately owned Black Ball Line begins ferry service on the South Coast',
   '1951', 'The Black Ball Line begins offering ferry service on the South Coast.',
   '“Black Ball service in April,” Province, 26 Feb. 1951, p. 11; Gary Bannerman, The Ships of British Columbia (1985), pp. 37, 41; “Black Ball Line,” Encyclopedia of British Columbia Online.',
   notes='Context for the public service: until then Canadian Pacific ships were often the only service between the mainland and Victoria. Attached to the Toll Highways and Bridges Authority, which began the public service in 1960 and bought Black Ball in 1961.')
ev('ferries-public-service-promised-1958', 'ferries', 7, TOLL, 'policy_announced',
   'After labour disputes disrupt sailings to Vancouver Island, the government promises a publicly owned ferry service',
   '1958', 'Labour disputes cause travel disruptions between Vancouver Island and the mainland. It prompts the provincial government to promise a publicly-owned ferry service.',
   'Peter Bruton, “B.C. to build own ferries,” Colonist, 18 July 1958, p. 1; “BC Ferry Corp.,” Encyclopedia of British Columbia Online.')
ev('ferries-first-contracts-1958', 'ferries', 7, TOLL, 'contract_awarded',
   'Contracts are awarded to build two 100-car ferries',
   '1958-11', 'By November, contracts are awarded to build two 100-car boats.',
   '“Contract for ferry awarded,” Province, 20 Nov. 1958, p. 25.',
   notes='“By November”: the contracts were awarded no later than that month.')
ev('ferries-first-sailings-1960-06-15', 'ferries', 7, TOLL, 'operational_start',
   'M.V. Tsawwassen and M.V. Sidney begin regular service',
   '1960-06-15', 'The M.V. Tsawwassen and M.V. Sidney begin regular service on June 15.',
   '“Modern car ferries start service today,” Province, 15 June 1960, p. 11; BC Ferries, “Over Forty Years of Service” (web page).',
   notes='Gives the day for the 1960 start the atlas holds at year precision (atlas:ferries-start-1960).',
   related_events=['atlas:ferries-start-1960'])
ev('ferries-inside-passage-1966', 'ferries', 7, BCFA, 'service_launch',
   'Inside Passage service between Kelsey Bay and Prince Rupert is launched',
   '1966', 'Inside Passage service between Kelsey Bay and Prince Rupert is launched.',
   '“First trip sold out,” Colonist, 5 Feb. 1966, p. 7; BC Ferries, “Over Forty Years of Service” (web page).')
ev('ferries-jumbo-ferries-1976', 'ferries', 7, BCFA, 'fleet_addition',
   'A new generation of “jumbo ferries” joins the fleet: the Queen of Cowichan and the Queen of Coquitlam',
   '1976', 'A new generation of “jumbo ferries” are launched with the addition of the Queen of Cowichan and Queen of Coquitlam to the fleet.',
   'BC Ferries, Our History – A 40 Year Heritage of Service, p. 3; Norm Hacking, “B.C. Ferries’ new queen turns in fine sea trial,” Province, 21 May 1976, p. 37; Ministry of Energy, Transport and Communications, Annual Report 1977, p. 41.')
ev('ferries-port-hardy-route-1977', 'ferries', 7, BCFC, 'service_announced',
   'The new corporation announces a route between Prince Rupert and Port Hardy',
   '1977', 'The same year, the corporation announces a new route connecting Prince Rupert to Port Hardy.',
   '“New ferry will run to Prince Rupert,” Province, 23 Nov. 1977, p. 11.')
ev('ferries-construction-program-1978', 'ferries', 7, BCFC, 'program_announced',
   'The government announces a $60 million ferry construction program',
   '1978', 'The government announces a $60 million ferry construction program.',
   '“B.C. plans $60 million ferry program,” Province, 13 Oct. 1978, p. 1.')
ev('ferries-committee-report-1981', 'ferries', 7, BCFC, 'legislative_inquiry',
   'The Committee on Crown Corporations releases its interim report on B.C. Ferries',
   '1981', 'The Committee on Crown Corporations releases a report on B.C. Ferries.',
   'Committee on Crown Corporations, Inquiry into the British Columbia Ferry Corporation: Interim Report (1981).',
   related=[COMMITTEE_77])
ev('ferries-fleet-1985', 'ferries', 7, BCFC, 'measure_context',
   'The fleet numbers 25 vessels',
   '1985', 'The fleet now numbers 25 vessels.',
   '“25 years and a lot of water later,” Times-Colonist, 15 June 1985, p. A3.')
ev('ferries-ramp-accident-1992', 'ferries', 7, BCFC, 'incident',
   'Two people die and two are injured when a ferry pulls away while a vehicle is still on the loading ramp',
   '1992', 'Two people die and two are injured when a ferry pulls away from the terminal while a vehicle is still on the loading ramp.',
   'Nathan Nemetz, In the Matter of an Inquiry Pursuant to Section 1 of the Inquiry Act into the Safety of Loading Procedures Used by British Columbia Ferries: Report (1992).')
ev('ferries-nemetz-inquiry-1992', 'ferries', 7, BCFC, 'inquiry_reported',
   'Former chief justice Nathan Nemetz’s inquiry into the safety of B.C. Ferries’ loading procedures reports',
   '1992-09', 'Former chief justice Nathan Nemetz oversees an inquiry into the accident which publishes a report in September.',
   'Nemetz, Report (Ministry of Finance and Corporate Relations, 1992).')
ev('ferries-ten-year-plan-1994', 'ferries', 7, BCFC, 'policy_announced',
   'The government announces a ten-year plan for the corporation, including three “fast ferries” and a terminal at Duke Point',
   '1994', 'The government announces a 10-year plan for the corporation, including building three “fast ferries” and a new ferry terminal at Duke Point.',
   'Don Hauka, “New ferries bill: $800m,” Province, 30 June 1994, p. A16; Keith Baldrey, Vancouver Sun, 29 June 1994, p. A1.')
ev('ferries-first-fast-ferry-1998', 'ferries', 7, BCFC, 'fleet_addition',
   'The first fast ferry is lowered into the water',
   '1998', 'The first fast ferry is lowered into the water for the first time.',
   'King Lee, “Crowds cheer as catamaran begins new era,” Times-Colonist, 21 June 1998, p. 1; Claire Ogilvie, Province, 21 June 1998, p. A10.',
   related=['sub-catamaran-ferries-international'])
ev('ferries-fast-ferry-audit-1999', 'ferries', 7, BCFC, 'audit_report',
   'The Auditor General reports critically on the fast ferry project',
   '1999', 'The auditor general issues a critical report on the fast ferries.',
   'Auditor General, A Review of the Fast Ferry Project: Governance and Risk Management (1999); Jim Beatty, Vancouver Sun, 29 Oct. 1999, p. A1.',
   related=[AG])
ev('ferries-refinancing-2000', 'ferries', 7, BCFC, 'policy_announced',
   'The Province removes $1.1 billion of B.C. Ferries’ debt, assures a permanent subsidy, puts the fast ferries up for sale and disposes of Catamaran Ferries International’s assets',
   '2000-03-13', 'The government announces in March that the fast ferries will be sold.',
   'BC Ferry Corp., “Province announces refinancing of BC Ferries $1.1 billion debt removed, permanent subsidy assured, PacifiCats up for sale and CFI’s assets to be disposed” (news release dated 13 March 2000); Craig McInnes, “Victoria sinks fast ferries,” Vancouver Sun, 14 March 2000, p. A1.',
   notes='Dated by the release, which is the announcement; the paper gives March 2000.',
   related=['sub-catamaran-ferries-international'])
ev('ferries-fast-ferries-sold-2003', 'ferries', 8, BCFC, 'asset_sale',
   'Washington Marine Group buys the three fast ferries',
   '2003', 'The same year, Washington Marine Group buys the fast ferries.',
   'Nicholas Read, “$454-million fast ferries fetch under $20 million US,” Vancouver Sun, 25 March 2003, p. A1.',
   notes='Reported in March 2003, before the corporation became BC Ferry Services Inc. on 2 April.')
ev('ferries-super-c-contract-2004', 'ferries', 8, BCFS, 'contract_awarded',
   'B.C. Ferries announces that Flensburger Schiffbau-Gesellschaft will build three Super C-class vessels; its board approves a $542 million project budget',
   '2004-09', 'B.C. Ferries announces in September that German company Flensburger Schiffbau-Gesellschaft will build three Super C-class vessels. The B.C. Ferries Board approves a total project budget of $542 million.',
   'B.C. Ferries, “BC Ferries’ Board Approves $325 Million in Contracts” (news release dated 17 Sept. 2004).',
   notes='The release title gives $325 million in contracts; the paper gives the total project budget of $542 million.')
ev('ferries-queen-of-the-north-2006', 'ferries', 8, BCFS, 'incident',
   'The Queen of the North sinks; two people are presumed dead',
   '2006', 'The Queen of the North sinks, leaving two presumed dead.',
   'Chad Skelton et al., “Anatomy of a rescue,” Vancouver Sun, 23 March 2006, p. A1.',
   notes='The credited report is of 23 March 2006; the paper gives the year.')

# ── ICBC (pp. 9-10) ──────────────────────────────────────────────────────────────────────────────

ICBC = 'icbc'
ev('icbc-wootton-commission-1966', 'icbc', 9, ICBC, 'royal_commission_appointed',
   'A Royal Commission is appointed to inquire into automobile insurance, including some 175 private insurers',
   '1966', 'The government appoints a Royal Commission to look into all aspects of auto insurance in the province.',
   'Royal Commission on Automobile Insurance, Report of the Commissioners, Vol. 1 (1968), pp. 2-3, 177; Select Standing Committee on Crown Corporations, Report on the Inquiry into the Insurance Corporation of British Columbia (1983), p. 2.3.',
   notes='Before ICBC: the inquiry that led to it.')
ev('icbc-wootton-report-1968', 'icbc', 9, ICBC, 'inquiry_reported',
   'The Wootton Royal Commission reports, recommending compulsory bodily injury coverage for drivers, dependants and passengers',
   '1968', 'The Wootton Royal Commission on Automobile Insurance issues its report, recommending compulsory bodily injury insurance coverage for drivers, dependents and passengers.',
   'Report of the Commissioners, Vol. 2 (1968), p. 609; Report on the Inquiry into ICBC (1983), pp. 2.3-2.4.')
ev('icbc-insurance-act-amendment-1969', 'icbc', 9, ICBC, 'legislation_enacted',
   'An amendment to the Insurance Act provides for a government insurance program',
   '1969', 'Legislative provision is made for a government insurance program under an amendment to the Insurance Act.',
   'An Act to Amend the Insurance Act, S.B.C. 1969, c. 11; “Car insurance bill passes final vote,” Times, 1 April 1969, p. 2; Report on the Inquiry into ICBC (1983), p. 2.4.')
ev('icbc-automobile-insurance-act-1973', 'icbc', 9, ICBC, 'legislation_enacted',
   'The Automobile Insurance Act provides for universal compulsory automobile insurance',
   '1973', 'The Automobile Insurance Act makes provision for a plan of “universal compulsory automobile insurance.”',
   'Automobile Insurance Act, S.B.C. 1973, c. 6, s. 2; Insurance Corporation of British Columbia Act, S.B.C. 1973, c. 44; Report on the Inquiry into ICBC (1983), p. 2.6.')
ev('icbc-autoplan-1974', 'icbc', 9, ICBC, 'service_launch',
   'Autoplan, the public automobile insurance plan, becomes available',
   '1974-03', 'Autoplan is available in March.',
   'ICBC, Second Annual Report 1975, p. 8; ICBC, 15 Years of People Serving People (poster, 1989).')
ev('icbc-autoplan-upheld-bcsc-1974', 'icbc', 9, ICBC, 'court_decision',
   'Private insurers challenge public monopoly insurance; the B.C. Supreme Court rules the plan within the Province’s jurisdiction',
   '1974', 'Private insurers operating in B.C. prior to this year question the constitutionality of monopoly public insurance. The B.C. Supreme Court rules the plan is within the province’s jurisdiction.',
   '“Court urged to find Autoplan illegal,” Province, 21 June 1974, p. 8; “Court rules Autoplan Act Legal,” Victoria Times, 19 Nov. 1974, p. 3.')
ev('icbc-autoplan-upheld-appeal-1975', 'icbc', 9, ICBC, 'court_decision',
   'The B.C. Court of Appeal upholds the Autoplan monopoly',
   '1975', 'The decision is upheld by the B.C. Appeal Court and the Supreme Court of Canada.',
   '“B.C. Autoplan monopoly upheld by 2 of 3 appeal judges,” Sun, 4 Nov. 1975.',
   notes='The paper files both appeals under 1974; this year is the credited report’s.')
ev('icbc-autoplan-upheld-scc-1976', 'icbc', 9, ICBC, 'court_decision',
   'The Supreme Court of Canada upholds Autoplan as constitutional',
   '1976', 'The decision is upheld by the B.C. Appeal Court and the Supreme Court of Canada.',
   '“Autoplan ruled constitutional,” Province, 6 Oct. 1976, p. 33.',
   notes='The paper files both appeals under 1974; this year is the credited report’s.')
ev('icbc-rate-increase-1976', 'icbc', 9, ICBC, 'rate_change',
   'Insurance rates rise substantially; some drivers face doubled premiums',
   '1976', 'Insurance rates are substantially increased. Newspapers reports suggest some drivers face doubled premiums.',
   'Alex Young, “ICBC rates up as much as 300 percent,” Province, 24 Jan. 1976, p. 1; Jes Odam, Sun, 22 Jan. 1976, p. 1; Report on the Inquiry into ICBC (1983), p. 2.20.')
ev('icbc-counterattack-1977', 'icbc', 9, ICBC, 'program_launch',
   'The CounterAttack program against drinking and driving is launched',
   '1977', 'The CounterAttack program, combating drunk driving, is launched.',
   'R.A. Rockerbie, Ministry of Attorney General, Counterattack: Perspectives and Assessment (1980), p. 1; Drinking Driving Counterattack Newsletter, No. 77-1 (Oct. 1977), p. 1; ICBC, 15 Years of People Serving People (1989).',
   notes='The credited sources include the Attorney General’s; the paper does not say which body ran the program.',
   related=['ministry-of-the-attorney-general-1976'])
ev('icbc-non-discrimination-act-1979', 'icbc', 9, ICBC, 'legislation_enacted',
   'The Automobile Insurance Non-Discrimination Act: premiums may no longer turn on age, sex, marital status or location',
   '1979', 'The corporation must eliminate age, sex, marital status and geographic location as factors in determining premiums.',
   'Automobile Insurance Non-Discrimination Act, S.B.C. 1979, c. 3; Grace McCarthy, Hansard, 1st Session, 32nd Parliament (30 July 1979).',
   notes='The paper calls it the Insurance Non-Discrimination Act; the credited chapter is the Automobile Insurance Non-Discrimination Act.')
ev('icbc-strike-1981', 'icbc', 9, ICBC, 'labour_dispute',
   'ICBC employees strike for five months, leaving a large backlog of claims',
   '1981', 'ICBC employees strike for five months, leaving a large backlog.',
   'ICBC, Ninth Annual Report 1981, p. 14; “Manila to handle ICBC backlog,” Times-Colonist, 2 Sept. 1981, p. 10; Globe and Mail, 6 Nov. 1981, p. P9; Report on the Inquiry into ICBC (1983), p. 2.30.')
ev('icbc-committee-report-1983', 'icbc', 9, ICBC, 'legislative_inquiry',
   'The Committee on Crown Corporations reports on its inquiry into ICBC, finding no radical changes necessary',
   '1983-07', 'In July, the Committee on Crown Corporations issues its Report on the Inquiry into the Insurance Corporation of British Columbia.',
   'Select Standing Committee on Crown Corporations, Report on the Inquiry into the Insurance Corporation of British Columbia (1983), p. 1.4.',
   related=[COMMITTEE_77])
ev('icbc-roadsense-1993', 'icbc', 9, ICBC, 'program_launch',
   'ICBC rolls out its RoadSense accident and crime prevention programs',
   '1993-06-24', 'The corporation launches its RoadSense accident and crime prevention programs.',
   'ICBC, “ICBC Rolls Out Road Sense” (news release dated 24 June 1993), p. 1.',
   notes='Dated by ICBC’s release announcing the launch; the paper gives the year.')
ev('icbc-photo-radar-1996', 'icbc', 9, ICBC, 'program_launch',
   'The photo radar program is introduced',
   '1996', 'The photo radar program is introduced and ICBC rates are frozen.',
   'ICBC, Annual Report 1996, pp. 2-5, 11; Kevin Griffin, Vancouver Sun, 10 Dec. 1996, p. B8.')
ev('icbc-rate-freeze-1996', 'icbc', 9, ICBC, 'rate_freeze',
   'ICBC rates are frozen',
   '1996', 'The photo radar program is introduced and ICBC rates are frozen.',
   'Don Hauka, “ICBC: Clark cuts car premiums,” Province, 27 March 1996, p. A6.')
ev('icbc-mvb-amalgamation-announced-1996', 'icbc', 9, ICBC, 'policy_announced',
   'The government announces that ICBC and the Motor Vehicle Branch will amalgamate',
   '1996', 'The government announces ICBC and the provincial Motor Vehicle Branch will amalgamate.',
   'Glenn Bohn, “ICBC, motor vehicle branch to amalgamate,” Vancouver Sun, 5 March 1996, p. B1.',
   notes='An announcement: the day the branch’s functions passed to ICBC is not given (WANTED.md E12).',
   related=['sub-motor-vehicle-branch'])
ev('icbc-same-sex-benefits-1998', 'icbc', 10, ICBC, 'policy_change',
   'Spousal benefits are extended to same-sex partners, a first for a Canadian auto insurer',
   '1998', 'The corporation extends eligibility for spousal benefits to same-sex partners with common law type arrangements.',
   'B.C. Reg. 246/98; “ICBC benefits go same-sex,” Province, 19 July 1998, p. A18.')
ev('icbc-photo-radar-ends-2001', 'icbc', 10, ICBC, 'program_ended',
   'The photo radar program is cancelled',
   '2001', 'The photo radar program is cancelled.',
   'Lori Culbert, “Photo radar dead, vans parked,” Vancouver Sun, 28 June 2001, p. A2; Susan Danard, Times-Colonist, 28 June 2001, p. A1.',
   notes='The credited reports are of 28 June 2001; the paper gives the year.')
ev('icbc-rate-increase-2001', 'icbc', 10, ICBC, 'rate_change',
   'ICBC announces its first rate increase in six years, an average of 7.4 per cent',
   '2001-11-07', 'the corporation announces its first rate hike in six years.',
   'ICBC, “ICBC rates to rise by an average of 7.4 per cent” (press release dated 7 Nov. 2001); Frank Luba, Province, 25 Jan. 2002, p. A15.',
   notes='Dated by ICBC’s announcement; the paper gives the year.')
ev('icbc-voluntary-separation-2001', 'icbc', 10, ICBC, 'workforce_change',
   'Nearly 700 ICBC employees take voluntary separation packages',
   '2001', 'ICBC also announces that nearly 700 employees will take voluntary separation packages.',
   'Brian Morton, “Some 700 ICBC employees taking voluntary buyouts,” Vancouver Sun, 20 Oct. 2001, p. B10.')
ev('icbc-bcuc-rates-act-2003', 'icbc', 10, ICBC, 'legislation_enacted',
   'The Insurance Corporation Amendment Act provides that basic auto insurance premiums be set by the BC Utilities Commission',
   '2003', 'The Insurance Corporation Amendment Act stipulates that auto insurance premiums be set by the BC Utilities Commission.',
   'Judith Lavoie, “Utilities commission to set rates for ICBC, government decides,” Times-Colonist, 13 May 2003, p. A4; Jim Beatty, Vancouver Sun, 13 May 2003, p. B3.',
   related=['bc-utilities-commission'])
primary('icbc-bcuc-regulation-in-force-2003-08-12', ICBC, 'statute_in_force',
        'Insurance Corporation Amendment Act, 2003 brought into force in part: the BC Utilities Commission regulates ICBC’s basic insurance',
        '2003-08-12',
        'https://www.ordersdecisions.bcuc.com/bcuc/decisions/en/111674/1/document.do',
        'BC Utilities Commission, Decision on ICBC’s 2004 Revenue Requirements Application (12 November 2003)',
        'Section 1.3, printed p. 3 (PDF p. 6): “The Insurance Corporation Amendment Act, 2003, S.B.C 2003, c. 35 (“Act”) passed Third Reading on May 29, 2003 and was brought into force by Order in Council No. 0805 on August 12, 2003.”',
        notes='Read in the BCUC decision during this integration. The Commission’s later decision of 2004 adds that parts of Division 3, on optional insurance, were not then in force. Special Direction IC1 (OIC 0806/2003) was issued the same day. The commencement order itself was not retrieved.',
        related=['bc-utilities-commission'])

# ── Liquor (pp. 11-12) ───────────────────────────────────────────────────────────────────────────

ev('liquor-prohibition-1917', 'liquor', 11, LCB, 'legislation_in_force',
   'British Columbia outlaws the private sale of liquor',
   '1917', 'British Columbia outlaws the private sale of liquor.',
   'An Act to Bring into Force the British Columbia Prohibition Act, S.B.C. 1917, c. 49; Robert A. Campbell, “Profit was just a circumstance,” Drink in Canada (1993), p. 173.',
   notes='Before the Liquor Control Board: the prohibition it replaced.')
ev('liquor-referendum-1920', 'liquor', 11, LCB, 'referendum',
   'A referendum chooses government control of liquor sales over prohibition',
   '1920', 'A referendum is held, asking British Columbians whether they prefer prohibition or government control of liquor sales. Voters choose government control.',
   '“Government control has 35,437 majority,” Daily Colonist, 18 Dec. 1920, p. 15; Campbell (1993), p. 174.')
ev('lcb-sole-commissioner-1932', 'liquor', 11, LCB, 'governance_change',
   'The Liquor Control Board is taken over by one commissioner, W.F. Kennedy',
   '1932', 'The board is taken over by one commissioner, W.F. Kennedy, who holds the position until 1951.',
   '“W.F. Kennedy to be 1-man liquor board,” Sun, 26 Feb. 1932, p. 1; Robert A. Campbell, Demon Rum or Easy Money (1991), p. 80.',
   notes='The commissioners are recorded as office holders (history/holders.json, office liquor-control-board).')
ev('lcb-rationing-1942', 'liquor', 11, LCB, 'operational_restriction',
   'Liquor is rationed; beer parlours and liquor stores close or cut their hours',
   '1942', 'Rationing hits B.C. liquor stores, leading to closures of beer parlors and liquor stores.',
   '“Liquor ration in effect now,” Daily Colonist, 14 March 1942, p. 11; “B.C. rations liquor, cuts beer parlour hours,” Sun, 28 Nov. 1942, p. 1; Maurice Walford, “Rum-running and rationing,” BCL Guide (1996), p. 61.')
ev('lcb-mcgugan-1951', 'liquor', 11, LCB, 'executive_appointment',
   'Lt. Col. Donald McGugan replaces W.F. Kennedy as “liquor czar”',
   '1951', 'Kennedy is replaced as “liquor czar” by Lt. Col. Donald McGugan, who in turn keeps the job until 1969.',
   '“Liquor Board chief, W.F. Kennedy, dies,” Province, 11 Aug. 1951, p. 1; “McGugan new LCB chief,” Sun, 17 Aug. 1951, p. 1; Campbell (1991), p. 122.',
   notes='The credited reports place Kennedy’s death by 11 August and McGugan’s appointment by 17 August 1951.')
ev('lcb-stevens-commission-1952', 'liquor', 11, LCB, 'royal_commission',
   'The Stevens Commission inquires into liquor distribution and sale and recommends overhauling the Government Liquor Act',
   '1952', 'The Stevens Commission is appointed to inquire into aspects of liquor distribution and sale. The commission recommends an overhaul of the Government Liquor Act.',
   'British Columbia Liquor Inquiry Commission, Report (1952); Campbell (1993), p. 183; Campbell (1991), p. 118.')
ev('lcb-new-liquor-act-1953', 'liquor', 11, LCB, 'legislation_enacted',
   'A new Government Liquor Act is passed',
   '1953', 'A new statute is passed the next year.',
   'Government Liquor Act, S.B.C. 1953, c. 14.')
ev('lcb-mcgugan-term-ends-1969', 'liquor', 11, LCB, 'executive_departure',
   'Donald McGugan’s term as liquor commissioner ends',
   '1969', 'Lt. Col. Donald McGugan, who in turn keeps the job until 1969.',
   '“Liquor boss officially ends term,” Sun, 1 April 1969, p. 15.')
ev('liquor-morrow-commission-1970', 'liquor', 11, LCB, 'inquiry_reported',
   'The Morrow Commission calls for liberalized liquor laws; Sunday sales with meals are allowed and the drinking age falls from 21 to 19',
   '1970', 'The Morrow Commission … releases its recommendations, calling for liberalization of liquor laws. … The drinking age is also lowered from 21 to 19.',
   'British Columbia Liquor Inquiry Commission, Report (1970), p. 13; Age of Majority Act, S.B.C. 1970, c. 2; Robert Wenman, Hansard (17 March 1970); B.C. Reg. 150/70; Campbell (1991), pp. 135-37.')
ev('liquor-pubs-1974', 'liquor', 11, LDB, 'policy_change',
   'Liquor rules are eased and neighbourhood pubs are licensed',
   '1974', 'The government begins easing liquor rules and licenses neighbourhood pubs.',
   'Bill Bachop, “New B.C. liquor rules clear way for pubs,” Sun, 7 June 1974, p. 1; Nate Smith, Province, 8 June 1974, p. 7; Campbell (1993), p. 187.',
   notes='Attached to the branch the atlas draws from 1973 (as the Liquor Administration Branch); licensing passed to the Liquor Control and Licensing Branch in 1976.',
   related=[LCLB])
ev('liquor-two-branches-1975', 'liquor', 11, LDB, 'split',
   'Liquor administration is divided into two branches: the Liquor Control and Licensing Branch and the Liquor Distribution Branch',
   '1975', 'Liquor administration is divided into two branches: the Liquor Control and Licensing Branch, and the Liquor Distribution Branch to oversee retail operations (created under the Liquor Distribution Act).',
   'Liquor Control and Licensing Act, S.B.C. 1975, c. 38; Liquor Distribution Act, S.B.C. 1975, c. 39; Campbell (1993), p. 187.',
   notes='1975 is the year both Acts were assented to (26 June 1975). Both came into force on 31 December 1976 (OICs 3490 and 3494/1976), which is when each Act’s section 2 established its branch. The atlas keeps the Liquor Distribution Branch’s 1973 start, as the Liquor Administration Branch.',
   related=[LCLB], related_events=['atlas:ldb-act-assent-1975', 'atlas:round4-ldb-statute-in-force-1976-12-31'])
ev('liquor-rural-private-stores-1975', 'liquor', 11, LDB, 'policy_change',
   'Private stores are licensed to sell liquor in remote areas without a government store',
   '1975', 'The government also initiates some privatization, with the licensing of private stores in remote areas where the population does not support government stores.',
   '“Isolated stores get okay to sell booze, beer, wine,” Sun, 27 Aug. 1975, p. 21; Walford (1996), p. 61.')
primary('lcla-in-force-1976-12-31', LCLB, 'statute_in_force',
        'Liquor Control and Licensing Act in force: section 2 establishes the Liquor Control and Licensing Branch',
        '1976-12-31',
        'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3490_1976',
        'Order in Council 3490/1976 (approved and ordered 2 December 1976)',
        'OIC 3490/1976, operative paragraph: “orders that a proclamation be issued bringing into force the Liquor Control and Licensing Act, S.B.C. 1975, Chapter 38, except sections 31, 35, 38(1), 61 and 63(2)(b) and (c) on the 31st day of December, 1976.” Act, s. 2(1) (S.B.C. 1975, c. 38, PDF p. 3): “There is hereby established in the department of the minister a Liquor Control and Licensing Branch.”',
        notes='Read in the order (BC Laws OIC archive, scan) and the Act as assented (BC Laws historical statutes, https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1305767717, assented 26 June 1975, s. 93: in force by proclamation). The issued proclamation was not retrieved. Section 2 is not among the excepted sections. The companion OIC 3491/1976 assigned the Act to the Minister of Consumer and Corporate Affairs.',
        related=[LDB])
ev('liquor-policy-review-1987', 'liquor', 11, LDB, 'policy_review',
   'A Liquor Policy Review panel accepts limited privatization but finds most British Columbians do not support it',
   '1987', 'A Liquor Policy Review panel gathers public input on the industry. The panel accepts limited privatization, but finds privatization is not supported by the majority of British Columbians.',
   'Liquor Policy Review Panel, Liquor Policies for British Columbians (1987), pp. 18, 37-40; Campbell (1993), p. 191.')
ev('liquor-credit-cards-sundays-1999', 'liquor', 11, LDB, 'legislation_enacted',
   'Legislation lets government liquor stores take credit cards and, in some cases, open on Sundays',
   '1999', 'New legislation allows government liquor stores to accept credit cards and, in some cases, to open on Sundays.',
   'Joy MacPhail, Liquor Statutes Amendment Act, Hansard (14 June 1999); Craig McInnes, Sun, 27 Oct. 1999, p. A3.')
ev('liquor-private-stores-2002', 'liquor', 12, LDB, 'policy_change',
   'Over four months the government lifts its restriction on applications for new private liquor stores',
   '2002', 'Over a four-month period, government lifts the restriction on applications for new privately-run retail liquor stores.',
   'British Columbia Liquor Distribution Branch, 2002-2003 Annual Report, p. 6.')
ev('liquor-store-closures-2003', 'liquor', 12, LDB, 'policy_announced',
   'Plans are announced to close government liquor stores',
   '2003', 'Plans are announced to close government liquor stores.',
   'Barbara McLintock, “B.C. pulls plug on liquor stores,” Province, 20 Feb. 2003, p. A14.')
ev('liquor-collective-agreement-2003', 'liquor', 12, LDB, 'labour_agreement',
   'The government and the union representing liquor store workers extend their collective agreement to 2006',
   '2003-10', 'However, in October, the government and the union representing public liquor store workers extend their collective agreement to 2006.',
   'British Columbia Liquor Distribution Branch, 2003-2004 Annual Report, p. 10; Wendy McLellan, Province, 13 March 2005, p. A47.')

# ── Lotteries and gaming (pp. 13-14) ─────────────────────────────────────────────────────────────

BCLC = 'bclc'
ev('lottery-criminal-code-1969', 'lottery', 13, BCLC, 'federal_legislation',
   'Ottawa’s omnibus bill lets federal and provincial governments run lotteries',
   '1969', 'Ottawa revises the Criminal Code’s treatment of various “morality” laws, including gambling. The Omnibus Bill allows federal and provincial governments to operate lotteries.',
   'Criminal Law Amendment Act, S.C. 1968-69, c. 38; Suzanne Morton, At Odds: Gambling and Canadians 1919-1969 (2003), p. 192.',
   notes='Federal: the legal basis on which provincial lotteries, and later BCLC, rest.')
ev('wclf-created-1974', 'lottery', 13, WCLF, 'established',
   'British Columbia joins Alberta, Saskatchewan and Manitoba in creating the Western Canada Lottery Foundation',
   '1974', 'British Columbia joins with Alberta, Saskatchewan and Manitoba to create the Western Canada Lottery Foundation, with a mandate to hold lotteries in the four provinces.',
   '“B.C. to join 3 provinces in Western Canada lottery,” Sun, 21 March 1974, p. 11; BCLC, 2004/2005 Annual Report, p. 4; BCLC, Lotteries in B.C.: 25th Anniversary (2000).',
   related=[BCLC])
ev('lotteries-act-1974', 'lottery', 13, BCLC, 'legislation_enacted',
   'The Lotteries Act is passed and lottery sales begin in British Columbia',
   '1974', 'The B.C. legislature passes the Lotteries Act and lottery sales in this province begin this year.',
   'Lotteries Act, S.B.C. 1974, c. 51; BCLC, 2004/2005 Annual Report, p. 4.',
   notes='Before BCLC: lotteries were held through the Western Canada Lottery Foundation.',
   related=[WCLF])
ev('wclf-withdrawal-announced-1984', 'lottery', 13, WCLF, 'policy_announced',
   'British Columbia says it will withdraw from the Western Canada Lottery Foundation and run its own lotteries',
   '1984', 'British Columbia says it will withdraw from the Western Canada Lottery Foundation and the B.C. Lottery Corporation is incorporated on Oct. 25, 1984.',
   '“It’s official: B.C. to go solo on lotteries,” Times-Colonist, 19 July 1984, p. A-2; “B.C. severs lottery ties on April 1,” Times-Colonist, 13 Oct. 1984, p. A1; B.C. Gazette 1984, Vol. 2, p. 1441.',
   related=[BCLC])
ev('wclf-withdrawal-1985-04-01', 'lottery', 13, WCLF, 'membership_ended',
   'British Columbia leaves the Western Canada Lottery Foundation; BCLC begins selling tickets',
   '1985-04-01', 'British Columbia says it will withdraw from the Western Canada Lottery Foundation.',
   '“B.C. severs lottery ties on April 1,” Times-Colonist, 13 Oct. 1984, p. A1.',
   notes='The day is the one the October 1984 report gives for the break; BCLC’s own operational start on 1 April 1985 is held from its corporate history (bclc). The Foundation continued for the other provinces.',
   related=[BCLC])
ev('lottery-ag-reports-1990', 'lottery', 13, BCLC, 'audit_report',
   'The Auditor General reports on lottery fund grants and on gaming licensing',
   '1990', 'The Auditor General releases reports on both lottery fund grants and gaming licensing.',
   'Auditor General, Annual Report to the Legislative Assembly of British Columbia (1990).',
   related=[AG])
ev('gaming-review-committee-1993', 'lottery', 13, BCLC, 'policy_review',
   'The Gaming Review Committee supports moderate expansion of gaming once a regulatory framework is in place',
   '1993', 'The report of the Gaming Review Committee expresses support for “moderate expansion of gaming in B.C. as long as an adequate regulatory framework is in place before hand, and there is player demand to support expansion.”',
   'Review Committee on Gaming in British Columbia, Findings of the Gaming Review Committee (1993), pp. 3, 23.')
ev('lottery-ag-community-relations-1993', 'lottery', 13, BCLC, 'audit_report',
   'The Auditor General finds BCLC has adequate policies for distributing funds under its community relations program',
   '1993', 'the Auditor General issues a report finding the corporation has established “adequate policies and procedures for the distribution of funds under its community relations program.”',
   'Auditor General, British Columbia Lottery Corporation: A Review of the Community Relations Program (1993), p. 1.',
   related=[AG])
ev('gaming-policy-review-1994', 'lottery', 13, BCLC, 'policy_review',
   'A gaming policy review recommends a new gaming act, a Gaming Control Branch and an independent appeal board',
   '1994', 'A gaming policy review is announced. … the report calls for a comprehensive new gaming act, the creation of a Gaming Control Branch and an independent appeal board.',
   'Ministry of Government Services, Report of the Gaming Policy Review (1994), p. iv.',
   related=['ministry-of-government-services-1991'])
ev('gaming-policy-1997', 'lottery', 13, BCLC, 'policy_announced',
   'New gaming policy: BCLC to conduct and manage slot machines in casinos and electronic bingo; minimum gaming age set at 19',
   '1997-03-13', 'The provincial government announces a new gaming policy in March, allowing the corporation to conduct and manage slot machines in casinos and electronic/linked bingo in bingo halls.',
   'Ministry of Employment and Investment, “Government rules out Las Vegas-style casinos and VLTs in bars and pubs” (news release dated 13 March 1997); BCLC, Annual Report 1997/98, pp. 12-13.',
   notes='Dated by the release, which is the announcement. The atlas holds one 1998 event for table games and slot machines together (atlas:bclc-casino-mandate-1998); the paper puts slots in 1997 and table games in 1998. Both are kept.',
   related_events=['atlas:bclc-casino-mandate-1998'])
ev('bclc-table-games-1998', 'lottery', 13, BCLC, 'function_added',
   'BCLC takes responsibility for table games in casinos, and with it all casino gaming in the province',
   '1998', 'The corporation takes responsibility for table games in casinos, making it responsible for all casino gaming in the province.',
   'BCLC, Annual Report 1998-99, p. 7; BCLC, “A Brief History of Gaming” (web page).',
   related_events=['atlas:bclc-casino-mandate-1998'])
ev('gaming-consolidation-2001', 'lottery', 13, BCLC, 'reorganization',
   'Five gaming agencies are to be consolidated into two: BCLC and the Gaming Policy and Enforcement Branch',
   '2001', 'The government announces the five agencies responsible for gaming – the Gaming Policy Secretariat, BC Gaming Commission, BC Racing Commission, Gaming Audit and Investigation Office, and the BCLC – will be consolidated into two organizations, the BCLC and the Gaming Policy and Enforcement Branch.',
   'BCLC, Annual Report 2001/2002, p. 10; BCLC, Service Plan 2003/04-2005/06, p. 7.',
   notes='An announcement. The Racing Commission ended on 1 April 2003, when the Gaming Control Act repealed the Horse Racing Act; the other two agencies’ ends, and GPEB’s start, are not given.',
   related=[GPEB, 'sub-gaming-policy-secretariat', 'sub-bc-gaming-commission', 'sub-gaming-audit-and-investigation-office', 'bc-racing-commission'])
ev('gaming-control-act-2002', 'lottery', 13, BCLC, 'legislation_enacted',
   'The Gaming Control Act brings gaming legislation under one statute',
   '2002', 'The Gaming Control Act is passed, streamlining gaming legislation under one statute.',
   'Gaming Control Act, S.B.C. 2002, c. 14; BCLC, Annual Report 2001/2002, p. 8; Jim Beatty, Vancouver Sun, 6 March 2002, p. A3.',
   related=[GPEB, 'bc-racing-commission'])
ev('bclc-playnow-2004', 'lottery', 14, BCLC, 'service_launch',
   'BCLC makes several sports games available for Internet play on its PlayNow website',
   '2004-10', 'The corporation makes Internet play and purchase of several sports games available on its PlayNow website in October.',
   'BCLC, “BCLC offers select lottery games through the Internet” (news release dated 8 Oct. 2004).',
   notes='Gives the month for the PlayNow launch the atlas holds at year precision (atlas:bclc-playnow-2004).',
   related_events=['atlas:bclc-playnow-2004'])

# ── Crown corporation governance (pp. 15-16) ─────────────────────────────────────────────────────

ev('crown-reporting-act-1977', 'governance', 15, COMMITTEE_77, 'legislation_enacted',
   'The Crown Corporation Reporting Act provides for a committee to inquire into ICBC, BC Hydro, BC Rail, BC Ferries and the Housing Corporation of BC',
   '1977', 'The Crown Corporation Reporting Act is passed, providing for the appointment of a special committee to inquire into the management and operation of five corporations: ICBC, BC Hydro, BC Rail, BC Ferries, and the Housing Corporation of BC.',
   'Crown Corporations Reporting Act, S.B.C. 1977, c. 49; Jack Kemph, “The Select Standing Committee on Crown Corporations in British Columbia,” Canadian Parliamentary Review 4:4 (1981); W.R. Bennett, Hansard, 2nd Session, 31st Parliament (25 Aug. 1977).',
   related=[ICBC, 'bc-hydro', BCR, BCFC, 'housing-corporation-of-bc'])
ev('crown-committee-staff-1983', 'governance', 15, COMMITTEE_77, 'operational_change',
   'The committee expects its work to be curtailed by the removal of its staff',
   '1983', 'The committee’s annual report notes it is anticipated that the activities of the committee will be curtailed by the removal of its staff.',
   'Select Standing Committee on Crown Corporations, Fifth Annual Review of Operations, 1 April 1982 - 31 March 1983 (1983), foreword; “Fire crown committee boss sues for wrongful dismissal,” Sun, 30 Dec. 1983, p. A8; R.S. Milne, BC Studies 68 (1985/86), p. 23.')
ev('crown-reporting-act-repealed-1985', 'governance', 15, COMMITTEE_77, 'legislation_repealed',
   'The Crown Corporation Reporting Act is repealed',
   '1985', 'The Crown Corporation Reporting Act is repealed.',
   'Legislative Assembly Miscellaneous Amendments Act, S.B.C. 1985, c. 11.')
ev('finance-committee-motion-1987', 'governance', 15, 'legislative-assembly', 'legislative_inquiry',
   'The Assembly asks the Select Standing Committee on Finance, Crown Corporations and Government Services to review the regulation of the financial planning industry',
   '1987-12-17', 'A motion is passed calling for the Select Standing Committee on Finance, Crown Corporations and Government Services to review the regulation of the financial planning and advising industry. A report is issued in 1991.',
   'M.B. Couvelier, “Motions,” Hansard, 1st Session, 34th Parliament (17 Dec. 1987); the Committee’s First Report: Financial Planning and Advisory Industry (1991).',
   notes='Dated by the Hansard sitting the paper credits for the motion.')
ev('finance-committee-report-1991', 'governance', 15, 'legislative-assembly', 'inquiry_reported',
   'The Select Standing Committee on Finance, Crown Corporations and Government Services reports on the financial planning and advisory industry',
   '1991', 'A report is issued in 1991.',
   'Select Standing Committee on Finance, Crown Corporations and Government Services, First Report: Financial Planning and Advisory Industry (1991).')
ev('ag-crown-accountability-1990', 'governance', 15, AG, 'audit_report',
   'The Auditor General’s report on the accountability of Crown corporations to the Legislative Assembly recommends a legislated reporting framework',
   '1990', 'The auditor general releases a report titled Accountability of Crown Corporations to the Legislative Assembly.',
   'Auditor General, Annual Report to the Legislative Assembly 1990, pp. 202, 214.')
ev('financial-information-act-1991', 'governance', 15, 'ministry-of-finance-and-corporate-relations-1986', 'legislation_enacted',
   'Financial Information Act amendments require Crown corporations to give their ministers, the Minister of Finance and Cabinet their plans and budgets',
   '1991', 'Financial Information Act amendments now require a Crown corporation to provide the minister responsible, the Minister of Finance and Corporate Relations, Cabinet and any Cabinet committee with all strategic plans, business plans, capital and operating budgets.',
   'Office of the Auditor General, Crown Corporations Governance Study (1996), p. 28.',
   notes='Until then, the Auditor General wrote, Crown corporations “operated quite autonomously.”')
ev('crown-corporations-secretariat-1992', 'governance', 15, CAS, 'established',
   'The Crown Corporations Secretariat is established to advise the ministers responsible for each corporation and the Cabinet Committee on Crown Corporations',
   '1992', 'The Crown Corporations Secretariat is established. Its purpose is to advise ministers responsible for each corporation and to advise the Cabinet Committee on Crown Corporations.',
   'Ministry of Finance and Corporate Relations, Crown Corporations Secretariat: Annual Report, April 1, 1992 to March 31, 1993 (1993), p. 1.')
ev('ag-governance-study-1996', 'governance', 15, AG, 'audit_report',
   'The Auditor General’s Crown Corporations Governance Study recommends reviewing the system and stating clearly who may establish or dissolve a Crown corporation',
   '1996', 'The auditor general releases a report on Crown corporation governance.',
   'Office of the Auditor General, Crown Corporations Governance Study (1996), p. 21.',
   related=[CAS])
ev('btaa-2000', 'governance', 15, 'ministry-of-finance-and-corporate-relations-1986', 'legislation_enacted',
   'The Budget Transparency and Accountability Act sets an accountability framework for government and government organizations',
   '2000', 'The Budget Transparency and Accountability Act is passed, providing an “accountability framework and requirements for government and government-related organizations.”',
   'Budget Transparency and Accountability Act, S.B.C. 2000, c. 23; Crown Agencies Secretariat, Guidelines for Government Organizations Service Plans (December 2001), p. 2.')
ev('btaa-amendment-2001', 'governance', 16, 'ministry-of-finance-2001', 'legislation_enacted',
   'The Budget Transparency and Accountability Amendment Act requires full GAAP and public three-year service plans from government organizations',
   '2001', 'The Budget Transparency and Accountability Amendment Act is passed, requiring the government fully implement generally accepted accounting principles in its budget. The statute also stipulates that government organizations provide three-year service plans that are made publicly available.',
   'Budget Transparency and Accountability Amendment Act, S.B.C. 2001, c. 29; Crown Agencies Secretariat, Guidelines (December 2001), p. 2.')
ev('crown-committee-appointed-2001', 'governance', 16, COMMITTEE_01, 'established',
   'The Select Standing Committee on Crown Corporations is appointed to review Crown corporations’ annual reports and service plans',
   '2001', 'The Select Standing Committee on Crown Corporations is appointed to review the annual reports and service plans of B.C. Crown corporations.',
   'Select Standing Committee on Crown Corporations, Report for the Second Session of the Thirty-Seventh Parliament (2002).')
ev('crown-agencies-secretariat-2002', 'governance', 16, CAS, 'mandate_change',
   'The renamed Crown Agencies Secretariat turns from managing individual Crown agencies to overseeing the whole system',
   '2002', 'In its service plan, the renamed Crown Agencies Secretariat notes organizational changes, including a shift from “focusing on operational management issues of individual Crown agencies to strategically overseeing the entire system of Crown Agencies in B.C.”',
   'Crown Agencies Secretariat, Service Plan 2002/2005 (2002).',
   notes='The name was already in use by December 2001 (its Guidelines for Government Organizations Service Plans).')

# ── Conflicts and leads ──────────────────────────────────────────────────────────────────────────

CONFLICTS = [
    {'subject_id': BCLC, 'field': 'event', 'atlas': 'atlas:bclc-casino-mandate-1998: table games and slot machines, 1998',
     'paper': 'slot machines (and electronic bingo) by the policy of 13 March 1997; table games 1998',
     'resolution': 'Both kept, linked by related_event_ids and explained in the 1997 event’s note. Not marked as competing claims: that would mean editing the held event, and both may be true (a 1997 policy, a 1998 takeover).'},
    {'subject_id': BCR, 'field': 'event', 'atlas': 'atlas:bcrail-sale-announced-2003: 13 May 2003',
     'paper': 'request for expressions of interest, May 2003 (ministry release of 15 May)',
     'resolution': 'Kept apart: an announcement and the request it led to may be different steps.'},
    {'subject_id': LDB, 'field': 'established', 'atlas': '1973 (the Liquor Administration Branch, per BC Archives)',
     'paper': '1975 (the division into two branches)',
     'resolution': '1975 is the Acts’ assent; both branches were established by statute on 31 December 1976. The LDB keeps its 1973 start; the LCLB is now dated 31 December 1976.'},
    {'subject_id': 'bc-hydro', 'field': 'established', 'atlas': '30 March 1962, with the 1963 court ruling and the 1964 reconstitution',
     'paper': '1962, as a merger', 'resolution': 'No change; the paper simplifies.'},
    {'subject_id': ICBC, 'field': 'name', 'atlas': 'Automobile Insurance Non-Discrimination Act (S.B.C. 1979, c. 3)',
     'paper': '“Insurance Non-Discrimination Act”', 'resolution': 'The credited chapter’s title is used.'},
]

LEADS = [
    'Transit in BC: governance and major development timelines (LLBC, 2007) https://digitalcollections.llbc.leg.bc.ca/handle/123456789/322238 - the same series, for BC Transit, the UTA and TransLink.',
    'The Site C Dam: historic overview and key issues (LLBC, 2008) https://digitalcollections.llbc.leg.bc.ca/handle/123456789/323136 - for the 1981-83 BCUC hearings.',
    'The Crown Corporation Reporting Act (S.B.C. 1977, c. 49): its assent and the committee’s appointment day; its repeal’s day (S.B.C. 1985, c. 11).',
    'The Motor Vehicle Branch: when its functions passed to ICBC after the 1996 announcement, and its parent ministry.',
    'The Gaming Policy Secretariat, BC Gaming Commission and Gaming Audit and Investigation Office: their starts, and the day each was folded into GPEB; GPEB’s own start.',
    'BC Hydro’s Accenture agreement (2003): the services’ transfer day and the agreement’s end; Alcan’s 1990 contract: its parties and end.',
    'The Insurance Corporation of British Columbia Act’s proclamation (1973), still not found.',
]

# Entries the atlas already held on the same subject, kind and date (or at a finer precision): not
# repeated as events; the paper is a further, secondary witness to each.
CORROBORATES = [
    {'held': 'atlas:pacific-great-eastern-railway incorporated 27 Feb. 1912', 'paper': 'p. 3, entry 1912'},
    {'held': 'atlas:ferries-blackball-1961 (acquisition, 1961)', 'paper': 'p. 7, entry 1961; credits the Province, 16 Nov. 1961, p. 1'},
    {'held': 'BC Rail renamed, 30 March / 1 April 1972', 'paper': 'p. 3, entry 1972; credits the British Columbia Railway Act, S.B.C. 1972, c. 8'},
    {'held': 'BC Rail passenger service ends, 31 Oct. 2002', 'paper': 'p. 3, entry 2002'},
    {'held': 'BC Power Commission, Electric Power Act 1945', 'paper': 'p. 5, entry 1945'},
    {'held': 'BC Electric shares vested in the Crown, 1 Aug. 1961', 'paper': 'p. 5, entry 1961'},
    {'held': 'BC Hydro and Power Authority Act, 1962', 'paper': 'p. 5, entry 1962'},
    {'held': 'atlas:hydro-power-smart-1989', 'paper': 'p. 6, entry 1989'},
    {'held': 'British Columbia Ferry Corporation established 1 Jan. 1977', 'paper': 'p. 7, entry 1977'},
    {'held': 'Coastal Ferry Act and the coastal ferry services contract from 1 April 2003 (links-2026-11-28.json)', 'paper': 'p. 8, entry 2003'},
    {'held': 'Insurance Corporation of British Columbia Act, assented 18 April 1973', 'paper': 'p. 9, entry 1973'},
    {'held': 'Liquor Control Board, Government Liquor Act 1921 and first stores 15 June 1921', 'paper': 'p. 11, entry 1921'},
    {'held': 'BCLC incorporated 25 Oct. 1984', 'paper': 'p. 13, entry 1984; credits the B.C. Gazette 1984, Vol. 2, p. 1441'},
]

# ── Links ────────────────────────────────────────────────────────────────────────────────────────

def paper_evidence(page, quote, locator_extra=''):
    return {'kind': 'report', 'title': PAPER_TITLE, 'url': PAPER_URL,
            'locator': f'p. {page} (PDF p. {page + 1}){locator_extra}', 'quote': quote, 'observedOn': '2008-05'}


LINKS = [
    {
        'id': 'bcuc-regulates-bc-hydro',
        'type': 'regulates',
        'from': 'bc-utilities-commission',
        'to': 'bc-hydro',
        'start': '1980-09-11',
        'startMeaning': 'the day the Utilities Commission Act came into force, bringing BC Hydro under general utility regulation (atlas:power-steamship-bcuc-regulates-hydro-1980)',
        'terms': 'The Commission regulates BC Hydro’s rates and major projects as a public utility, subject to government directions and exemptions; before 1980 Cabinet approved Hydro’s rates. Its first major review of a Hydro project was the Site C hearings of 1981-83.',
        'evidence': [
            {'kind': 'report', 'title': 'Province of British Columbia, Integrated Electricity Planning Review: Regulatory approach for BC Hydro',
             'url': 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/electricity-alternative-energy/electricity/iepr/iepr_regulatory_approach_for_bc_hydro.pdf',
             'locator': 'Regulatory approach for BC Hydro', 'note': 'From a research summary supplied on 2026-11-12, citing this source.'},
            paper_evidence(5, 'The BC Utilities Commission (BCUC) begins holding public hearings on Hydro’s proposed Site C project for the Peace River.', ', entries 1981 and 1983'),
        ],
    },
    {
        'id': 'bcuc-regulates-icbc-basic-insurance',
        'type': 'regulates',
        'from': 'bc-utilities-commission',
        'to': 'icbc',
        'start': '2003-08-12',
        'startMeaning': 'the day the Insurance Corporation Amendment Act, 2003 was brought into force (in part) by OIC 0805/2003',
        'terms': 'The Commission sets ICBC’s rates for basic (universal compulsory) automobile insurance, applying the Utilities Commission Act as modified by the Insurance Corporation Act; ICBC is not a public utility, and the Commission does not set rates for optional insurance. Its first decision set the rates for 2004.',
        'evidence': [
            {'kind': 'report', 'title': 'BC Utilities Commission, Decision on ICBC’s 2004 Revenue Requirements Application (12 November 2003)',
             'url': 'https://www.ordersdecisions.bcuc.com/bcuc/decisions/en/111674/1/document.do',
             'locator': 'Section 1.3, printed p. 3 (PDF p. 6)',
             'quote': 'The Insurance Corporation Amendment Act, 2003, S.B.C 2003, c. 35 (“Act”) passed Third Reading on May 29, 2003 and was brought into force by Order in Council No. 0805 on August 12, 2003.',
             'observedOn': '2003-11-12'},
            paper_evidence(10, 'The Insurance Corporation Amendment Act stipulates that auto insurance premiums be set by the BC Utilities Commission.', ', entry 2003'),
        ],
    },
    {
        'id': 'bcrc-leases-railway-to-cn',
        'type': 'leases_property_to',
        'from': 'bc-railway-company',
        'to': {'name': 'Canadian National Railway Company (CN)'},
        'start': '2004-07-14',
        'startMeaning': 'the day the BC Rail/CN transaction closed (atlas:bcrail-cn-lease-2004)',
        'terms': 'CN bought the shares of BC Rail Ltd. and the BC Rail Partnership interests and assumed the Revitalization Agreement: a long-term lease of the railbed and track infrastructure, for an initial 60 years with renewal provisions. The Province, through the British Columbia Railway Company, keeps ownership of the rail bed and line; managing the lease became the company’s prime mandate.',
        'evidence': [
            {'kind': 'financial_statement', 'title': 'British Columbia Public Accounts 2004/05',
             'url': 'https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/government-finances/public-accounts/2004-05/public-accounts-2004-05.pdf',
             'locator': 'Printed p. 66, note 33, Significant Events: British Columbia Railway Company (BCRC) Operations', 'observedOn': '2005-03-31'},
            paper_evidence(4, 'CN takes over BC Rail under a long-term lease agreement with the provincial government, with the government maintaining ownership of the rail bed and rail line.', ', entry 2004; crediting BC Rail’s Annual Service Plan 2007-2009, p. i'),
        ],
    },
    {
        'id': 'bc-hydro-buys-service-from-accenture',
        'type': 'buys_service_from',
        'from': 'bc-hydro',
        'to': {'name': 'Accenture'},
        'start': '2003-04-01',
        'startMeaning': 'the day Accenture Business Services of British Columbia took over the services (BC Hydro’s 2004/05 service plan); the agreement was announced on 28 February 2003',
        'lastSeen': '2018',
        'terms': 'A ten-year, $1.45 billion agreement under which Accenture took over BC Hydro’s customer services, information technology, human resources, computer services, financial systems, building and office services and purchasing; about 1,600 employees transferred. The outsourced services and their employees came back to BC Hydro on 1 May 2018 (a BC Hydro-MoveUP letter of understanding), which does not show that every Accenture contract ended that day, so no end is drawn.',
        'evidence': [paper_evidence(6, 'Accenture signs a 10-year deal to take over Hydro’s customer services, information technology, human resources, computer services, financial systems, building and office services and purchasing functions.', ', entry 2003; crediting BC Hydro’s release of 28 Feb. 2003'),
                     {'kind': 'service_plan', 'title': 'BC Hydro Service Plan 2004/05-2006/07', 'url': 'https://www.bcbudget.gov.bc.ca/2004/sp/crownagency/bchydro.pdf',
                      'locator': 'Relationship Development, Accenture Business Services of B.C.', 'quote': 'In early 2003 BC Hydro signed a 10-year, $1.45 billion agreement and on April 1, 2003, Accenture Business Services of British Columbia (ABSBC) assumed responsibility for a number of BC Hydro’s back-office functions', 'observedOn': '2004'},
                     {'kind': 'agreement', 'title': 'BC Hydro-MoveUP Letter of Understanding, December 2018', 'url': 'https://moveuptogether.ca/wp-content/uploads/2019/01/Repatriation-BCH-MU-LOU-Dec-20-18.pdf',
                      'locator': 'First page, background paragraph B', 'note': 'Research package of 29 Nov 2026, record ROOT-023: repatriation of the services and employees on 1 May 2018.', 'observedOn': '2018-05-01'}],
    },
    {
        'id': 'alcan-contracts-with-bc-hydro',
        'type': 'contracts_with',
        'from': {'name': 'Alcan'},
        'to': 'bc-hydro',
        'start': '1995',
        'startMeaning': 'the year the contract’s deliveries began, as the paper gives it; it was signed in 1990',
        'lastSeen': '1995',
        'terms': 'A 20-year contract, signed in 1990, for the sale of electricity beginning in 1995. Drawn for 1995 only: its parties’ later arrangements and its end are not traced here.',
        'evidence': [paper_evidence(6, 'Alcan signs a 20-year contract with BC Hydro for the sale of electricity, beginning in 1995.', ', entry 1990; crediting BCUC, Kemano Completion Project Review (1994), p. 16')],
    },
    {
        'id': 'province-member-of-wclf',
        'type': 'member_of',
        'from': 'province',
        'to': WCLF,
        'start': '1974',
        'startMeaning': 'the year British Columbia joined Alberta, Saskatchewan and Manitoba to create the Foundation',
        'end': '1985-04-01',
        'endMeaning': 'British Columbia’s withdrawal, when BCLC began running the province’s lotteries',
        'terms': 'One of the four provinces whose Foundation held lotteries across the West until British Columbia left to run its own.',
        'evidence': [paper_evidence(13, 'British Columbia joins with Alberta, Saskatchewan and Manitoba to create the Western Canada Lottery Foundation, with a mandate to hold lotteries in the four provinces.', ', entries 1974 and 1984; crediting the Sun, 21 March 1974, and the Times-Colonist, 13 Oct. 1984 (“B.C. severs lottery ties on April 1”)')],
    },
]

# ── Bodies ───────────────────────────────────────────────────────────────────────────────────────

BODIES = [
    {
        'id': COMMITTEE_77,
        'name': 'Select Standing Committee on Crown Corporations',
        'shortName': 'Committee on Crown Corporations',
        'kind': 'committee',
        'established': '1977',
        'establishedMeaning': 'the year the statute providing for the committee was passed (cited in the locator); its assent and the committee’s appointment day are not given',
        'establishedSource': PAPER_URL,
        'establishedLocator': f'{PAPER_SHORT}, p. 15, entry 1977; crediting Crown Corporations Reporting Act, S.B.C. 1977, c. 49, and Hansard, 25 Aug. 1977',
        'ended': '1985',
        'endedMeaning': 'the year the Crown Corporation Reporting Act was repealed (Legislative Assembly Miscellaneous Amendments Act, S.B.C. 1985, c. 11); the day is not given',
        'becameId': None,
        'predecessorIds': [],
        'responsible': [],
        'description': 'A committee of the Legislative Assembly with its own staff, set up under the Crown Corporation Reporting Act of 1977 to inquire into the management and operation of ICBC, BC Hydro, BC Rail, BC Ferries and the Housing Corporation of BC. Its inquiries reported on Hydro’s transit business (1978) and Columbia projects (1979), B.C. Ferries (1981), the railway (1982) and ICBC (1983). Its staff were removed in 1983 and the Act was repealed in 1985.',
        'source': PAPER_URL,
    },
    {
        'id': COMMITTEE_01,
        'name': 'Select Standing Committee on Crown Corporations',
        'shortName': 'Committee on Crown Corporations',
        'kind': 'committee',
        'established': '2001',
        'establishedMeaning': 'appointed by the Assembly to review the annual reports and service plans of Crown corporations',
        'establishedSource': PAPER_URL,
        'establishedLocator': f'{PAPER_SHORT}, p. 16, entry 2001; crediting the Committee’s Report for the Second Session of the Thirty-Seventh Parliament (2002)',
        'ended': None,
        'endStatus': 'untraced',
        'attestations': [
            {'date': '2002', 'source': PAPER_URL, 'locator': 'Its Report for the Second Session of the Thirty-Seventh Parliament (2002), as the paper credits it (sources, p. 29)'},
            {'date': '2007-02-02', 'source': 'https://www.leg.bc.ca/content/legacy/Web/cmt/38thParl/session-2/cc/reports/Rpt-CC-38-2-2Feb2007.htm',
             'locator': 'Report of the Select Standing Committee on Crown Corporations, 2nd Session, 38th Parliament, 2 February 2007', 'scope': 'a report of the committee'},
        ],
        'becameId': None,
        'predecessorIds': [],
        'responsible': [],
        'description': 'A select standing committee appointed by the Legislative Assembly, from 2001, to review the annual reports and service plans of the province’s Crown corporations under the budget accountability legislation. A different body from the statutory committee of 1977-1985. When it was last appointed is not traced here.',
        'source': PAPER_URL,
    },
    {
        'id': WCLF,
        'name': 'Western Canada Lottery Foundation',
        'shortName': 'WCLF',
        'kind': 'independent',
        'established': '1974',
        'establishedMeaning': 'created by British Columbia, Alberta, Saskatchewan and Manitoba to hold lotteries in the four provinces',
        'establishedSource': PAPER_URL,
        'establishedLocator': f'{PAPER_SHORT}, p. 13, entry 1974; crediting the Sun, 21 March 1974, p. 11, and BCLC’s 2004/2005 Annual Report, p. 4',
        'ended': '1985-04-01',
        'endedMeaning': 'drawn until British Columbia left it, when BCLC took over the province’s lotteries; the Foundation itself continued for the other provinces, so this is not its dissolution',
        'becameId': None,
        'predecessorIds': [],
        'serviceSuccessorIds': ['bc-lottery-corporation'],
        'responsible': [],
        'description': 'An interprovincial foundation that ran lotteries in the four western provinces from 1974. British Columbia was a member, not its owner, and is drawn as one (the Province’s membership is a link); it left on 1 April 1985 to run its own lotteries through BCLC. The Foundation went on for the other provinces.',
        'source': PAPER_URL,
    },
]

# ── Office holders: the Liquor Control Board's sole commissioners ────────────────────────────────

LCB_OFFICE = {
    'id': LCB,
    'title': 'Liquor Control Board (sole commissioner)',
    'established': '1932',
    'holders': [
        {'name': 'W.F. Kennedy', 'from': '1932', 'to': '1951', 'acting': False, 'source': PAPER_URL,
         'note': f'{PAPER_SHORT}, p. 11, entries 1932 and 1951; crediting the Sun, 26 Feb. 1932, and the Province, 11 Aug. 1951 (Kennedy’s death)'},
        {'name': 'Donald McGugan', 'from': '1951', 'to': '1969', 'acting': False, 'source': PAPER_URL,
         'note': f'{PAPER_SHORT}, p. 11, entry 1951; crediting the Sun, 17 Aug. 1951 (appointment) and 1 April 1969 (end of term)'},
    ],
}

# ── Sub-agency research: patches and gone bodies ─────────────────────────────────────────────────

PAPER_CLAIM = lambda date, precision, meaning, locator: {
    'date': date, 'precision': precision, 'meaning': meaning, 'evidence': 'secondary',
    'source': PAPER_URL, 'source_id': 'llbc-crown-timelines-2008', 'locator': locator, 'checked': CHECKED}

REVIEW = {'checked': CHECKED, 'scope': 'LLBC Timelines of Major B.C. Crown Corporations (2008); see research/reviews/llbc-crown-timelines-2026-11-29/',
          'by': 'Claude (integration of the paper)', 'full_history_complete': False}


def gone(id, name, kind, description, first, note, parents=(), last=None, short=None):
    record = {
        'id': id, 'name': name, 'kind': kind, 'parent_today': None, 'parent_today_name': None,
        'official_url': None, 'source_today': None, 'description': description,
        'held': {'established': None, 'events_on_file': []},
        'established': None, 'ended': None, 'end_status': 'occurred_date_unknown',
        'first_observed': first, 'last_observed': last or first,
        'names': [], 'parents': list(parents), 'relations': [], 'research_events': [], 'date_claims': [],
        'legal_basis': None, 'evidence_status': 'documented_partial', 'note': note, 'review': REVIEW,
    }
    if short:
        record['shortName'] = short
    return record


GONE = [
    gone('gaming-policy-secretariat', 'Gaming Policy Secretariat', 'office',
         'One of the five agencies responsible for gaming that the government announced in 2001 would be consolidated into BCLC and the Gaming Policy and Enforcement Branch.',
         PAPER_CLAIM('2001', 'year', 'Named among the five gaming agencies to be consolidated; a sighting, not its start', f'{PAPER_SHORT}, p. 13, entry 2001; crediting BCLC, Annual Report 2001/2002, p. 10'),
         'Its start, parent and the day it was folded into GPEB are not given.'),
    gone('bc-gaming-commission', 'BC Gaming Commission', 'tribunal',
         'One of the five agencies responsible for gaming that the government announced in 2001 would be consolidated into BCLC and the Gaming Policy and Enforcement Branch.',
         PAPER_CLAIM('2001', 'year', 'Named among the five gaming agencies to be consolidated; a sighting, not its start', f'{PAPER_SHORT}, p. 13, entry 2001; crediting BCLC, Annual Report 2001/2002, p. 10'),
         'Its start, parent and the day it was folded into GPEB are not given.'),
    gone('gaming-audit-and-investigation-office', 'Gaming Audit and Investigation Office', 'office',
         'One of the five agencies responsible for gaming that the government announced in 2001 would be consolidated into BCLC and the Gaming Policy and Enforcement Branch.',
         PAPER_CLAIM('2001', 'year', 'Named among the five gaming agencies to be consolidated; a sighting, not its start', f'{PAPER_SHORT}, p. 13, entry 2001; crediting BCLC, Annual Report 2001/2002, p. 10'),
         'Its start, parent and the day it was folded into GPEB are not given.', short='GAIO'),
    gone('motor-vehicle-branch', 'Motor Vehicle Branch', 'division',
         'The provincial branch for driver and vehicle licensing, whose amalgamation with ICBC the government announced in 1996.',
         PAPER_CLAIM('1996', 'year', 'Named in the announcement of its amalgamation with ICBC; a sighting, not its start', f'{PAPER_SHORT}, p. 9, entry 1996; crediting Glenn Bohn, “ICBC, motor vehicle branch to amalgamate,” Vancouver Sun, 5 March 1996, p. B1'),
         'Its start, its ministries and the day its functions passed to ICBC are not given here (WANTED.md E12).'),
    gone('catamaran-ferries-international', 'Catamaran Ferries International Inc.', 'subsidiary',
         'The company that built the three PacifiCat fast ferries; in March 2000 the Province announced its assets would be disposed of.',
         PAPER_CLAIM('2000-03-13', 'day', 'Named in the Province’s announcement that its assets were to be disposed of; a sighting, not its start', f'{PAPER_SHORT}, p. 7, entry 2000; crediting BC Ferry Corp., news release dated 13 March 2000 (“… PacifiCats up for sale and CFI’s assets to be disposed”)'),
         'Described as BC Ferries’ wholly owned subsidiary by a trade report (the parent row below, a lead from the 2026-11-14 subsidiary audit); its incorporation and wind-up days are not given.',
         parents=[{'ministry_as_printed': 'British Columbia Ferry Corporation', 'relation': 'subsidiary_of', 'observed_on': '2000',
                   'coverage': 'observation_only', 'evidence': 'secondary', 'source': 'https://www.marinelink.com/amp/news/maritime/catamaran-ferries-international',
                   'locator': 'MarineLink news item on Catamaran Ferries International: BC Ferries’ wholly owned subsidiary that built the PacifiCats', 'checked': CHECKED}],
         short='CFI'),
]


def patch_sub_agencies(data):
    by_id = {record['id']: record for record in data['records']}

    cas = by_id['crown-agencies-secretariat']
    cas['established'] = PAPER_CLAIM('1992', 'year',
        'Established as the Crown Corporations Secretariat, to advise the ministers responsible for each Crown corporation and the Cabinet Committee on Crown Corporations',
        f'{PAPER_SHORT}, p. 15, entry 1992; crediting Ministry of Finance and Corporate Relations, Crown Corporations Secretariat: Annual Report, April 1, 1992 to March 31, 1993, p. 1')
    names = [row for row in cas['names'] if row.get('source_id') != 'llbc-crown-timelines-2008']
    cas['names'] = [
        {'name': 'Crown Corporations Secretariat', 'from': '1992', 'to': '2001-12', 'from_precision': 'year', 'to_precision': 'month',
         'source': PAPER_URL, 'source_id': 'llbc-crown-timelines-2008', 'coverage': 'documented_period',
         'locator': f'{PAPER_SHORT}, pp. 15-16, entries 1992 and 2002: established under this name in 1992; “the renamed Crown Agencies Secretariat” by its 2002 service plan, and the new name in use by its December 2001 Guidelines. The rename’s day is not given: December 2001 is the latest it can have been.',
         'checked': CHECKED},
        {'name': 'Crown Agencies Secretariat', 'observed_on': '2001-12', 'coverage': 'observation_only', 'evidence': 'secondary',
         'source': PAPER_URL, 'source_id': 'llbc-crown-timelines-2008',
         'locator': f'{PAPER_SHORT}, sources p. 29: Crown Agencies Secretariat, Guidelines for Government Organizations Service Plans (December 2001)', 'checked': CHECKED},
    ] + names
    parents = [row for row in cas['parents'] if row.get('source_id') != 'llbc-crown-timelines-2008']
    cas['parents'] = [
        {'ministry_as_printed': 'Ministry of Finance and Corporate Relations', 'relation': 'part_of', 'observed_on': '1993',
         'coverage': 'observation_only', 'evidence': 'secondary', 'source': PAPER_URL, 'source_id': 'llbc-crown-timelines-2008',
         'locator': f'{PAPER_SHORT}, sources p. 28: its first annual report (1 April 1992 to 31 March 1993) was issued under the Ministry of Finance and Corporate Relations', 'checked': CHECKED},
    ] + parents
    marker = ' LLBC 2008 paper (29 Nov 2026):'
    if marker not in cas['note']:
        cas['note'] += marker + ' established 1992 as the Crown Corporations Secretariat; renamed by December 2001. Sources are the Secretariat’s own publications as the paper credits them.'

    lclb = by_id['liquor-and-cannabis-regulation-branch']
    lclb['established'] = {
        'date': '1976-12-31', 'precision': 'day',
        'meaning': 'Established by section 2(1) of the Liquor Control and Licensing Act (S.B.C. 1975, c. 38) when the Act came into force',
        'evidence': 'order_in_council', 'source': 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3490_1976',
        'source_id': 'oic-3490-1976',
        'locator': 'OIC 3490/1976 (approved 2 December 1976): proclamation bringing the Act into force on 31 December 1976, except ss. 31, 35, 38(1), 61 and 63(2)(b)-(c); Act s. 2(1): “There is hereby established in the department of the minister a Liquor Control and Licensing Branch.” (https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1305767717, PDF p. 3)',
        'checked': CHECKED}
    if not any(row.get('source_id') == 'oic-3490-1976' for row in lclb['names']):
        lclb['names'].insert(0, {'name': 'Liquor Control and Licensing Branch', 'from': '1976-12-31', 'to': '2018-07-05',
            'from_precision': 'day', 'to_precision': 'day', 'source': 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3490_1976',
            'source_id': 'oic-3490-1976', 'coverage': 'documented_period',
            'locator': 'Named by the Act, s. 2(1), in force 31 December 1976 (OIC 3490/1976); renamed the Liquor and Cannabis Regulation Branch by 5 July 2018 (news release 2018AG0053-001343), the latest day the rename can have been',
            'checked': CHECKED})
    marker = ' Established 31 December 1976'
    if marker not in lclb['note']:
        lclb['note'] += marker + ' by s. 2(1) of the 1975 Act on its coming into force (OIC 3490/1976), read in the order and the Act on 29 Nov 2026. The LLBC 2008 paper dates the split into two branches to 1975, the Acts’ assent.'
    lclb['evidence_status'] = 'documented_partial'

    powerex = by_id['powerex']
    if not any(row.get('source_id') == 'llbc-crown-timelines-2008' for row in powerex['parents']):
        powerex['parents'].append({'ministry_as_printed': 'BC Hydro', 'relation': 'subsidiary_of', 'observed_on': '1995',
            'coverage': 'observation_only', 'evidence': 'secondary', 'source': PAPER_URL, 'source_id': 'llbc-crown-timelines-2008',
            'locator': f'{PAPER_SHORT}, p. 6, entry 1995: Hydro restructures around three business units “and two subsidiaries, Powerex and B.C. Hydro International Ltd.”; crediting BC Hydro, 1995 Annual Report, p. 1',
            'checked': CHECKED})

    # Added once: the research package of 29 Nov 2026 (research/reviews/research-package-2026-11-29)
    # later dates Catamaran Ferries' incorporation and dissolution on these records, so they are not
    # overwritten on a re-run.
    gone_ids = {record['id'] for record in data['gone']}
    for record in GONE:
        if record['id'] not in gone_ids:
            data['gone'].append(record)


def write(path, value, newline=True):
    """Each file keeps its own formatting: two-space indent, UTF-8, and a final newline unless it had none."""
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + ('\n' if newline else ''), encoding='utf-8')


def main():
    write(RESEARCH / 'atlas/events-llbc-crown-timelines-2008.json', {
        'metadata': {
            'title': 'Timelines of Major B.C. Crown Corporations (LLBC, 2008) — events for the atlas',
            'source': {'url': PAPER_URL, 'title': PAPER_TITLE, 'kind': 'secondary_compilation',
                       'retrieved': CHECKED, 'raw_copy': 'supplied by the user (LLBC download, 30 pp.); not committed'},
            'method': 'Every entry about a body the atlas draws, or one added for it, is kept with the paper’s printed page and the source the paper credits. Dates keep the precision of the paper’s own text; a credited newspaper’s date is a report date and stays in the locator, except where the credited item is the announcement itself (a body’s own news release), which dates the announcement. Entries the atlas already holds on the same day are not repeated. Two claims were read in primary sources and cite them. Nothing here moves a held date.',
            'entries_in_source': 132,
            'events_kept': len(events),
            'integration': 'research/reviews/llbc-crown-timelines-2026-11-29/README.md',
            'corroborates': CORROBORATES,
        },
        'conflicts': CONFLICTS,
        'leads': LEADS,
        'events': events,
    })
    write(RESEARCH / 'history/links-llbc-crown-timelines-2026-11-29.json', {
        'schema_version': 'body-links/1',
        'about': 'Relationships the LLBC Crown corporation timelines (2008) record, with BCUC’s 2003 ICBC decision and the 2004/05 Public Accounts. See links-2026-11-28.json for the rules.',
        'checked': CHECKED,
        'sources_reviewed': [PAPER_TITLE, 'BC Utilities Commission, Decision on ICBC’s 2004 Revenue Requirements Application (12 November 2003), section 1.3',
                             'British Columbia Public Accounts 2004/05, note 33 (as held for atlas:bcrail-cn-lease-2004)'],
        'links': LINKS,
    })
    write(RESEARCH / 'history/bodies-llbc-crown-timelines-2026-11-29.json', {
        'note': 'Bodies the LLBC Crown corporation timelines (2008) show standing that the atlas did not draw: the two Select Standing Committees on Crown Corporations (kind "committee", drawn in the Legislative sector beside the officers, appointed by the Assembly) and the Western Canada Lottery Foundation, drawn outside government while British Columbia was a member. Events are in atlas/events-llbc-crown-timelines-2008.json.',
        'records': BODIES,
    })

    holders_path = RESEARCH / 'history/holders.json'
    holders = json.loads(holders_path.read_text(encoding='utf-8'))
    holders['offices'] = [office for office in holders['offices'] if office['id'] != LCB] + [LCB_OFFICE]
    write(holders_path, holders, newline=False)

    subs_path = RESEARCH / 'history/sub-agencies-researched.json'
    subs = json.loads(subs_path.read_text(encoding='utf-8'))
    patch_sub_agencies(subs)
    write(subs_path, subs)

    bodies_path = RESEARCH / 'history/bodies.json'
    bodies = json.loads(bodies_path.read_text(encoding='utf-8'))
    bodies['gaps'] = [gap.replace(' Western Canada Lottery Foundation (interprovincial),', '') for gap in bodies['gaps']]
    write(bodies_path, bodies)

    print(f'{len(events)} events, {len(LINKS)} links, {len(BODIES)} bodies, {len(GONE)} gone sub-agencies, {len(CONFLICTS)} conflicts')


if __name__ == '__main__':
    main()
