// One chronology for the Okanagan's public college and university: the B.C. Vocational School in
// Kelowna, the first Okanagan College, Okanagan University College (OUC), and the two institutions OUC
// was split into in 2005 — the present Okanagan College and UBC's Okanagan campus.
//
// The reading began with Wikipedia's article on OUC, which carries a "needs more citations" notice and
// cites one source. Each date was then looked for in an order in council, a provincial release, the
// institutions' own pages or OUC's audited accounts, and the row cites that record. Where only the
// article gives a date, the row cites the article and `check` says so. Where two records differ,
// `check` gives the other one. A date is never taken from the article against a primary record.
//
// The same rows are the History card of the Okanagan College and UBC records (BodyHistory.jsx) and of
// the four register subjects (IdentityCoverage.jsx), each showing the rows that concern it.

export const OKANAGAN_HISTORY_READ = '2026-12-18'

const source = (title, url) => ({ title, url })
const oic = (number, year, what) => source(`Order in Council ${number}/${year} — ${what}`, `https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/${String(number).padStart(4, '0')}_${year}`)

const OC = 'okanagan-college'
const FIRST_OC = 'okanagan-college-original'
const OUC = 'okanagan-university-college'
const UBCO = 'ubc-okanagan-campus'
const UBC = 'university-of-british-columbia'
const UVIC = 'university-of-victoria'

export const OKANAGAN_SOURCES = {
  wikipedia: source('Wikipedia — Okanagan University College (read 18 December 2026; the article is marked as needing more citations)', 'https://en.wikipedia.org/wiki/Okanagan_University_College'),
  registrar: source('Okanagan College, Office of the Registrar — Additional transcript information', 'https://www.okanagancollege.ca/office-of-the-registrar/additional-transcript-information'),
  release2013: source('Province of BC — news release 2013PREM0100-001475 (background on the 1963 vocational school)', 'https://news.gov.bc.ca/releases/2013PREM0100-001475'),
  oic1978: oic(2968, 1978, 'Okanagan College designated under the Colleges and Provincial Institutes Act, effective 1 December 1978'),
  oic1995: oic(46, 1995, 'Okanagan University College designated, approved 11 January 1995, effective 15 January 1995'),
  oic2004: oic(1123, 2004, 'Okanagan College designated, effective 26 November 2004'),
  oic2018: oic(239, 2018, 'public administrator of Okanagan University College replaced, approved 15 May 2018'),
  bccat: source('BCCAT — History of the B.C. post-secondary system', 'https://www.bccat.ca/system/history/'),
  campusPlan: source('UBC Okanagan Campus Planning — Campus context and history', 'https://campusplanning.ok.ubc.ca/about/governance/campus-context-and-history/'),
  progressBoard: source('BC Progress Board, December 2002 — executive summary (archived copy)', 'https://web.archive.org/web/20070204031758/http://www.bcprogressboard.com/2002Report/ESTTTExecSumm.pdf'),
  release2004: source('Province of BC — news release 2004MAE0007-000173, 17 March 2004: New UBC Okanagan to help add 5,500 student spaces', 'https://archive.news.gov.bc.ca/releases/archive/2001-2005/2004MAE0007-000173.htm'),
  backgrounder2004: source('Province of BC — backgrounder to release 2004MAE0007-000173: UBC Okanagan and Okanagan College', 'https://archive.news.gov.bc.ca/releases/archive/2001-2005/2004mae0007-000173-attachment1.htm'),
  ubcMessage2004: source('UBC — Message to all members of the UBC community, 17 March 2004', 'https://news.ok.ubc.ca/2004/03/17/message-to-all-members-of-the-ubc-community'),
  ubcMemo2004: source('UBC — Memo from Barry McBride, Vice President and Provost, 10 May 2004', 'https://news.ok.ubc.ca/2004/05/10/memo-to-ubc-vancouver-deans-directors-and-department-heads-from-barry-mcbride-vice-president-and-provost/'),
  universityAct: source('University Act — point-in-time record of the University Amendment Act, 2004 (S.B.C. 2004, c. 74; B.C. Reg. 130/2005)', 'https://free.bcpublications.ca/civix/document/id/complete/statreg/96468_pit'),
  ubcCalendar: source('UBC Okanagan Academic Calendar — University Act', 'https://okanagan.calendar.ubc.ca/establishment-and-constitution/university-act'),
  accounts: source('Okanagan University College, audited accounts 2006–07, note 1 (PDF page 7)', 'https://www.okanagancollege.ca/sites/default/files/2020-02/audit_2006_2007_ouc_states.pdf#page=7'),
  keys: source('UBC Okanagan News, 4 July 2005 — OUC keys passed to new institutions', 'https://news.ok.ubc.ca/2005/07/04/ouc-keys-passed-to-new-institutions/'),
  ubcMilestoneKeys: source('UBC Okanagan — History and milestones: UBC ‘receives the keys’ to campus', 'https://ok.ubc.ca/about/milestones/ubc-receives-the-keys-to-campus/'),
  ubcMilestones: source('UBC Okanagan — History and milestones', 'https://ok.ubc.ca/about/history-and-milestones/'),
  opening2005: source('Province of BC — news release 2005OTP0095-000792, 8 September 2005: New university opened in Okanagan', 'https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2005OTP0095-000792.htm')
}
const S = OKANAGAN_SOURCES

