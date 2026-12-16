// The Association of British Columbia Forest Professionals (Forest Professionals BC), read from its own
// ABCFP Historical Summary and checked against the statutes BC Laws holds. The summary is the
// association's account of itself; where an Act or a later source says something different, both are
// kept and the difference is said (research/history/forest-professionals-bc/README.md).
//
// Everything here is a plain record with a source and a page, so the same shapes can carry the
// history of any other self-regulating profession: names, the chain of Acts, a themed timeline, the
// people the summary names, membership counts and member ballots. Links point at the government
// nodes, related bodies and Act pages that already exist, so each item opens where it connects.

export const FPBC_ID = 'forest-professionals-bc'

const SUMMARY_URL = 'https://www.fpbc.ca/wp-content/uploads/2022/10/ABCFP_Historical_Summary.pdf'
const HSTATS = 'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/'
const STATREG = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/'
const OIC = 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/'

/** The summary at one of its pages; the PDF's page numbers are the ones its footers print. */
export const summaryPage = (page) => ({ title: `ABCFP Historical Summary, p. ${page}`, url: `${SUMMARY_URL}#page=${page}`, page })

export const FPBC_SOURCES = {
  summary: { title: 'Association of BC Forest Professionals, ABCFP Historical Summary (PDF created June 9, 2015)', url: SUMMARY_URL },
  act1947: { title: 'British Columbia Foresters Act, S.B.C. 1947, c. 37', url: HSTATS + '347400131' },
  act1955: { title: 'British Columbia Foresters Act Amendment Act, 1955, S.B.C. 1955, c. 26', url: HSTATS + '532484622' },
  rs1960: { title: 'British Columbia Foresters Act, R.S.B.C. 1960, c. 37', url: HSTATS + '255091659' },
  act1970: { title: 'British Columbia Professional Foresters Act, S.B.C. 1970, c. 4', url: HSTATS + '1231031622' },
  rs1979: { title: 'Foresters Act, R.S.B.C. 1979, c. 141', url: HSTATS + '557676447' },
  act1993: { title: 'Foresters Amendment Act, 1993, S.B.C. 1993, c. 17', url: HSTATS + '873263078' },
  rs1996: { title: 'Foresters Act, R.S.B.C. 1996, c. 162, historical table', url: STATREG + 'ht16200' },
  rs1996Changes: { title: 'Foresters Act, R.S.B.C. 1996, c. 162, table of legislative changes', url: STATREG + 'tlc96162' },
  act2003: { title: 'Foresters Act, S.B.C. 2003, c. 19, as enacted', url: HSTATS + '967988738' },
  act2003Changes: { title: 'Foresters Act, S.B.C. 2003, c. 19, table of legislative changes (1997–2004)', url: STATREG + 'tlc03019' },
  act2003Repeal: { title: 'Foresters Act, S.B.C. 2003, c. 19, table of legislative changes (3rd edition)', url: STATREG + 'e3tlc03019' },
  act2003PointInTime: { title: 'Foresters Act, S.B.C. 2003, c. 19, point in time', url: STATREG + '03019_pit' },
  pga: { title: 'Professional Governance Act, S.B.C. 2018, c. 47', url: STATREG + '18047' },
  pgaChanges: { title: 'Professional Governance Act, table of legislative changes (3rd edition)', url: STATREG + 'e3tlc18047' },
  regulation: { title: 'Forest Professionals Regulation, B.C. Reg. 15/2021', url: STATREG + '15_2021' },
  oic1994: { title: 'Order in Council 127/1994, bringing the Foresters Amendment Act, 1993 into force (approved and ordered January 27, 1994)', url: OIC + '0127_1994' },
  oic2019: { title: 'Orders in Council 250 and 253/2019 (Resumé, vol. 46, no. 20)', url: OIC + '2019resume20' },
  oic2017: { title: 'Order in Council 213/2017 (Resumé 2017, no. 28)', url: OIC + '2017resume28' },
  oic2022: { title: 'Order in Council 658/2022 (Resumé 2022, no. 49)', url: OIC + '2022resume49' },
  oic2024: { title: 'Order in Council 68/2024 (Resumé, vol. 51, no. 7)', url: OIC + '2024resume7' },
  ombudsperson: { title: 'BC Ombudsperson, 2020/21 Authority Statistics, p. 7', url: 'https://bcombudsperson.ca/wp-content/uploads/2025/08/Authority-Statistics-2021.pdf#page=7' },
  about: { title: 'Forest Professionals BC — About FPBC', url: 'https://www.fpbc.ca/about-fpbc/' },
  pgaPage: { title: 'Forest Professionals BC — Professional Governance Act', url: 'https://www.fpbc.ca/about-fpbc/governance/professional-governance-act/' },
  news: { title: 'Forest Professionals BC — News centre', url: 'https://www.fpbc.ca/public-interest/news-centre/' },
  contact: { title: 'Forest Professionals BC — Contact', url: 'https://www.fpbc.ca/contact/' },
  annual2003: { title: 'Association of BC Forest Professionals, 2003 Annual Report, p. 7 (PDF created February 17, 2004)', url: 'https://www.fpbc.ca/wp-content/uploads/2022/10/FPBC-AR_2003.pdf#page=7' },
  magazineWinter2023: { title: 'BC Forest Professional, Winter 2023, p. 7, CEO’s column', url: 'https://www.fpbc.ca/wp-content/uploads/2023/01/2023-BCFP-Winter.pdf#page=7' },
  agm2023: { title: 'Minutes of the 75th Annual General Meeting, February 8, 2023 (approved by council May 5, 2023), p. 2', url: 'https://www.fpbc.ca/wp-content/uploads/2023/05/2023-05-05-FPBC-75th-AGM-Minutes-Approved-by-Council.pdf#page=2' },
  magazineSpring2023: { title: 'BC Forest Professional, Spring 2023, pp. 7–8 (PDF created March 30, 2023)', url: 'https://www.fpbc.ca/wp-content/uploads/2023/04/2023-BCFP-Spring.pdf#page=7' },
  bylaws2023: { title: 'Superintendent of Professional Governance, bylaws of Forest Professionals BC in force June 5, 2023 (s. 38 declaration of June 2, 2023)', url: 'https://professionalgovernancebc.ca/app/uploads/sites/498/2023/06/Bylaw-s.38-Declaration-by-Superintendent-and-Bylaws-FPBC-2023-06-02.pdf' },
  annual2023: { title: 'Forest Professionals BC, 2023 Annual Report, p. 28', url: 'https://www.fpbc.ca/wp-content/uploads/2024/02/2023-FPBC-Annual-Report-final-w.pdf#page=28' }
}

