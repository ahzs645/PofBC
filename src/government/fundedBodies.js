// Organizations the Province pays tens or hundreds of millions of dollars, to fund research or to pay
// out its programs, that are neither ministries nor Crown corporations, are not in its reporting
// entity, and publish no named salary list. They were found among the largest payees in the
// Province's Government Transfers (BC Data Catalogue) that the site did not hold, and checked on
// 4 December 2026 against their own statements, BC Registries (OrgBook BC), Corporations Canada, BC
// Laws and the CRA's List of charities. What each discloses of its pay is in payTotals.js; what the
// Province paid it, in the money data built from the same transfers.
//
// These are catalogue records, like the rest of relatedBodies.js: never drawn as members of the
// provincial executive. A date is said only where a source gives the day.

export const FUNDED_BODIES_CHECKED = '2026-12-04'

const source = (title, url) => ({ title, url })
const link = (id, label, description, extra = {}) => ({ id, label, description, ...extra })
const orgbook = (id, name) => source(`BC Registries (OrgBook BC): ${name}, ${id}`, `https://orgbook.gov.bc.ca/entity/${id}`)
const federal = (number, name, corpId) => source(`Corporations Canada: ${name}, corporation ${number}`, `https://ised-isde.canada.ca/cc/lgcy/fdrlCrpDtls.html?corpId=${corpId}`)
export const TRANSFERS = source('Province of BC, CRF Detailed Schedules of Payments: Government Transfers (BC Data Catalogue)', 'https://catalogue.data.gov.bc.ca/dataset/903c41c4-09c7-4af9-a43c-af3b6ff5c705')
const body = (record) => ({ salaryEmployers: [], relationships: [], checked: FUNDED_BODIES_CHECKED, ...record, sources: [...record.sources, TRANSFERS] })