const register = (id, label) => ({ label, to: { view: 'gallery', subject: id } })
const body = (id, label) => ({ label, to: { view: 'government', mode: 'related', node: id } })
const L = {
  oc: body(OC, 'Okanagan College'),
  firstOc: register(FIRST_OC, 'Okanagan College (original institution)'),
  ouc: register(OUC, 'Okanagan University College'),
  ubco: register(UBCO, 'UBC Okanagan'),
  ubc: body(UBC, 'University of British Columbia'),
  uvic: body(UVIC, 'University of Victoria')
}

export const OKANAGAN_THEMES = {
  origins: 'Origins',
  names: 'Names',
  degrees: 'Degrees',
  campus: 'Campuses',
  transition: 'The 2005 split'
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
/** A date as precisely as the record gives it: "1963", "May 2004", "17 March 2004". */
const dateLabel = (date) => {
  const [year, month, day] = date.split('-').map(Number)
  return day ? `${day} ${MONTHS[month - 1]} ${year}` : month ? `${MONTHS[month - 1]} ${year}` : String(year)
}

const ALL = [OC, FIRST_OC, OUC, UBCO, UBC]
const BEFORE_OUC = [OC, FIRST_OC, OUC]

// `about` lists the records whose History card shows the row. Okanagan College keeps OUC's academic
// records and carries the whole chronology; UBC's rows are those that concern its Okanagan campus.
const ROWS = [
  {
    id: 'vocational-school-1963', date: '1963', theme: 'origins', about: BEFORE_OUC,
    title: 'B.C. Vocational School – Kelowna opened',
    text: 'Premier W.A.C. Bennett opened the $1.7-million B.C. Vocational School – Kelowna, built with federal money under the Technical and Vocational Training Assistance Act. The Province calls this the beginning of Okanagan College.',
    check: 'Wikipedia gives the vocational school as the college’s predecessor from 1963 to 1965.',
    source: S.release2013, links: [L.firstOc]
  },
  {
    id: 'okanagan-college-1968', date: '1968', theme: 'names', about: BEFORE_OUC,
    title: 'Named Okanagan College',
    text: 'The registrar’s record says the name was changed to Okanagan College in 1968, when a full set of academic and vocational programs began.',
    check: 'Wikipedia dates Okanagan College from 1965. BCCAT lists Okanagan among the nine community colleges formed between 1965 and 1975.',
    source: S.registrar, links: [L.firstOc]
  },
  {
    id: 'designated-1978', date: '1978-12-01', theme: 'names', about: BEFORE_OUC,
    title: 'Okanagan College designated under the Colleges and Provincial Institutes Act',
    text: 'Order in Council 2968/1978, approved on 24 November 1978, designated Okanagan College and set its college region as nine school districts, effective 1 December 1978.',
    source: S.oic1978, links: [L.firstOc]
  },
  {
    id: 'university-courses-1989', date: '1989', theme: 'degrees', about: ALL,
    title: 'Third- and fourth-year university courses began',
    text: 'Okanagan College began to offer third- and fourth-year university courses with the University of British Columbia and the University of Victoria. BCCAT records Malaspina, Cariboo and Okanagan becoming university colleges in 1989, with degrees offered under the established universities.',
    check: 'Wikipedia credits a 1980s community campaign in Kelowna, “Getting There By Degrees”, with the change of mandate and dates the university college from about 1990. It cites no source for either.',
    source: S.registrar, links: [L.ubc, L.uvic]
  },
  {
    id: 'first-degrees-1991', date: '1991-06-11', theme: 'degrees', about: [OC, FIRST_OC, OUC, UBC],
    title: 'First degrees awarded, in the universities’ names',
    text: 'Wikipedia says the first degrees were awarded on 11 June 1991. Students finished them through the University of British Columbia and the University of Victoria, and the degree was granted in the university’s name, at the college.',
    check: 'Only the Wikipedia article gives this day, and it cites no source for it.',
    source: S.wikipedia, links: [L.ubc, L.uvic]
  },
  {
    id: 'ouc-name-1992', date: '1992', theme: 'names', about: BEFORE_OUC,
    title: 'Began using the name Okanagan University College',
    text: 'The registrar’s record says Okanagan College was renamed Okanagan University College in 1992, offering joint degrees with UBC and UVic. Its transcripts under that name run from 1992 to 2005.',
    check: 'Wikipedia calls the 1992 name informal. The legal designation followed on 15 January 1995.',
    source: S.registrar, links: [L.ouc]
  },
  {
    id: 'north-kelowna-1993', date: '1993', theme: 'campus', about: [OC, FIRST_OC, OUC, UBCO, UBC],
    title: 'North Kelowna campus opened',
    text: 'The college opened a new campus on land bought from the City of Kelowna in the early 1990s. It began with four brick-faced buildings for arts, science, the library and administration. This is the campus that became UBC Okanagan.',
    check: 'Wikipedia says it opened to students in January 1993. UBC’s campus plan gives the year only.',
    source: S.campusPlan, links: [L.ubco]
  },
  {
    id: 'ouc-designated-1995', date: '1995-01-15', theme: 'names', about: BEFORE_OUC,
    title: 'Okanagan University College became the legal name',
    text: 'Order in Council 46/1995, approved on 11 January 1995, rescinded the 1978 designation of Okanagan College and designated Okanagan University College, with a region of ten school districts, effective 15 January 1995.',
    source: S.oic1995, links: [L.ouc, L.firstOc]
  },
  {
    id: 'own-degrees-1998', date: '1998', theme: 'degrees', about: [OC, OUC],
    title: 'First degrees conferred in its own name',
    text: 'The registrar’s record says OUC was granted its own baccalaureate degrees in 1995 and conferred the first of them in 1998.',
    check: 'Wikipedia says OUC began granting degrees under its own authority in 1998 and does not mention 1995.',
    source: S.registrar, links: [L.ouc]
  },
  {
    id: 'faculty-contract-2001', date: '2001-05', theme: 'degrees', about: [OC, OUC],
    title: 'University-style contract for faculty',
    text: 'Wikipedia says OUC and the Okanagan University College Faculty Association signed a contract in May 2001 that introduced rank, tenure and promotion, and that a newly appointed board reviewed and implemented it.',
    check: 'Only the Wikipedia article gives this, and it cites no source for it.',
    source: S.wikipedia, links: [L.ouc]
  },
  {
    id: 'progress-board-2002', date: '2002-12', theme: 'transition', about: [OC, OUC, UBCO, UBC],
    title: 'BC Progress Board report on post-secondary education in the valley',
    text: 'Wikipedia says the BC Progress Board, chaired by UBC president Martha Piper, reported to the Province in December 2002 and recommended it consider extending the mandate of an existing provincial university to Kelowna. The article links the report’s executive summary.',
    check: 'Wikipedia gives the month. The archived executive summary could not be opened on 18 December 2026 to confirm it.',
    source: S.progressBoard, links: [L.ubc]
  },
  {
    id: 'announcement-2004', date: '2004-03-17', theme: 'transition', about: ALL,
    title: 'Province announced UBC Okanagan and a new Okanagan College',
    text: 'The Premier’s office and the Ministry of Advanced Education announced in Kelowna that Okanagan University College would become two institutions. UBC Okanagan would be based at the North Kelowna campus, with its first students in September 2005. Okanagan College would take the KLO Road campus in Kelowna and the regional campuses. A public administrator would govern OUC through the transition. UBC told its community the same day.',
    check: 'Wikipedia says the announcement was a joint press conference with UBC at the Grand Hotel in Kelowna that was closed to the OUC community, and that the board was dismissed. OUC’s audited accounts give the same day for the announcement and record the administrator’s appointment.',
    source: S.release2004, links: [L.ubco, L.oc, L.ouc]
  },
  {
    id: 'administrator-2004', date: '2004-05', theme: 'transition', about: [OC, OUC, UBCO, UBC],
    title: 'Peter Meekison took over as public administrator',
    text: 'A UBC memo of 10 May 2004 says Peter Meekison, former vice-president academic of the University of Alberta, had just taken over as OUC’s public administrator from Jim Soles. He sat on the committee that divided programs and assets, with Barry McBride for UBC Okanagan and Jim Hamilton for the new college.',
    check: 'Wikipedia names the same two administrators and describes Jim Soles as an assistant deputy minister of Advanced Education. The appointing orders in council were not found.',
    source: S.ubcMemo2004, links: [L.ouc]
  },
  {
    id: 'new-college-designated-2004', date: '2004-11-26', theme: 'transition', about: [OC, OUC],
    title: 'New Okanagan College designated',
    text: 'Order in Council 1123/2004 designated Okanagan College under the College and Institute Act, effective 26 November 2004. The college’s statements give that day as its incorporation. It is a new corporation, not Okanagan University College renamed.',
    source: S.oic2004, links: [L.oc]
  },
  {
    id: 'university-act-2005', date: '2005-04-01', theme: 'transition', about: [OUC, UBCO, UBC],
    title: 'University Act amended for a second UBC campus',
    text: 'The University Amendment Act, 2004 (S.B.C. 2004, c. 74) came into force in two parts under B.C. Regulation 130/2005. The enlarged UBC board took effect on 1 April 2005. The Okanagan senate and the council of senates followed on 1 September 2005. UBC’s calendar dates the establishment of its Okanagan campus from 1 April 2005.',
    source: S.universityAct, links: [L.ubc, L.ubco]
  },
  {
    id: 'transfer-2005', date: '2005-07-01', theme: 'transition', about: ALL,
    title: 'OUC’s work passed to Okanagan College and UBC',
    text: 'An Asset Transfer Agreement between OUC, UBC, Okanagan College and the Minister of Advanced Education took effect on 1 July 2005. OUC transferred its property, assets and undertaking as a going concern, for $1 from each of UBC and Okanagan College. The North Kelowna campus went to UBC. The Kelowna, Vernon, Penticton and Salmon Arm campuses went to Okanagan College, which keeps OUC’s academic records.',
    check: 'Wikipedia’s opening paragraph and infobox give 30 June 2005 as the day OUC was split and closed. Its history section gives 1 July 2005 for the campus becoming UBC Okanagan.',
    source: S.accounts, links: [L.oc, L.ubco, L.ubc]
  },
  {
    id: 'keys-2005', date: '2005-07-04', theme: 'transition', about: ALL,
    title: 'Keys to the five campuses handed over',
    text: 'Public administrator J. Peter Meekison presented the keys to OUC’s five campuses to UBC president Martha Piper and Okanagan College president Jim Hamilton, marking the end of the transition. UBC received the 105-hectare North Kelowna campus.',
    source: S.keys, links: [L.ubco, L.oc]
  },
  {
    id: 'opening-2005', date: '2005-09-08', theme: 'transition', about: [OC, OUC, UBCO, UBC],
    title: 'UBC Okanagan and Okanagan College officially opened',
    text: 'Premier Gordon Campbell marked the official opening of both institutions in Kelowna. UBC Okanagan opened that month with 3,500 students.',
    check: 'The release says the legislation establishing both institutions came into effect that day. The statute record dates the last University Act changes from 1 September 2005.',
    source: S.opening2005, links: [L.ubco, L.oc]
  },
  {
    id: 'ceased-2006', date: '2006-04-01', theme: 'transition', about: [OC, OUC, UBC],
    title: 'Okanagan University College ceased operations',
    text: 'OUC ceased operations on 1 April 2006. The parties ratified the final Asset Transfer Agreement on 6 April, and OUC paid the cash balances owed to Okanagan College and UBC on 13 April. Okanagan College managed OUC’s remaining affairs through the year to 31 March 2007, mainly settling grievances and lawsuits from former employees.',
    check: 'OUC was not dissolved then. Order in Council 239/2018, approved on 15 May 2018, still appointed a public administrator for it.',
    source: S.accounts, links: [L.ouc, L.oc]
  }
]

export const OKANAGAN_TIMELINE = ROWS.map((row) => ({ ...row, dateLabel: dateLabel(row.date) }))

const SUBJECTS = new Set(ALL)

/** The rows that concern one of the five records, oldest first, with no link back to the record itself. */
export const okanaganTimelineFor = (id) => SUBJECTS.has(id)
  ? OKANAGAN_TIMELINE.filter((row) => row.about.includes(id))
    .map((row) => ({ ...row, links: row.links.filter((link) => (link.to.subject ?? link.to.node) !== id) }))
  : []

export const OKANAGAN_TIMELINE_NOTE = 'Read from orders in council, the Province’s releases, the institutions’ own pages and Okanagan University College’s audited accounts. Each row names its source. Wikipedia’s article on Okanagan University College was read on 18 December 2026 and is cited only where it alone gives the date.'

/** A related body's `history` record for BodyHistory.jsx. */
export const okanaganHistoryFor = (id) => ({
  themes: OKANAGAN_THEMES,
  timeline: okanaganTimelineFor(id),
  timelineNote: OKANAGAN_TIMELINE_NOTE
})