const S = FPBC_SOURCES
const gov = (node, year) => ({ view: 'government', node, year })
const act = (instrument) => ({ view: 'government', instrument })
const related = (node) => ({ view: 'government', mode: 'related', node })
const assembly = (year) => gov('legislative-assembly', year)

/** Where each item opens: a government node in a year, a related body or an Act's page. */
export const FPBC_PLACES = {
  forestService: (year) => ({ label: 'BC Forest Service', to: gov('sub-bc-forest-service', year) }),
  lands: (year) => ({ label: 'Department of Lands', to: gov('department-of-lands-1908', year) }),
  landsAndForests: (year) => ({ label: 'Department of Lands and Forests', to: gov('department-of-lands-and-forests-1945', year) }),
  forests1976: (year) => ({ label: 'Ministry of Forests', to: gov('ministry-of-forests-1976', year) }),
  forests1988: (year) => ({ label: 'Ministry of Forests', to: gov('ministry-of-forests-1988', year) }),
  environment: (year) => ({ label: 'Ministry of Environment, Lands and Parks', to: gov('ministry-of-environment-lands-and-parks-1991', year) }),
  attorneyGeneral: (year) => ({ label: 'Ministry of Attorney General', to: gov('ministry-of-attorney-general-2017', year) }),
  postSecondary: (year) => ({ label: 'Ministry of Post-Secondary Education and Future Skills', to: gov('ministry-of-post-secondary-education-and-future-skills-2022', year) }),
  assembly: (year) => ({ label: `Legislative Assembly, ${year}`, to: assembly(year) }),
  ubc: { label: 'University of British Columbia', to: related('university-of-british-columbia') },
  ombudsperson: (year) => ({ label: 'Ombudsperson', to: gov('ombudsperson', year) })
}
const P = FPBC_PLACES

// ── Names ────────────────────────────────────────────────────────────────────────────────────────

/** Its legal names, each from the Act that gave it, and the business name it now uses. */
export const FPBC_NAMES = [
  { name: 'Association of British Columbia Foresters', from: '1947-04-03', to: '1970-04-03', basis: 'Incorporated by s. 3(1) of the British Columbia Foresters Act, assented to April 3, 1947.', source: S.act1947 },
  { name: 'Association of British Columbia Professional Foresters', short: 'ABCPF', from: '1970-04-03', to: '2003-11-05', basis: 'Section 3(1) of the British Columbia Professional Foresters Act continued the association under this name. The Act was assented to on April 3, 1970 and has no commencement section.', source: S.act1970 },
  { name: 'Association of British Columbia Forest Professionals', short: 'ABCFP', from: '2003-11-05', to: null, basis: 'Section 35 of the Foresters Act, 2003 amended s. 3(1), in force November 5, 2003 by B.C. Reg. 389/2003. The summary dates the change to December 2003. The name continued under s. 84(5) of the Professional Governance Act in 2021.', source: S.act2003Changes },
  { name: 'Forest Professionals British Columbia', short: 'FPBC', business: true, from: null, to: null, seen: '2023-03-30', basis: 'A business name. FPBC states it is “the business name for the Association of BC Forest Professionals”. The CEO’s column in the Winter 2023 magazine said the association would “drop the word ‘association’” and take this name in 2023. The CEO explained the change at the annual general meeting on February 8, 2023. The Spring 2023 magazine (March 30, 2023) uses the name and reports that the new website completed “one of the largest steps” of the rebrand. The bylaws in force June 5, 2023 define the name. No record gives the day the name was adopted.', source: S.magazineSpring2023 }
]

// ── Legislation ──────────────────────────────────────────────────────────────────────────────────

/**
 * Every Act that constituted, continued, renamed or revised the association, in order. `instrument`
 * opens the Act's page in the legislation catalogue, where BC Laws' record of the ministers charged
 * with administering it is shown. `summaryPage` is where the association's own history mentions it.
 */