const MSFHR = 'https://www.healthresearchbc.ca/wp-content/uploads/'
const NRT_ACT = source('New Relationship Trust Act, SBC 2006, c. 6', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/06006_01')

export const FUNDED_RELATED_BODIES = [
  body({
    id: 'michael-smith-health-research-bc', name: 'Michael Smith Health Research BC', shortName: 'Health Research BC',
    aliases: ['Michael Smith Foundation for Health Research', 'Smith Foundation for Health Research, Michael', 'MSFHR', 'MSHRBC', 'S0042815'],
    kind: 'research-funder', officialUrl: 'https://healthresearchbc.ca/',
    description: 'British Columbia’s health research funding agency: a society and registered charity that runs peer-reviewed grant programs for scholars, research trainees, health professional investigators and partnerships. Its statements say it is funded primarily by the Province.',
    historyNote: 'The Michael Smith Foundation for Health Research was registered as a society on 7 March 2001. When the British Columbia Health Research Foundation was dissolved under the Health Research Act (No. 2), 2002, its assets passed to the Michael Smith Foundation. On 1 October 2021 the BC Academic Health Science Network transferred its assets and liabilities to the foundation, which has since worked as Michael Smith Health Research BC. Its largest provincial grant, $116,560,000, was received on 23 March 2022 to be committed by 31 March 2025; the Province’s transfer lists show nothing paid to it in the three years after.',
    sources: [
      source('Michael Smith Health Research BC, financial statements, year ended 31 March 2026 (note 1)', `${MSFHR}2026/07/2026-03-31-Health-Research-BC_Financial_Statements.pdf`),
      source('Health Research BC, audited financial statements, year ended 31 March 2022 (note 1)', `${MSFHR}2025/10/Health-Research-BC-FY2022-audited-financials.pdf`),
      orgbook('S0042815', 'Michael Smith Foundation for Health Research'),
      source('Health Research BC, one year on: combining MSFHR and the BC Academic Health Science Network', 'https://healthresearchbc.ca/?p=21656')
    ],
    relationships: [
      link('bc-health-research-foundation', 'British Columbia Health Research Foundation', 'Predecessor: its assets passed to the Michael Smith Foundation when it was dissolved in 2002', { year: 2002, period: '2002' }),
      link('rural-health-services-research-network-bc', 'Rural Health Services Research Network of BC', 'Funded its predecessor, the BC Rural and Remote Health Research Network, from 2005 to 2010', { period: '2005–2010', source: source('Michael Smith Health Research BC, BC Rural and Remote Health Research Network award', 'https://www.healthresearchbc.ca/award/bc-rural-and-remote-health-research-network/') })
    ]
  }),
  body({
    id: 'genome-british-columbia', name: 'Genome British Columbia', shortName: 'Genome BC', aliases: ['Genome BC', '379413-0', 'XS0043724'],
    kind: 'research-funder', officialUrl: 'https://www.genomebc.ca/',
    description: 'A not-for-profit corporation that co-funds and manages genomics research and its commercialization in British Columbia, often with Genome Canada, across health, agriculture, aquaculture, the environment and forestry. It also lends to early-stage companies.',
    historyNote: 'Incorporated on 31 July 2000 under the Canada Corporations Act and continued under the Canada Not-for-profit Corporations Act on 18 September 2013. In the year ended 31 March 2026 it recorded $32.5 million from the Province, none the year before: $17.5 million received on 28 April 2025 for its 2023–2026 plan and $15 million received on 24 April 2026 for its 2026–2029 plan. Of $85 million received under its 2015–2020 agreements, it intends to repay $10.8 million if its investments succeed.',
    sources: [
      source('Genome British Columbia, Annual Report 2025–2026 (audited statements, notes 1, 3, 9 and 11)', 'https://www.genomebc.ca/wp-content/uploads/2026/09/GenomeBC-Annual-Report-2025-2026-digital-links.pdf'),
      source('Genome British Columbia, Annual Report 2024–2025 (note 3)', 'https://www.genomebc.ca/wp-content/uploads/2025/08/GBC-2024-2025_Annual-Report-digital.pdf'),
      federal('379413-0', 'Genome British Columbia', '3794130')
    ]
  }),
  body({
    id: 'mitacs', name: 'Mitacs Inc.', shortName: 'Mitacs', aliases: ['Mitacs', 'The Mathematics of Information Technology and Complex Systems Inc.', '402231-9'],
    kind: 'research-funder', officialUrl: 'https://www.mitacs.ca/',
    description: 'A national not-for-profit, with its registered office in Vancouver, that runs research internship and training programs linking companies and other organizations with universities. Federal and provincial government contracts were about 59 per cent of its revenue in the year ended 31 March 2026.',
    historyNote: 'Registered federally from 7 March 2002 as The Mathematics of Information Technology and Complex Systems Inc., renamed Mitacs Inc. on 3 March 2011, and continued under the Canada Not-for-profit Corporations Act on 19 June 2013. Its statements give provincial funding only for all provinces together ($50.6 million in the year ended 31 March 2026), so British Columbia’s share is not stated there; the Province’s transfer lists show its own payments, $50 million of them in 2022/23.',
    sources: [
      source('Mitacs Inc., financial statements, year ended 31 March 2026 (notes 1, 2 and 9)', 'https://www.mitacs.ca/wp-content/uploads/2026/07/2025-26_Financial-Report_EN.pdf'),
      federal('402231-9', 'Mitacs Inc.', '4022319')
    ]
  }),
  body({
    id: 'fraser-basin-council', name: 'Fraser Basin Council Society', shortName: 'Fraser Basin Council', aliases: ['Fraser Basin Council', 'FBC', 'S0036983'],
    kind: 'program-delivery-society', officialUrl: 'https://www.fraserbasin.bc.ca/',
    description: 'A charitable non-profit society that brings together federal, provincial, local and First Nations governments, the private sector and civil society to advance sustainability in British Columbia. It also manages provincial programs, among them CleanBC’s electric-vehicle charging incentives.',
    historyNote: 'Registered as a society on 3 June 1997 and a registered charity from 1998. Three of its 38 directors are named by the provincial government. Its largest provincial payments have come from the energy ministry: $52.3 million in 2022/23.',
    sources: [
      orgbook('S0036983', 'Fraser Basin Council Society'),
      source('Fraser Basin Council, Our history', 'https://www.fraserbasin.bc.ca/about-us/our-history/'),
      source('Fraser Basin Council, Annual Highlights 2024–25', 'https://www.fraserbasin.bc.ca/_Library/Annual_Highlights/FBC_AnnualHighlights_2024-25_web.pdf')
    ]
  }),
  body({
    id: 'new-relationship-trust', name: 'New Relationship Trust', shortName: 'New Relationship Trust', aliases: ['NRT'],
    kind: 'statutory-trust', officialUrl: 'https://newrelationshiptrust.ca/',
    description: 'A not-for-profit corporation created by the New Relationship Trust Act to fund First Nations’ capacity in governance, leadership, institutions and human resources. Its Act says it is not an agent of the government nor a government corporation.',
    historyNote: 'The Act came into force on 31 March 2006 with a one-time $100 million provincial grant. Three of its seven directors are appointed by the First Nations organizations named in the Act, two by the First Nations Leadership Council and two by the Lieutenant Governor in Council. In 2023/24 the Province paid it about $406.5 million; its statements hold most provincial money as deferred contributions, spent as its programs incur costs ($412.4 million at 31 March 2024).',
    sources: [
      NRT_ACT,
      source('New Relationship Trust Act, Table of Legislative Changes', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/e2tlc06006'),
      source('New Relationship Trust, Financial Report 2025–26 (audited statements)', 'https://newrelationshiptrust.ca/wp-content/uploads/2026/10/NRT-2025_26-Financial-Report.pdf'),
      source('New Relationship Trust, Financial Report 2023–24 (note 7)', 'https://newrelationshiptrust.ca/wp-content/uploads/2024/09/NRT-2023_24-Financial-Report-Web-REV.pdf')
    ]
  }),
  body({
    id: 'investment-agriculture-foundation', name: 'B.C. Investment Agriculture Foundation', shortName: 'Investment Agriculture Foundation',
    aliases: ['Investment Agriculture Foundation of British Columbia', 'Investment Agriculture Foundation', 'IAF', 'IAFBC', 'S0036049'],
    kind: 'grant-making-society', officialUrl: 'https://iafbc.ca/',
    description: 'A society that delivers agriculture and food programs on behalf of the provincial and federal governments, investing, managing and paying out their program funds. It says it has committed more than $370 million to the sector since 1996.',
    historyNote: 'Incorporated under the Society Act in October 1996 (BC Registries gives 30 October; its statements, 31 October) and transitioned to the Societies Act on 1 October 2018. The Province’s transfer lists show $206.4 million paid to it in 2023/24; its own statements show $85.9 million of government contributions received that year, provincial and federal together, and do not explain the difference.',
    sources: [
      source('B.C. Investment Agriculture Foundation, Annual Report 2025/26 (audited statements, note 1)', 'https://iafbc.ca/wp-content/uploads/2026/09/IAF_Annual-Report-2025-26.pdf'),
      source('B.C. Investment Agriculture Foundation, Annual Report 2023/24 (note 5)', 'https://bciaf.ca/wp-content/uploads/2026/07/IAF-Annual-Report-2023-24.pdf'),
      orgbook('S0036049', 'B.C. Investment Agriculture Foundation')
    ]
  }),
  body({
    id: 'community-action-initiative', name: 'Community Action Initiative Society of BC', shortName: 'Community Action Initiative',
    aliases: ['Community Action Initiative', 'CAI', 'S0072588'],
    kind: 'grant-making-society', officialUrl: 'https://caibc.ca/',
    description: 'A non-profit that funds and builds capacity for community-based mental health and substance use supports across British Columbia. Its statements say it was established through a grant from the Province and depends on provincial funding.',
    historyNote: 'Incorporated as a society on 17 January 2020. Its work is older than the society: the Canadian Mental Health Association’s BC Division was its fiscal agent until 28 July 2024, when the society became the employer of its staff. Ministry of Health grants were $11.0 million of its $11.8 million in grants in the year ended 31 March 2026.',
    sources: [
      source('Community Action Initiative, financial statements, year ended 31 March 2026 (notes 1, 5 and 7)', 'https://caibc.ca/wp-content/uploads/2026/10/Financialstatement2026.pdf'),
      orgbook('S0072588', 'Community Action Initiative Society of BC')
    ]
  }),
  body({
    id: 'quantum-algorithms-institute', name: 'Quantum Algorithms Institute', shortName: 'Quantum Algorithms Institute',
    aliases: ['QAI', 'L’Institut d’Algorithmes Quantique', "Quantum Algorithms Institute / L'Institut d'Algorithmes Quantique", '1198360-1'],
    kind: 'research-institute', officialUrl: 'https://www.qai.ca/',
    description: 'A not-for-profit in Surrey that works with universities, companies and government to build British Columbia’s quantum computing sector and turn quantum research into applications. The Province budgeted up to $17 million over five years to start it.',
    historyNote: 'Incorporated on 30 March 2020 under the Canada Not-for-profit Corporations Act and registered in British Columbia on 23 July 2020. It files its financial statements with Corporations Canada but does not publish them.',
    sources: [
      federal('1198360-1', 'Quantum Algorithms Institute', '11983601'),
      source('Province of BC, Quantum Algorithms Institute announced, 2 October 2019', 'https://news.gov.bc.ca/releases/2019PREM0111-001892'),
      source('Quantum Algorithms Institute, Who we are', 'https://www.qai.ca/who-we-are')
    ]
  }),
  body({
    id: 'viasport-bc', name: 'viaSport British Columbia Society', shortName: 'viaSport', aliases: ['viaSport', 'viaSport BC', 'BC Sport Agency Society', 'S0057765'],
    kind: 'grant-making-society', officialUrl: 'https://viasport.ca/',
    description: 'An independent not-for-profit that administers the Province’s sport grant programs and works on strategies to grow amateur sport participation. It is a legacy of the 2010 Olympic and Paralympic Winter Games.',
    historyNote: 'Incorporated on 24 January 2011 as BC Sport Agency Society and renamed viaSport British Columbia Society on 22 March 2013. In the year ended 31 March 2026 it put 89.5 per cent of its provincial funding into restricted funds for grants and the rest into operations.',
    sources: [
      source('viaSport British Columbia Society, financial statements, year ended 31 March 2026 (notes 1, 2 and 7)', 'https://viasport.ca/wp-content/uploads/2026/07/Signed-2026-03-31-viaSport-British-Columbia-Society-FS-AR.pdf'),
      orgbook('S0057765', 'viaSport British Columbia Society'),
      source('viaSport, About', 'https://viasport.ca/about')
    ]
  }),
  body({
    id: 'bc-parks-foundation', name: 'BC Parks Foundation', shortName: 'BC Parks Foundation', aliases: ['BCPF', 'British Columbia Parks Foundation', 'S0066829'],
    kind: 'charitable-foundation', officialUrl: 'https://bcparksfoundation.ca/',
    description: 'The independent registered charity that is BC Parks’ official charitable partner. It protects land, funds stewardship and programs, and manages the BC Conservation Fund for First Nations-led or supported conservation.',
    historyNote: 'Incorporated as a society on 1 February 2017 with a $10 million provincial grant; the Province gave another $10 million on 1 June 2023. In 2023/24 the Province paid it $250 million through the Ministry of Water, Land and Resource Stewardship, the amount its strategic plan gives as the Province’s share of the BC Conservation Fund. Its charity return held most of it as deferred revenue ($315.5 million at 31 March 2024).',
    sources: [
      orgbook('S0066829', 'BC Parks Foundation'),
      source('Province of BC, Province strengthens parks protection, nature conservation, 1 June 2023', 'https://news.gov.bc.ca/releases/2023ENV0036-000857'),
      source('Province of BC, Province launches made-in-B.C. conservation tool, 26 October 2023', 'https://news.gov.bc.ca/releases/2023FOR0061-001662'),
      source('BC Parks Foundation, Strategic Plan 2024–2030 (BC Conservation Fund)', 'https://cdn.sanity.io/files/p3hjnjl0/production/b3c0319368ef7e549c4f3510e25b211e4957214d.pdf'),
      source('BC Parks Foundation, FAQ', 'https://bcparksfoundation.ca/faq/')
    ]
  })
]