export const FPBC_LEGISLATION = [
  {
    id: 'act-1947', title: 'British Columbia Foresters Act', citation: 'S.B.C. 1947, c. 37', instrument: 'act-british-columbia-foresters-act',
    assented: '1947-04-03', inForce: '1947-04-03', role: 'Incorporated the association',
    effect: 'Section 3(1) constituted ten named foresters, each in practice for at least fifteen years, as the Association of British Columbia Foresters. Section 4 placed its head office in Vancouver. Section 15 reserved the title “forester” to registered members. Sections 5 and 6 created the council and a board of five examiners, two appointed by the Lieutenant Governor in Council.',
    source: S.act1947, summaryPage: 3, legislature: 1947
  },
  {
    id: 'act-1955', title: 'British Columbia Foresters Act Amendment Act, 1955', citation: 'S.B.C. 1955, c. 26', assented: '1955-03-15', inForce: '1955-03-15',
    role: 'Gave the council its bylaw powers',
    effect: 'Gave the association perpetual succession and a corporate seal. Let the council make bylaws on admission, discipline, fees and meetings. Each bylaw needed a two-thirds vote of members, was filed with the Provincial Secretary and could be disallowed by the Lieutenant Governor in Council within sixty days. It amends the Act as R.S.B.C. 1948, c. 127.',
    source: S.act1955, summaryPage: 5, legislature: 1955
  },
  { id: 'rs-1960', title: 'British Columbia Foresters Act', citation: 'R.S.B.C. 1960, c. 37', revision: true, role: 'Statute revision', effect: 'The 1960 revision of the statutes. The 1970 Act repealed this chapter.', source: S.rs1960 },
  {
    id: 'act-1970', title: 'British Columbia Professional Foresters Act', citation: 'S.B.C. 1970, c. 4', instrument: 'act-british-columbia-professional-foresters-act',
    assented: '1970-04-03', inForce: '1970-04-03', role: 'Continued and renamed the association',
    effect: 'Section 3(1) continued the association as the Association of British Columbia Professional Foresters. Section 13(6) reserved the title “Registered Professional Forester” and the abbreviation R.P.F. Section 14 required at least two Lieutenant Governor in Council appointees on the board of examiners. Section 27 repealed the 1960 Act.',
    source: S.act1970, summaryPage: 6, legislature: 1970
  },
  { id: 'rs-1979', title: 'Foresters Act', citation: 'R.S.B.C. 1979, c. 141', revision: true, role: 'Statute revision', effect: 'The 1979 revision gave the Act its short title, Foresters Act.', source: S.rs1979 },
  {
    id: 'act-1993', title: 'Foresters Amendment Act, 1993', citation: 'S.B.C. 1993, c. 17', assented: '1993-06-18', inForce: null,
    inForceNote: 'Section 12 brings the Act into force by regulation. Order in Council 127/1994, approved and ordered on January 27, 1994, brought the whole Act into force “by this regulation”. The order names no day and carries no B.C. Reg. number, so the day the Act took effect is not settled. The summary says it was proclaimed in January 1994.',
    commencementSource: S.oic1994,
    role: 'Reserved the practice, added lay councillors',
    effect: 'Redefined the practice of professional forestry and, in s. 21, made it an offence to practise without registration or a permit. Section 5(1) let the Lieutenant Governor in Council appoint up to two lay councillors. The first two were named in 1995.',
    source: S.act1993, summaryPage: 12, legislature: 1993
  },
  { id: 'rs-1996', title: 'Foresters Act', citation: 'R.S.B.C. 1996, c. 162', revision: true, role: 'Statute revision', repealed: '2003-06-20', effect: 'The 1996 revision. Section 34 of the 2003 Act repealed it, in force June 20, 2003 (B.C. Reg. 239/2003).', source: S.rs1996Changes },
  {
    id: 'act-2003', title: 'Foresters Act', citation: 'S.B.C. 2003, c. 19', instrument: 'act-foresters-act',
    assented: '2003-04-10', inForce: '2003-06-20', repealed: '2021-02-05', role: 'Brought in forest technologists; renamed the association',
    effect: 'In force June 20, 2003 by B.C. Reg. 239/2003. Section 3(1) continued the association and its members now included registered forest technologists (RFT). Section 35 renamed it the Association of British Columbia Forest Professionals, in force November 5, 2003 by B.C. Reg. 389/2003. The summary lists three changes: more matters left to bylaws, fee increases needing a majority rather than two-thirds, and no government power to disallow ratified bylaws.',
    source: S.act2003Changes, summaryPage: 15, legislature: 2003
  },
  {
    id: 'pga', title: 'Professional Governance Act', citation: 'S.B.C. 2018, c. 47', instrument: 'act-professional-governance-act',
    assented: '2018-11-27', inForce: '2021-02-05', role: 'Continued it as a regulatory body under a common Act',
    effect: 'The first provisions came into force on June 1, 2019 (OIC 250/2019). Section 142 amended the Foresters Act’s stewardship duty on December 1, 2019. On February 5, 2021 (B.C. Reg. 11/2021), s. 84(5) continued the association as a regulatory body, s. 134 repealed the Foresters Act and the Forest Professionals Regulation took effect. The same Act governs the agrologists, applied science technologists, applied biologists, and engineers and geoscientists. It also created the Office of the Superintendent of Professional Governance.',
    source: S.pgaChanges, legislature: 2018
  }
]

/** Who BC Laws lists as administering the Acts it now stands on (Acts and Ministers’ Responsibilities). */
export const FPBC_ADMINISTRATION = [
  { act: 'Foresters Act', from: null, fromNote: 'By Dec 2015', to: '2017-07-18', place: { label: 'Ministry of Forests, Lands and Natural Resource Operations', to: gov('ministry-of-forests-lands-and-natural-resource-operations-2011', 2016) }, source: { title: 'BC Laws, Acts and Ministers’ Responsibilities', url: 'https://www.bclaws.gov.bc.ca/civix/content/amr/amr/?xsl=/templates/browse.xsl' } },
  { act: 'Foresters Act', from: '2017-07-18', to: '2019-06-01', place: { label: 'Ministry of Forests, Lands, Natural Resource Operations and Rural Development', to: gov('ministry-of-forests-lands-natural-resource-operations-and-rural-development-2017', 2018) }, source: S.oic2017 },
  { act: 'Foresters Act', from: '2019-06-01', to: '2021-02-05', place: P.attorneyGeneral(2020), source: S.oic2019, note: 'Removed from the listing in July 2021, after its repeal (OIC 482/2021).' },
  { act: 'Professional Governance Act', from: '2019-06-01', to: '2022-12-07', place: P.attorneyGeneral(2020), source: S.oic2019 },
  { act: 'Professional Governance Act', from: '2022-12-07', to: null, place: P.postSecondary(2024), source: S.oic2022 }
]

// ── People ───────────────────────────────────────────────────────────────────────────────────────

/**
 * The first council, as s. 3(1) of the 1947 Act names it and as the summary gives their posts. The Act
 * is the authority for names and towns; the summary adds employers. Where they differ, `actReads` says so.
 */
export const FPBC_FIRST_COUNCIL = [
  { name: 'Frederick D. Mulholland', place: 'Victoria', post: 'BC Forest Service', forestService: true, note: 'President at the first annual general meeting, January 8, 1949.' },
  { name: 'Chauncey Donald Orchard', place: 'Victoria', post: 'Chief Forester, BC Forest Service', forestService: true, note: 'With Mulholland, pressed for the forest policy review that became the Sloan Royal Commission.' },
  { name: 'John E. Liersch', place: 'Vancouver', post: 'Forestry Manager, Aero Timber Products' },
  { name: 'Roscoe M. Brown', place: 'Vancouver', post: 'President, Canadian Society of Forest Engineers; Superintendent, Western Forest Products Laboratory' },
  { name: 'Leonard R. Andrews', place: 'Vancouver', post: 'Secretary Manager, BC Lumber Manufacturers Association' },
  { name: 'John D. Gilmour', place: 'Vancouver', post: 'Forester, H.R. MacMillan Export Co.', actReads: 'The summary prints “John D. Bilmour”. The Act reads Gilmour.' },
  { name: 'Hugh John Hodgins', place: 'Vancouver', post: 'Forester, Pacific Mills Ltd.' },
  { name: 'Elwyn Emmerson Gregg', place: 'Vancouver', post: 'Chairman, Victoria Section, Canadian Society of Forest Engineers; BC Forest Service', forestService: true, actReads: 'The summary places him in Victoria. The Act gives Vancouver.' },
  { name: 'Marcus W. Gormely', place: 'Nelson', post: 'Assistant District Forester, BC Forest Service', forestService: true, actReads: 'The summary prints “Marc W. Gormely”.' },
  { name: 'Hector A. Richmond', place: 'Victoria', post: 'Entomologist, Dominion Forest Service' }
].map((member) => ({ ...member, source: S.act1947, page: 4 }))

/**
 * Staff and office holders in the order the summary names them. Dates are as precise as the summary
 * gives them; `period` is its own wording where it gives no year.
 */
export const FPBC_OFFICE_HOLDERS = [
  { office: 'Registrar', name: 'Malcolm F. Knapp, RPF', from: '1947-04-14', to: '1972', note: 'Appointed at the council’s first meeting. Returning officer until his death in 1989.', page: 4 },
  { office: 'Registrar', name: 'Tony Douglas', from: '1972', to: '1974', page: 6 },
  { office: 'Registrar', name: 'Max MacLaggin, RPF', from: '1974', to: null, period: 'several months', page: 6 },
  { office: 'Registrar', name: 'Cedric Walker, RPF', from: '1974', to: '1980', note: 'The post became full-time.', page: 6 },
  { office: 'Registrar, then registrar/manager', name: 'Alan Furniss, RPF', from: '1980', to: null, period: 'until he resigned in the late 1980s', page: 8 },
  { office: 'Assistant to the registrar', name: 'Carole Holbek, RPF', from: null, to: null, period: 'mid-1980s, about one year', page: 9 },
  { office: 'Assistant to the registrar', name: 'Carmen Wheatley, RPF', from: null, to: null, period: 'mid-1980s, about one year', page: 9 },
  { office: 'Assistant to the registrar, then registrar', name: 'Candace Laird, RPF', from: '1986', to: null, period: 'promoted to registrar in the late 1980s', page: 9 },
  { office: 'Executive director', name: 'Ron Bronstein, RPF', from: null, to: null, period: 'first executive director, late 1980s', page: 10 },
  { office: 'Executive director', name: 'Bruce Devitt, RPF', from: null, to: '1995', period: 'early 1990s to 1995', page: 11 },
  { office: 'Registrar', name: 'David L. Wright, LLB', from: null, to: '1995', period: 'early 1990s to 1995', page: 11 },
  { office: 'Manager, forestry', name: 'Dan Jepsen, RPF', from: null, to: '1995', period: 'early 1990s, a new position', page: 11 },
  { office: 'Executive director', name: 'Van Scoffield, RPF', from: '1995', to: null, page: 13 },
  { office: 'Registrar', name: 'Jerome Marburg, LLB', from: '1995', to: null, page: 13 },
  { office: 'Manager, forestry', name: 'Dwight Yochim, RPF', from: '1995', to: null, page: 13 },
  { office: 'Chief executive officer and registrar', name: 'Christine Gelowitz, RPF', from: null, to: null, seen: '2025-10-27', note: 'Named in FPBC news releases of October 27, 2025 and September 14, 2026.', source: S.news }
].map((holder) => ({ ...holder, source: holder.source ?? summaryPage(holder.page) }))

/** Members the Province appointed to the council or board, as lay members. */
export const FPBC_LAY_APPOINTMENTS = [
  { names: ['Norma Wilson', 'Tim Toman'], year: '1995', authority: 'Foresters Act, R.S.B.C. 1979, c. 141, s. 5(1), as amended in 1993', note: 'The first lay council members appointed by the provincial government.', source: summaryPage(13) },
  { names: ['David Paul Morel (reappointed, to January 15, 2026)', 'Ian Winston Miles (to June 30, 2026)', 'Margaret Anne Lanthier (to June 30, 2026)'], year: '2024-02', authority: 'Professional Governance Act, s. 27', note: 'OIC 68/2024, made under the Ministry of Post-Secondary Education and Future Skills.', place: P.postSecondary(2024), source: S.oic2024 }
]

// ── Members and ballots ──────────────────────────────────────────────────────────────────────────

/** Membership counts the summary gives, each at the year it names. */
export const FPBC_MEMBERSHIP = [
  { year: 1949, members: 128, page: 5 },
  { year: 1959, members: 327, page: 5 },
  { year: 1979, members: 1372, page: 7, note: 'end of the 1970s' },
  { year: 1989, members: 2583, page: 11, note: 'end of the 1980s' },
  { year: 1999, members: 3948, page: 14, note: 'end of the 1990s' }
].map((row) => ({ ...row, source: summaryPage(row.page) }))

/** Votes the members held, with the result the summary records. */
export const FPBC_BALLOTS = [
  { date: '1954', question: 'Remain a registering body only, avoiding issues that divided members', result: 'decided', page: 5 },
  { date: '1970s', question: 'Hire a full-time public relations person', result: 'not approved', page: 6 },
  { date: '1970s', question: 'Broaden membership to include forest technicians', result: 'defeated', page: 7 },
  { date: '1970s', question: 'Raise dues to fund a managing director', result: 'narrowly defeated', page: 7 },
  { date: '1990-11', question: 'Accept the five-year strategic plan', result: 'approved', share: 81, page: 11 },
  { date: '1990-11', question: 'Accept a major dues increase', result: 'approved', share: 74, page: 11 },
  { date: '1991', question: 'Replace the Code of Ethics', result: 'approved', share: 93.6, page: 11 },
  { date: 'early 1990s', question: 'Increase membership fees', result: 'defeated', page: 12 },
  { date: '1993-11', question: 'Increase membership fees (second ballot)', result: 'approved', page: 12 },
  { date: '1997', question: 'Adopt a new discipline bylaw', result: 'approved', share: 84, page: 12 },
  { date: '2001', question: 'Raise fees by $50 for the next plateau initiative', result: 'defeated', page: 14 }
].map((row) => ({ ...row, source: summaryPage(row.page) }))

// ── Timeline ─────────────────────────────────────────────────────────────────────────────────────

/** The themes the timeline is filtered by. */
export const FPBC_THEMES = {
  law: 'Legislation',
  inquiry: 'Royal commissions and reviews',
  governance: 'Governance and staff',
  standards: 'Practice, ethics and discipline',
  policy: 'Forest policy and advocacy',
  public: 'Public communication',
  education: 'Education and accreditation',
  partners: 'Other organizations'
}

const item = (date, precision, theme, title, text, page, links = [], extra = {}) => ({ date, precision, theme, title, text, source: summaryPage(page), links, ...extra })

/**
 * The summary, read into dated items. `precision` says how far the summary dates it: day, month, year,
 * or decade (the summary's own period: "early 1970s"). `check` records what another source says
 * where it confirms or corrects the summary.
 */
export const FPBC_TIMELINE = [
  item('1910', 'year', 'inquiry', 'Fulton Royal Commission', 'The summary counts the Fulton Royal Commission among the two inquiries that started the profession. It promoted a strong Forest Act and staff for regional forestry offices.', 3,
    [P.lands(1910)], { check: 'The summary calls it the Fulton Royal Commission of 1912. The commission was appointed on July 9, 1909 and reported on November 15, 1910. The Forest Act that followed was assented to on February 27, 1912.' }),
  item('1912-02-27', 'day', 'law', 'Forest Act creates the Forest Branch', 'The Forest Act, which the Fulton commission had recommended, created the Forest Branch of the Department of Lands. It later became the BC Forest Service, the first employer of most of BC’s foresters.', 3,
    [P.forestService(1913), { label: 'Forest Act', to: act('act-forest-act') }]),
  item('1918', 'year', 'inquiry', 'Whitford and Craig recommend a forestry college', 'The summary credits the Whitford and Craig Royal Commission of 1918 with promoting a College of Forestry at the University of British Columbia.', 3, [P.ubc]),
  item('1943-12-31', 'day', 'inquiry', 'Sloan Royal Commission appointed', 'Government foresters C.D. Orchard and F.D. Mulholland pressed for a forest policy overhaul. The government commissioned Gordon Sloan to review the state of BC’s forests. Sloan concluded that the need for “better forestry practices and statutory recognition of the profession of forestry” was “abundantly clear.”', 3,
    [P.lands(1944)], { check: 'The appointment date is from the BC Forest Service timeline already in the atlas. The summary says “late 1943”.' }),
  item('1945', 'year', 'law', 'First draft bill circulated', 'A first draft bill to put foresters on the same professional footing as engineers was circulated.', 3),
  item('1947-04-03', 'day', 'law', 'British Columbia Foresters Act assented', 'The Legislature gave the Act royal assent. The debate covered public and private ownership of forest land and sustained yield management. The Act named the first council of ten.', 3,
    [P.assembly(1947), { label: 'British Columbia Foresters Act', to: act('act-british-columbia-foresters-act') }], { check: 'Confirmed by the Act’s assent line, April 3, 1947.' }),
  item('1947-04-14', 'day', 'governance', 'First council meeting', 'The council met for the first time and appointed Malcolm F. Knapp, RPF, as the first registrar.', 4),
  item('1949-01-08', 'day', 'governance', 'First annual general meeting', 'President F.D. Mulholland, RPF: “being a free people we formed our own association.” It was to maintain “high standards and professional freedom in the practice of forestry in British Columbia.”', 4),
  item('1950', 'decade', 'standards', 'First Code of Ethics; board of examiners', 'Council set entrance procedures, grandfathered non-university graduates, set life membership and a syllabus for pupils, and approved the first Code of Ethics. A board of examiners was set up to assess applications.', 5),
  item('1954', 'year', 'governance', 'A registering body only', 'Divisions between public and private foresters led to a decision that the association remain a registering body only.', 5),
  item('1955', 'year', 'inquiry', 'First major brief, to the second Sloan Royal Commission', 'The Act and bylaws were amended and the association presented its first major brief to the second Sloan Royal Commission.', 5,
    [P.landsAndForests(1956)], { check: 'The amendment is S.B.C. 1955, c. 26, assented to March 15, 1955. The second commission was appointed on January 7, 1955.' }),
  item('1957', 'year', 'education', 'Sopron forestry faculty joins UBC', 'The forestry faculty and students of the University of Sopron, Hungary, in exile, became an affiliate of the University of British Columbia, bringing European forestry knowledge and tradition to the profession.', 5, [P.ubc]),
  item('1970-04-03', 'day', 'law', 'British Columbia Professional Foresters Act', 'Government passed the revised Foresters Act and bylaws, adding one member to council. The association became the Association of British Columbia Professional Foresters and the title Registered Professional Forester (R.P.F.) was reserved.', 6,
    [P.assembly(1970), { label: 'British Columbia Professional Foresters Act', to: act('act-british-columbia-professional-foresters-act') }], { check: 'The summary gives no date. The Act was assented to on April 3, 1970.' }),
  item('1970', 'decade', 'public', 'Speakers’ bureau and regional coordinators', 'Members would not approve a full-time public relations person. Council started a speakers’ and writers’ bureau and regional public relations coordinators, the forerunners of the regional public affairs committees.', 6),
  item('1970', 'decade', 'standards', 'First Distinguished Forester Award', 'The first Distinguished Forester Award was presented to Dr. Allan Orr-Ewing.', 6),
  item('1975', 'decade', 'standards', 'Sponsoring foresters and the Professional Seal', 'The sponsoring forester concept was introduced. A committee examined use of the Professional Seal and standards of forest land management. A membership vote to admit forest technicians was defeated.', 6),
  item('1975', 'decade', 'public', '“Ask about the Forests”', 'With the Canadian Forestry Association, the association supplied newspaper copy under the heading “Ask about the Forests”. It also sponsored study tours to Scandinavia, Russia and New Zealand.', 7),
  item('1978', 'year', 'policy', 'Submissions on the new Forest Act', 'Much of council’s time went to submissions on the new Forest Act of 1978. The first Forest Memo went to all MLAs and MPs.', 7,
    [P.forests1976(1978), P.assembly(1978)]),
  item('1979', 'decade', 'education', 'Continuing education director at UBC', 'Partly through the association’s lobbying, UBC established a director for off-campus and continuing education in forestry.', 7, [P.ubc]),
  item('1980', 'decade', 'public', 'Ten regional public affairs committees', 'A network of ten regional public affairs committees (RPACs) was set up to advise the public and governments on forestry issues. By 1982, 43 committees and subcommittees had 266 known members.', 8),
  item('1980', 'decade', 'policy', 'The “green machine”', 'Industry, labour and resource groups joined to lobby government against loss of the forest land base and for steady silviculture funding.', 8),
  item('1980', 'decade', 'policy', 'RPF-only Ministry of Forests positions', 'The association persuaded government to designate certain Ministry of Forests staff positions as RPF only.', 8, [P.forests1976(1983)]),
  item('1980', 'decade', 'standards', 'Code of Ethics rewrite and Use of Seal Policy', 'A major rewrite of the Code of Ethics, the Use of Seal Policy and published procedures for complaints against members. The association published its history.', 8),
  item('1984', 'year', 'policy', 'Brief on land alienation for hydro dams', 'The brief was controversial and reopened debate on whether council could speak out on policy. A senior policy review committee now screens positions on controversial issues.', 8),
  item('1985', 'year', 'standards', 'Case 1985-02', 'Three members complained about forestry practices on a licence. Council said it had a mandate to investigate and discipline members, not company practices, which was the Ministry of Forests’ responsibility. It still commented on the practices.', 9, [P.forests1976(1985)]),
  item('1985', 'decade', 'public', 'ForesTrust', 'ForesTrust, a federally registered charity, was set up to fund the RPACs’ public education and later the scholarships.', 9),
  item('1987', 'year', 'policy', 'Land use strategy paper', 'The association led in developing a land use strategy paper for government and interested groups.', 10),
  item('1988', 'decade', 'governance', 'First executive director', 'The registrar/manager post became executive director and the assistant registrar became registrar. Candace Laird was promoted to registrar. Ron Bronstein was hired as the first executive director after Alan Furniss resigned. New portfolios covered critical issues and professional standards. A standing investigations committee handled discipline cases.', 10),
  item('1989', 'decade', 'standards', 'Seal audits of Ministry of Forests offices', 'The Use of Seal Policy was updated and six Ministry of Forests district offices were audited for compliance. Procedures for national accreditation of forestry schools were approved. The first five-year strategic plan was developed.', 11, [P.forests1988(1989)]),
  item('1990-11', 'month', 'governance', 'Five-year strategic plan approved', 'Members voted 81 per cent for the plan and 74 per cent for a major dues increase.', 11),
  item('1991', 'year', 'standards', 'New Code of Ethics', 'Members replaced the Code of Ethics with 93.6 per cent approval. It came with an interpretive guide. A PHSP task force advised RPFs who sign pre-harvest silviculture prescriptions.', 11),
  item('1993', 'year', 'partners', 'Memorandum with ASTTBC', 'A memorandum of understanding with the Applied Science Technologists and Technicians of BC set up a committee on special permits for its members.', 12),
  item('1993-06-18', 'day', 'law', 'Foresters Amendment Act, 1993', 'The amendment, which the summary calls Bill 34, strengthened foresters’ responsibilities for planning forest roads, harvesting and assessing environmental impacts. It let council delegate investigation and adjudication.', 12,
    [P.assembly(1993)], { check: 'Assented June 18, 1993 (S.B.C. 1993, c. 17). Order in Council 127/1994, approved and ordered January 27, 1994, brought it into force by regulation, which agrees with the summary’s January 1994.' }),
  item('1994', 'year', 'governance', 'Council becomes a board of directors', 'The council moved from a working committee to a managing board of directors.', 11),
  item('1994', 'decade', 'policy', 'Code of Forest Practice and land use', 'The critical issues portfolio responded to the Ministry of Forests’ Code of Forest Practice discussion paper, the Protected Areas Strategy, smoke management and freedom of information law. With 37 other groups the association agreed principles for a land and water use strategy.', 12, [P.forests1988(1994)]),
  item('1995', 'year', 'governance', 'First lay council members', 'The Province appointed two lay members to council, Norma Wilson and Tim Toman. Van Scoffield, RPF, became executive director and Jerome Marburg, LLB, registrar.', 13),
  item('1996', 'year', 'partners', 'Forest Engineering Institute of BC', 'A joint practices board with the Association of Professional Engineers and Geoscientists of BC drafted an agreement on forest roads. In 1996 it recommended the Forest Engineering Institute of BC.', 13),
  item('1996', 'decade', 'public', 'FORUM magazine', 'The Professional Forester magazine was relaunched as FORUM and mailed to universities, colleges, MLAs, MPs and every municipal and regional government in BC.', 13),
  item('1997', 'year', 'public', 'First website', 'The association launched its first website.', 13),
  item('1998', 'year', 'education', 'Professional accountability workshops', 'A training initiative with government and industry delivered 48 workshops to 2,329 members and others in 1998.', 13),
  item('1998', 'year', 'governance', 'Meetings on professional accountability', 'Council met the Council of Forest Industries and the Ministry of Forests’ operations and forestry division management teams about employers’ obligations under professional accountability.', 14, [P.forests1988(1998)]),
  item('1998', 'decade', 'public', 'Professional Foresters Network and first poll', 'The RPACs became the Professional Foresters Network. In the first Angus Reid poll, 42 per cent of 600 British Columbians knew what a professional forester was. Of those, 83 per cent believed RPFs were competent.', 14),
  item('1999', 'year', 'policy', 'Forest Policy Review campaign', 'The association pushed for an open review, high-level resource goals, stable research and inventory funding, and greater reliance on professional foresters.', 14, [P.forests1988(1999)]),
  item('2000-01', 'month', 'governance', 'Next plateau initiative', 'A review of goals for the next five to ten years. A discussion paper covered 24 areas of activity and 20 workshops were held. The $50 fee increase to fund it was defeated in 2001.', 14),
  item('2000', 'decade', 'partners', 'Professional reliance action team', 'Engineers and geoscientists, biologists, agrologists, the Ministry of Forests, the Ministry of Environment, Lands and Parks, the Council of Forest Industries and the BC Environmental Network Forest Caucus defined conditions for professional reliance under a results-based model.', 15,
    [P.forests1988(2000), P.environment(2000)]),
  item('2001', 'decade', 'standards', 'Practice advisory service and standards', 'A professional practice committee drafted standards on competence, independence, integrity, due diligence and stewardship. A confidential practice advisory service began for members facing ethical dilemmas.', 15),
  item('2001', 'year', 'standards', 'Discipline process review', 'A review recommended formal alternative dispute resolution and a complaint resolution committee.', 15),
  item('2003-04-10', 'day', 'law', 'Foresters Act, 2003', 'A new Act to support reliance on professionals. Forest technologists joined the association. New bylaws took effect.', 15,
    [P.assembly(2003), { label: 'Foresters Act', to: act('act-foresters-act') }], { check: 'The summary says it was passed in June 2003. It was assented on April 10, 2003 and came into force on June 20, 2003 (B.C. Reg. 239/2003).' }),
  item('2003-11-05', 'day', 'law', 'Association of BC Forest Professionals', 'The association took its new name because its members now included forest technologists. In late 2003, council approved the first practice guidelines for forest technologists.', 16,
    [{ label: 'Foresters Act', to: act('act-foresters-act') }], { check: 'The summary says December 2003. Section 35 of the Act made the change in law on November 5, 2003 (B.C. Reg. 389/2003).' }),
  item('2003-11', 'month', 'public', 'Blue and green logo', 'The new name needed a new identity. The association moved away from its stylized “RPF” logo to one that took in all membership classes. After a survey of members and ASTTBC forest technologists, and an online vote on the design, the new blue and green logo was approved in November 2003.', null,
    [], { source: S.annual2003 }),
  item('2004', 'year', 'standards', 'Self-assessments', 'The first phase of a three-phase continuing competence program, self-assessment, was developed and tested.', 16),
  item('2005-11-30', 'day', 'law', 'RFT practice rights enforceable', 'The marketing plan aimed to have most forest technologists join before RFT practice rights became enforceable.', 16),
  item('2018-11-27', 'day', 'law', 'Professional Governance Act assented', 'One Act for five professions, with a Superintendent of Professional Governance. It came into force in stages from June 1, 2019.', null,
    [P.assembly(2018), { label: 'Professional Governance Act', to: act('act-professional-governance-act') }], { source: S.pga }),
  item('2021-02-05', 'day', 'law', 'Continued under the Professional Governance Act', 'The Foresters Act was repealed. The association continued as a regulatory body, with its board, registrar and registrants. New bylaws and the Forest Professionals Regulation took effect.', null,
    [P.attorneyGeneral(2021), { label: 'Professional Governance Act', to: act('act-professional-governance-act') }], { source: S.pgaChanges }),
  item('2023-01', 'month', 'public', 'A new name announced', 'The CEO’s column in the Winter 2023 magazine said that in 2023 the association would drop the word “association” and become Forest Professionals British Columbia, with more to follow at the annual general meeting.', null,
    [], { source: S.magazineWinter2023 }),
  item('2023-02-08', 'day', 'public', 'The name explained to the AGM', 'At the 75th annual general meeting the CEO explained why the association was changing its name to Forest Professionals BC. The legal name stays the Association of British Columbia Forest Professionals.', null,
    [], { source: S.agm2023, check: 'The Winter 2023 magazine announced the meeting for February 9. The approved minutes date it February 8, 2023.' }),
  item('2023', 'year', 'public', 'New name, new website', 'The launch of the new website, fpbc.ca, completed one of the largest steps in the rebrand. The magazine’s AGM questions said the new name and logo would be phased in as materials were replaced. The 2023 annual report says the association rebranded that year.', null,
    [], { source: S.magazineSpring2023 }),
  item('2023-06-05', 'day', 'governance', 'Bylaws define Forest Professionals BC', 'New bylaws, in force on June 5, 2023 by the Superintendent of Professional Governance’s order of June 2, define “FPBC” or “Forest Professionals British Columbia” as the association continued under s. 84(5) of the Professional Governance Act.', null,
    [], { source: S.bylaws2023 }),
  item('2024-02', 'month', 'governance', 'Lay board members appointed', 'Order in Council 68/2024 reappointed one lay board member and appointed two more under s. 27 of the Professional Governance Act.', null,
    [P.postSecondary(2024)], { source: S.oic2024 })
].map((entry, index) => ({ id: `fpbc-${String(index + 1).padStart(2, '0')}`, ...entry }))

// ── The record ───────────────────────────────────────────────────────────────────────────────────

/** Its connections. `reciprocal` ones are listed back on the government node's own panel. */
const connections = [
  { id: 'sub-bc-forest-service', year: 1947, reciprocal: true, label: 'BC Forest Service', period: '1912–', description: 'The first employer of most BC foresters. Four of the ten founding councillors named in the 1947 Act worked for it, including Chief Forester C.D. Orchard.', source: S.act1947 },
  { id: 'department-of-lands-1908', year: 1944, reciprocal: true, label: 'Department of Lands', period: '1909–1945', description: 'The Fulton (1909–10) and Sloan (1943–45) Royal Commissions that the summary credits with the profession’s start. Sloan called for statutory recognition of the profession.', source: summaryPage(3) },
  { id: 'department-of-lands-and-forests-1945', year: 1956, reciprocal: true, label: 'Department of Lands and Forests', period: '1955', description: 'The association’s first major brief went to the second Sloan Royal Commission.', source: summaryPage(5) },
  { id: 'ministry-of-forests-1976', year: 1978, reciprocal: true, label: 'Ministry of Forests', period: '1978–1985', description: 'Submissions on the 1978 Forest Act. Certain ministry positions were designated RPF only. Case 1985-02 set out where company practices were the ministry’s responsibility.', source: summaryPage(8) },
  { id: 'ministry-of-forests-1988', year: 1998, reciprocal: true, label: 'Ministry of Forests', period: '1989–2000', description: 'Use of Seal audits of six district offices, the 1998 meetings on professional accountability, the 1999 Forest Policy Review and the professional reliance action team.', source: summaryPage(14) },
  { id: 'ministry-of-environment-lands-and-parks-1991', year: 2000, reciprocal: true, label: 'Ministry of Environment, Lands and Parks', period: 'about 2000', description: 'A member of the professional reliance action team.', source: summaryPage(15) },
  { id: 'ministry-of-forests-lands-natural-resource-operations-and-rural-development-2017', year: 2018, reciprocal: true, label: 'Ministry of Forests, Lands, Natural Resource Operations and Rural Development', period: '2017–2019', description: 'Charged with administering the Foresters Act (OIC 213/2017).', source: S.oic2017 },
  { id: 'ministry-of-attorney-general-2017', year: 2020, reciprocal: true, label: 'Ministry of Attorney General', period: '2019–2022', description: 'Charged with administering the Foresters Act until its repeal, and the Professional Governance Act until December 2022 (OIC 253/2019).', source: S.oic2019 },
  { id: 'ministry-of-post-secondary-education-and-future-skills-2022', year: 2024, reciprocal: true, label: 'Ministry of Post-Secondary Education and Future Skills', period: '2022–', description: 'Charged with administering the Professional Governance Act (OIC 658/2022). Lay board appointments under it, OIC 68/2024.', source: S.oic2024 },
  { id: 'ombudsperson', year: 2021, reciprocal: true, label: 'Ombudsperson', period: '2020/21', description: 'Listed under Professional Associations in the Ombudsperson’s authority statistics (one enquiry, one complaint).', source: S.ombudsperson },
  { id: 'university-of-british-columbia', label: 'University of British Columbia', description: 'Its College of Forestry was urged by the 1918 commission. The Sopron faculty joined in 1957, and the association lobbied for UBC continuing education in forestry.', source: summaryPage(7) }
]

export const FPBC_RELATED_BODY = {
  id: FPBC_ID,
  name: 'Association of British Columbia Forest Professionals',
  shortName: 'Forest Professionals BC',
  kind: 'professional-regulator',
  aliases: ['FPBC', 'ABCFP', 'Forest Professionals British Columbia', 'Association of BC Forest Professionals', 'Association of British Columbia Foresters', 'Association of British Columbia Professional Foresters', 'ABCPF', 'Foresters Act', 'Professional Governance Act', 'Registered Professional Forester', 'RPF', 'RFT'],
  officialUrl: 'https://www.fpbc.ca/',
  description: 'The regulatory body for professional foresters (RPF) and forest technologists (RFT) in British Columbia. It was incorporated by the British Columbia Foresters Act in 1947 and has been continued under the Professional Governance Act since February 5, 2021. It works as Forest Professionals BC from 602–1281 West Georgia Street, Vancouver.',
  historyNote: 'Association of British Columbia Foresters, 1947. Association of British Columbia Professional Foresters, 1970. Association of British Columbia Forest Professionals, November 5, 2003. Its own Historical Summary is read item by item below, each with the page it came from and, where an Act differs, what the Act says.',
  checked: '2026-12-16',
  sources: [S.summary, S.act1947, S.act1970, S.act2003Changes, S.pga, S.pgaPage, S.about, S.contact],
  relationships: connections,
  history: {
    summary: S.summary,
    names: FPBC_NAMES,
    legislation: FPBC_LEGISLATION,
    administration: FPBC_ADMINISTRATION,
    themes: FPBC_THEMES,
    timeline: FPBC_TIMELINE,
    founders: { title: 'First council, named in the 1947 Act', rows: FPBC_FIRST_COUNCIL },
    officeHolders: FPBC_OFFICE_HOLDERS,
    appointments: FPBC_LAY_APPOINTMENTS,
    membership: FPBC_MEMBERSHIP,
    ballots: FPBC_BALLOTS
  },
  gallerySubject: FPBC_ID,
  salaryEmployers: []
}
