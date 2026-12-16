// The British Columbia Women's Institute, read from the statutes that made and continued it, the
// UBC Okanagan finding aid for its records, the Department of Agriculture's 1912 bulletin on its work,
// a 1980 history of its early years, its own historians' accounts, and one printed source: the acknowledgments page of
// "Adventures in Cooking" (1958), the Women's Institutes' centennial cookbook. That page thanks the
// Centennial Committee, the Department of Agriculture, the Travel Bureau's photographers, a printer and
// the institutes' own statutory board and Superintendent, so each credit is kept as a record that opens
// the body it names (research/history/bc-womens-institute/README.md).
//
// The records use the shapes forestProfessionals.js set out for BodyHistory: names, the chain of Acts,
// who administers them, a themed timeline and people. `publications` adds printed sources whose
// credits link to the bodies they name.

import { BC_CENTENARY_PLACE } from '../events/eventPlaces.js'

export const BCWI_ID = 'bc-womens-institute'

const HSTATS = 'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/'
const HSTATS_PSL = 'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstatspsl/'
const STATREG = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/'
const FINDING_AID = 'https://rbscarchives.library.ubc.ca/downloads/british-columbia-womens-institute-fonds.pdf'

/** The UBC Okanagan finding aid at one of its pages (the PDF's page numbers are the ones it prints). */
export const findingAid = (page, file) => ({
  title: `British Columbia Women’s Institute fonds, OSC ARC 08, finding aid p. ${page}${file ? `, file ${file}` : ''}`,
  url: `${FINDING_AID}#page=${page}`, page
})

/** The photograph of the cookbook's acknowledgments page, served with the site. */
export const ACKNOWLEDGMENTS_PHOTO = 'history-sources/bc-womens-institute/adventures-in-cooking-1958-acknowledgments.jpg'

export const BCWI_SOURCES = {
  findingAid: { title: 'UBC Okanagan Special Collections and Archives, British Columbia Women’s Institute fonds (OSC ARC 08), finding aid, 2021–2022', url: FINDING_AID },
  act1911: { title: 'Agricultural Associations Act, S.B.C. 1911, c. 2', url: HSTATS + '656209795' },
  act1924: { title: 'Agricultural Act Amendment Act, 1924, S.B.C. 1924, c. 3', url: HSTATS + '621345697' },
  rs1936: { title: 'Farmers’ and Women’s Institutes Act, R.S.B.C. 1936, c. 94', url: HSTATS + '1566943269' },
  rs1948: { title: 'Farmers’ and Women’s Institutes Act, R.S.B.C. 1948, c. 117', url: HSTATS + '1113306207' },
  act1956: { title: 'Farmers’ and Women’s Institutes Act, 1956, S.B.C. 1956, c. 17', url: HSTATS + '1409255731' },
  act1961: { title: 'Farmers’ and Women’s Institutes Act Amendment Act, 1961, S.B.C. 1961, c. 18', url: HSTATS + '636288449' },
  rs1979: { title: 'Farmers and Womens Institutes Act, R.S.B.C. 1979, c. 125', url: HSTATS + '531046698' },
  rs1996: { title: 'Farmers and Womens Institutes Act, R.S.B.C. 1996, c. 133', url: STATREG + '96133_01' },
  rs1996PointInTime: { title: 'Farmers and Womens Institutes Act, R.S.B.C. 1996, c. 133, point in time', url: STATREG + '96133_pit' },
  floralEmblem: { title: 'Floral Emblem Act, S.B.C. 1956, c. 19', url: HSTATS + '1820945826' },
  centennialAct: { title: 'Centennial Celebration Act, S.B.C. 1956, c. 56', url: HSTATS_PSL + '869902928' },
  amr: { title: 'BC Laws, Acts and Ministers’ Responsibilities', url: 'https://www.bclaws.gov.bc.ca/civix/content/amr/amr/?xsl=/templates/browse.xsl' },
  oic2020: { title: 'Order in Council 602/2020 (Resumé 2020, no. 48)', url: 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2020resume48' },
  province: { title: 'Province of British Columbia, Farmers’ and women’s institutes (updated May 13, 2026)', url: 'https://www2.gov.bc.ca/gov/content/industry/agriculture-seafood/business-market-development/farmers-and-womens-institutes' },
  about: { title: 'BC Women’s Institute, About BCWI', url: 'https://www.bcwi.ca/about' },
  bulletin43: { title: 'Advisory Board of Women’s Institutes, Women’s Institute Work in British Columbia, Department of Agriculture Bulletin No. 43 (Victoria, 1912)', url: 'https://archive.org/details/womensinstitutew00britrich' },
  zacharias: { title: 'Alexandra Zacharias, “British Columbia Women’s Institute in the Early Years: Time to Remember”, in In Her Own Right (Victoria, 1980), pp. 55–78', url: 'https://cc.arcabc.ca/her-own-right-selected-essays-womens-history-bc/04-british-columbia-womens-institute-early-years' },
  hansard2012: { title: 'Hansard, February 23, 2012 (afternoon), vol. 30, no. 2, p. 9403: K. Conroy, “British Columbia Women’s Institute”', url: 'https://lims.leg.bc.ca/hdms/file/Debates/39th4th/20120223pm-Hansard-v30n2.htm#9403' },
  takingCare: { title: 'BC Women’s Institute, “Taking Care of Our Own”', url: 'https://www.bcwi.ca/blog/taking-care-of-our-own' },
  moversShakers: { title: 'BC Women’s Institute, “BC Women’s Institutes Movers and Shakers”', url: 'https://www.bcwi.ca/blog/bc-womens-institutes-movers-and-shakers' },
  dogwood: { title: 'Stella Gummow Welch, “The Dogwood Flower – British Columbia’s Emblem” (BCWI News, March 1979, reprinted on the BCWI blog)', url: 'https://www.bcwi.ca/blog/61k37ewkvwvkc86s7qph8qtg7i0ypg' },
  lookBack: { title: 'BC Women’s Institute, “A Tribute and a Look Back”', url: 'https://www.bcwi.ca/blog/ph3m9350v6swk7ure1udyn8buq49fq' },
  colonist1909: { title: 'Daily Colonist (Victoria), September 26, 1909, “Institute Meetings”', url: 'https://archive.org/details/dailycolonist19090926uvic' },
  colwood: { title: 'BC Women’s Institute, “Colwood Women’s Institute”', url: 'https://www.bcwi.ca/blog/colwood-womens-institute' },
  charities2025: { title: 'Canada Revenue Agency, List of charities 2025, identification file (Open Government Portal, updated December 3, 2026)', url: 'https://open.canada.ca/data/en/dataset/4b60228a-2b78-45d3-8e05-f7150b8fe8d8' },
  gummow: { title: 'Ruth Fenner, BCWI Provincial Historian, “Stella Gummow Welch”', url: 'https://bcwi.squarespace.com/blog/88hahtad3vexm6lq9diq1q4zqsvp0q' },
  bookListing: { title: 'RareNonFiction.com listing of Adventures in Cooking (1958), Antiqbook no. 613h2072', url: 'https://www.antiqbook.com/boox/nort/613h2072.shtml' },
  recreation1957: { title: 'Department of Recreation and Conservation, Annual Report 1957 (UBC Library, BC Sessional Papers)', url: 'https://open.library.ubc.ca/collections/bcsessional/items/1.0354514' },
  childrensHospital: { title: 'BC Corporate Registry via OrgBook BC, society S0001435, registration history', url: 'https://orgbook.gov.bc.ca/api/v4/topic/2122231/credential-set' }
}

const S = BCWI_SOURCES
const gov = (node, year) => ({ view: 'government', node, year })
const act = (instrument) => ({ view: 'government', instrument })
const assembly = (year) => ({ label: `Legislative Assembly, ${year}`, to: gov('legislative-assembly', year) })

/** Where each item opens: a government node in the year it applies, an Act's page or an event. */
export const BCWI_PLACES = {
  financeAndAgriculture: (year) => ({ label: 'Department of Finance and Agriculture', to: gov('department-of-finance-and-agriculture-1873', year) }),
  agriculture: (year) => ({ label: 'Department of Agriculture', to: gov('department-of-agriculture-1916', year) }),
  recreation: (year) => ({ label: 'Department of Recreation and Conservation', to: gov('department-of-recreation-and-conservation-1957', year) }),
  agricultureAndFood: (year) => ({ label: 'Ministry of Agriculture and Food', to: gov('ministry-of-agriculture-and-food-2022', year) }),
  childrensHospital: (year) => ({ label: 'BC Children’s Hospital', to: gov('sub-bc-childrens-hospital', year) }),
  centenary: { label: 'B.C. Centenary, 1958', to: BC_CENTENARY_PLACE },
  acts: {
    act1924: { label: 'Agricultural Act Amendment Act, 1924', to: act('act-agricultural-act-amendment-act-1924') },
    act1956: { label: 'Farmers’ and Women’s Institutes Act, 1956', to: act('act-farmers-and-womens-institutes-act-1956') },
    act1961: { label: 'Farmers’ and Women’s Institutes Act Amendment Act, 1961', to: act('act-farmers-and-womens-institutes-act-amendment-act-1961') },
    current: { label: 'Farmers and Womens Institutes Act', to: act('act-farmers-and-womens-institutes-act') }
  },
  assembly
}
const P = BCWI_PLACES

// ── Names ────────────────────────────────────────────────────────────────────────────────────────

/** The names the statutes gave the provincial body, and the name it works under. */
export const BCWI_NAMES = [
  { name: 'Provincial Women’s Institute', from: '1924-12-19', to: '1961-03-27', basis: 'Section 10B, added to the Agricultural Act by s. 2 of the Agricultural Act Amendment Act, 1924: “There shall be a Provincial Women’s Institute”, its members the members of the local institutes. Carried into the Farmers’ and Women’s Institutes Act in 1936, 1948 and 1956.', source: S.act1924 },
  { name: 'British Columbia Provincial Women’s Institute', from: '1961-03-27', to: null, basis: 'Section 5 of the 1961 amendment made it “an incorporated body known as the British Columbia Provincial Women’s Institute”. Section 27(1) of the current Act continues “the corporation known as the British Columbia Provincial Women’s Institute”. The Canada Revenue Agency lists it under this name as a registered charity, BN 119217255RR0001.', source: S.act1961 },
  { name: 'British Columbia Women’s Institute', short: 'BCWI', business: true, from: null, to: null, seen: '2021', basis: 'The name its website and its archive use. The 1958 cookbook signs as the “Provincial Board of B.C.W.I.’s”.', source: S.findingAid }
]

// ── Legislation ──────────────────────────────────────────────────────────────────────────────────

/** The Acts that gave the institutes standing, then created, continued and incorporated the provincial institute, in order. */
export const BCWI_LEGISLATION = [
  {
    id: 'act-1911', title: 'Agricultural Associations Act', citation: 'S.B.C. 1911, c. 2',
    assented: '1911-03-01', role: 'Gave the local institutes legal standing',
    effect: 'Section 35: “The formation of women’s institutes for the purpose of disseminating information in regard to agriculture and of improving domestic life shall be permitted under this Act, and the same shall constitute associations under this Act.” The Deputy Minister wrote in 1912 that the institutes formed after Laura Rose’s visit “had no legal status” until this Act, which “ipso facto, legalized” them. It made local associations, not a provincial body.',
    source: S.act1911, legislature: 1911
  },
  {
    id: 'act-1924', title: 'Agricultural Act Amendment Act, 1924', citation: 'S.B.C. 1924, c. 3', instrument: 'act-agricultural-act-amendment-act-1924',
    assented: '1924-12-19', inForce: '1924-12-19', role: 'Created the Provincial Women’s Institute',
    effect: 'Section 2 replaced s. 10 of the Agricultural Act (R.S.B.C. 1924, c. 8). New s. 10A let the Minister designate districts for Women’s District Institutes. New s. 10B created a Provincial Women’s Institute with a board of five directors, “to inform and advise the Minister on all matters within the scope of Women’s Institutes”. The Act has no commencement section.',
    source: S.act1924, legislature: 1924
  },
  { id: 'rs-1936', title: 'Farmers’ and Women’s Institutes Act', citation: 'R.S.B.C. 1936, c. 94', revision: true, role: 'Statute revision', effect: 'The 1936 revision moved the institutes into an Act of their own. Section 11 is the Provincial Women’s Institute, noted as from “1924, c. 3, s. 2 (part)”.', source: S.rs1936 },
  { id: 'rs-1948', title: 'Farmers’ and Women’s Institutes Act', citation: 'R.S.B.C. 1948, c. 117', revision: true, role: 'Statute revision', effect: 'Section 7 provided only a Superintendent of Farmers’ Institutes. Section 11 kept the Provincial Women’s Institute.', source: S.rs1948 },
  {
    id: 'act-1956', title: 'Farmers’ and Women’s Institutes Act, 1956', citation: 'S.B.C. 1956, c. 17', instrument: 'act-farmers-and-womens-institutes-act-1956',
    assented: '1956-03-02', inForce: '1956-03-02', role: 'Made the Superintendent of Women’s Institutes a statutory office',
    effect: 'Section 24 provided for an officer “to be known as the ‘Superintendent of Women’s Institutes’”, appointed under the Civil Service Act and under the Minister’s direction. Section 26 continued the Provincial Women’s Institute and its board of five. Section 29 repealed the 1948 Act. It received assent the same day as the Centennial Celebration Act and has no commencement section.',
    source: S.act1956, legislature: 1956
  },
  { id: 'rs-1960', title: 'Farmers’ and Women’s Institutes Act', citation: 'R.S.B.C. 1960, c. 139', revision: true, role: 'Statute revision', effect: 'The 1960 revision, which the 1961 amendment names.', source: S.act1961 },
  {
    id: 'act-1961', title: 'Farmers’ and Women’s Institutes Act Amendment Act, 1961', citation: 'S.B.C. 1961, c. 18', instrument: 'act-farmers-and-womens-institutes-act-amendment-act-1961',
    assented: '1961-03-27', inForce: '1961-03-27', role: 'Incorporated it; ended the women’s superintendent',
    effect: 'Section 4 re-enacted s. 24 with a Superintendent of Farmers’ Institutes only, ending the statutory office of Superintendent of Women’s Institutes. Section 5 made the institute “an incorporated body known as the British Columbia Provincial Women’s Institute”, with eight directors elected at biennial conventions, the powers of an institute and a grant fixed by the Minister after consulting the board.',
    source: S.act1961, legislature: 1961
  },
  { id: 'rs-1979', title: 'Farmers and Womens Institutes Act', citation: 'R.S.B.C. 1979, c. 125', revision: true, role: 'Statute revision', effect: 'Section 27(1): “The corporation known as the British Columbia Provincial Women’s Institute shall continue.”', source: S.rs1979 },
  {
    id: 'rs-1996', title: 'Farmers and Womens Institutes Act', citation: 'R.S.B.C. 1996, c. 133', instrument: 'act-farmers-and-womens-institutes-act', revision: true,
    role: 'The Act it stands on today',
    effect: 'Section 27 continues the corporation, with 6 to 10 directors elected at the provincial convention. Section 28 sets its objects, including advising the minister, and lets the minister make it a grant. Section 24 still provides for a Superintendent of Farmers’ Institutes.',
    source: S.rs1996
  }
]

/** Who BC Laws lists as administering the current Act (Acts and Ministers’ Responsibilities). */
export const BCWI_ADMINISTRATION = [
  { act: 'Farmers and Womens Institutes Act', from: null, fromNote: 'By Dec 2015', to: '2020-11-26', place: { label: 'Ministry of Agriculture', to: gov('ministry-of-agriculture-2010', 2018) }, source: S.amr },
  { act: 'Farmers and Womens Institutes Act', from: '2020-11-26', to: null, toNote: 'Between Mar 31 and May 26, 2022', place: { label: 'Ministry of Agriculture, Food and Fisheries', to: gov('ministry-of-agriculture-food-and-fisheries-2020', 2021) }, source: S.oic2020 },
  { act: 'Farmers and Womens Institutes Act', from: null, fromNote: 'Between Mar 31 and May 26, 2022', to: null, place: P.agricultureAndFood(2024), source: S.amr, note: 'The Province’s page says the Superintendent of Farmers’ Institutes is appointed by the Minister of Agriculture and Food to administer the Act. A new Ministry of Agriculture was formed on November 20, 2026; the listing has not yet been read for it.' }
]

// ── People ───────────────────────────────────────────────────────────────────────────────────────

/** Superintendents, board officers, presidents and convenors, in order, as the sources name them. */
export const BCWI_OFFICE_HOLDERS = [
  { office: 'Superintendent of Institutes', name: 'William E. Scott', from: null, to: null, seen: '1912', note: 'Deputy Minister of Agriculture. He signed the Advisory Board’s 1912 bulletin as “Superintendent of Institutes”; a 1980 history says the institutes’ work ran through his office for their first year and a half', source: S.bulletin43 },
  { office: 'Chairman, Advisory Board', name: 'Mrs. W. V. Davies', from: null, to: null, seen: '1912', note: 'Of Chilliwack. The board had one member each from Vancouver Island, the Lower Mainland, the Okanagan and Boundary, and the Kootenays. A 1980 history gives her as Mrs. M. V. Davies, appointed president in 1911', source: S.bulletin43 },
  { office: 'Secretary, Advisory Board', name: 'Mrs. A. T. Watt (Madge Robertson Watt)', from: null, to: null, seen: '1912', note: 'Of William Head and the Metchosin institute. A 1980 history says she was appointed the board’s paid secretary in 1911; she later founded and led the Associated Country Women of the World, formed at Stockholm in 1933', source: S.bulletin43 },
  { office: 'Secretary, Advisory Board', name: 'Evangeline MacLachlan', from: '1919', to: '1926', note: 'Born Evangeline Shaw; also written Mrs. V. S. MacLachlan or McLachlan. One BCWI account dates her appointment to 1918', source: S.moversShakers },
  { office: 'Superintendent of Women’s Institutes', name: 'Evangeline MacLachlan', from: '1926', to: '1946', note: 'The first woman superintendent, a Department of Agriculture post', source: S.zacharias },
  { office: 'Provincial President', name: 'Stella E. Gummow', from: '1940', to: '1944', source: S.gummow },
  { office: 'Superintendent of Women’s Institutes', name: 'Stella E. Gummow', from: '1946', to: '1958', period: 'twelve years, until she resigned to marry Herbert Welch', note: 'A Department of Agriculture post; the 1956 Act made it a statutory office. When she retired in 1958 she was not replaced, and the 1961 amendment ended the office. Her 1946 log book is file BCWI 06-012 of the fonds', source: S.gummow },
  { office: 'President, Provincial Board', name: 'Mildred I. Roylance', from: null, to: null, seen: '1954', note: 'The fonds files her presidency under 1954 (ACWW 04-002d). She signs the 1958 cookbook’s acknowledgments as President', source: findingAid(18, 'ACWW 04-002d') },
  { office: 'Provincial President', name: 'Frances Decker', from: null, to: null, seen: '1958', note: 'Elected some months before Stella Gummow resigned as Superintendent; she led the board through the talks that made the institute self-governing', source: S.lookBack },
  { office: 'Home Economics Convenor', name: 'Mrs. Clyde White', from: null, to: null, seen: '1958', note: 'Named “Mrs. Cookbook” in the 1958 acknowledgments. A bookseller lists the foreword as by Ethel White; that the two are one person is not confirmed', source: { title: 'Adventures in Cooking (1958), acknowledgments page', file: ACKNOWLEDGMENTS_PHOTO } },
  { office: 'Publicity Convenor', name: 'Mrs. Hazel Woodward', from: null, to: null, seen: '1958', note: 'Thanked for assisting the Board. The fonds holds a research file on Hazel M. Woodward (RESEARCH 16-057)', source: { title: 'Adventures in Cooking (1958), acknowledgments page', file: ACKNOWLEDGMENTS_PHOTO } }
]

// ── The cookbook ─────────────────────────────────────────────────────────────────────────────────

/**
 * “Adventures in Cooking” (1958): its acknowledgments page as printed, one credit per line. `who` is
 * the body or person the line names, `links` where that body stands in 1958, `note` what the record
 * adds and `check` where the book's wording differs from the official name of the day.
 */
export const ADVENTURES_IN_COOKING = {
  id: 'adventures-in-cooking-1958',
  title: 'Adventures in Cooking',
  subtitle: 'British Columbia Women’s Institutes Centennial Cook Book',
  date: '1958', precision: 'year',
  publisher: 'British Columbia Women’s Institutes',
  printer: 'Evergreen Press (Leonard Webb)',
  description: 'The Women’s Institutes’ project for the province’s centenary: recipes from institutes across the province, with black-and-white scenes of the districts they came from and colour map endpapers. 298 pages, first edition, hardcover.',
  signedBy: { name: 'Mildred I. Roylance', office: 'President, Provincial Board of B.C.W.I.’s' },
  page: { title: 'Acknowledgments page (photograph supplied to the project, December 2026)', file: ACKNOWLEDGMENTS_PHOTO, alt: 'The cookbook’s Acknowledgments page, listing six credits and signed by Mildred I. Roylance, President, Provincial Board of B.C.W.I.’s.' },
  sources: [S.bookListing, findingAid(22, 'BCWI 05-006'), findingAid(21, 'BCWI 04-036'), findingAid(25, 'BCWI 07-017')],
  archive: 'The fonds holds the cookbook’s working papers, 1952–1958 (photographs, clippings, correspondence, audits and recipes, BCWI 05-006), its copyright file, 1958–1981 (BCWI 04-036), and a 1959 receipt for the Centennial Cookbook (BCWI 07-017).',
  credits: [
    {
      text: 'The B.C. Centennial Committee.', who: 'British Columbia Centennial Committee',
      note: 'A corporation created by s. 2 of the Centennial Celebration Act, assented March 2, 1956, to organize the centenary. Section 10(k) gave it sole custody and use of an emblem; s. 17 fined anyone using the emblem without its written authorization.',
      links: [P.centenary, assembly(1956)], source: S.centennialAct
    },
    {
      text: 'The Department of Agriculture.', who: 'Department of Agriculture',
      note: 'The department the institutes were organized under. Its Minister directed the Superintendent of Women’s Institutes and could pay the provincial board’s expenses.',
      links: [P.agriculture(1958), P.acts.act1956], source: S.act1956
    },
    {
      text: 'B.C. Travel Bureau Photographic Dept.', who: 'Photographic Branch, Department of Recreation and Conservation',
      note: 'The source of the book’s photographs of the districts.',
      check: 'By 1958 this was the Photographic Branch of the Department of Recreation and Conservation. Its 1957 report dates its becoming a separate unit to April 1, 1957; before that it was part of the Government Travel Bureau, the name the book uses.',
      links: [P.recreation(1958)], source: S.recreation1957
    },
    {
      text: 'Mr. Leonard Webb of the Evergreen Press.', who: 'Evergreen Press',
      note: 'The printer. An Evergreen Press piece also carries the colour version of the centenary emblem.',
      links: [{ label: 'Centenary emblem in the gallery', to: { view: 'gallery', mark: BC_CENTENARY_PLACE.event } }], source: S.bookListing
    },
    {
      text: 'The Provincial Board of B.C. Women’s Institutes and Superintendent.', who: 'Provincial Women’s Institute board; Superintendent of Women’s Institutes',
      note: 'Both statutory in 1958: the board of five directors under s. 26(4), and the Superintendent, a Department of Agriculture officer, under s. 24 of the Farmers’ and Women’s Institutes Act, 1956.',
      links: [P.acts.act1956, P.agriculture(1958)], source: S.act1956
    },
    {
      text: 'The Provincial Convenors of B.C. Women’s Institutes and in particular Mrs. Clyde White, Home Economics Convenor, who has been named “Mrs. Cookbook”, and Mrs. Hazel Woodward, Publicity Convenor who assisted the Board; and all others who have contributed and helped with the compiling of “Adventures in Cooking”.',
      who: 'Provincial convenors', note: 'Volunteer officers of the institutes, not provincial appointees.', links: [], source: { title: 'Adventures in Cooking (1958), acknowledgments page', file: ACKNOWLEDGMENTS_PHOTO }
    }
  ]
}

// ── Timeline ─────────────────────────────────────────────────────────────────────────────────────

export const BCWI_THEMES = {
  law: 'Legislation',
  government: 'Government',
  work: 'Work and campaigns',
  centennial: 'Centenary',
  legislature: 'In the Legislature'
}

const item = (date, precision, theme, title, text, source, links = [], extra = {}) => ({ date, precision, theme, title, text, source, links, ...extra })

export const BCWI_TIMELINE = [
  item('1909', 'year', 'government', 'First institutes', 'Laura Rose, invited by the provincial government to extend her organizing work in Ontario and Alberta, organized the first fifteen institutes, from Gordon Head and Metchosin to Nelson and Cranbrook.', findingAid(3),
    [P.financeAndAgriculture(1909)]),
  item('1909-09-26', 'day', 'work', 'Laura Rose on the Saanich peninsula', 'The Daily Colonist announced meetings of the Victoria Farmers’ Institute at which Laura Rose would speak on women’s institutes and domestic science: at Gordon Head on Monday, September 27, at the North Dairy school on the 28th and at the South Saanich Temperance Hall on Wednesday, the 29th. On October 7 the paper congratulated her on organizing institutes on Vancouver Island.', S.colonist1909,
    [P.financeAndAgriculture(1909)], { check: 'The institute’s history of its Colwood branch dates the Gordon Head institute, the first in the province, to September 28, 1909. The notice puts Rose’s Gordon Head meeting on the 27th and the North Dairy school, at Lake Hill, on the 28th. No report of the meetings themselves has been found.' }),
  item('1911-03-01', 'day', 'law', 'Legal standing as associations', 'Section 35 of the Agricultural Associations Act let women’s institutes form under it as associations. The Deputy Minister wrote the next year that this “ipso facto, legalized” the institutes already formed, which until then had “no legal status”.', S.act1911,
    [assembly(1911), P.financeAndAgriculture(1911)]),
  item('1911-08-14', 'day', 'government', 'Advisory Board meets', 'The institutes were grouped into four districts under an Advisory Board appointed by the Department of Agriculture. Its first meeting, August 14–15, 1911, adopted the motto “For Home and Country”.', findingAid(3),
    [P.financeAndAgriculture(1911)], { check: 'The finding aid says the Department of Agriculture. In 1911 agriculture was still part of the Department of Finance and Agriculture; a separate department began in 1916.' }),
  item('1912-03-22', 'day', 'government', 'Bulletin No. 43', 'The Deputy Minister, William E. Scott, as Superintendent of Institutes, sent the Advisory Board’s report to the Minister, Price Ellison: 24 institutes with about 800 members. It set out the motto “For Home and Country”, the colours green, white and gold, and a badge: an oval pin with the initials B.C.W.I. in gold and a border of green and white enamel bearing the motto.', S.bulletin43,
    [P.financeAndAgriculture(1912)]),
  item('1919', 'year', 'work', 'A hospital for children', 'Between 1919 and 1929 the institutes established the British Columbia Crippled Children’s Hospital, the Queen Alexandra Solarium and the Othoa Scott Fund. The Women’s Institute Hospital Association for Crippled Children was registered as a society on May 6, 1925 (S0001435). It is now BC Children’s Hospital.', findingAid(3),
    [P.childrensHospital(2024)], { dateLabel: '1919–1929' }),
  item('1923', 'year', 'work', 'The Crippled Children Committee', 'In 1922 Edith Scott wrote to Evangeline MacLachlan about her daughter Othoa (“Polly”). Early in 1923 MacLachlan put the case to the Central Park institute, and within the month a fund and the Women’s Institute Crippled Children Committee were set up. The Crippled Children’s Hospital opened in 1928 in a converted house at 8264 Hudson Street, Point Grey, with 16 beds.', S.takingCare,
    [P.childrensHospital(2024)], { dateLabel: '1922–1928', check: 'This account calls MacLachlan Superintendent in 1922; other accounts date her superintendency from 1926 and call her the Advisory Board’s secretary before then.' }),
  item('1924-12-19', 'day', 'law', 'A Provincial Women’s Institute in law', 'The Agricultural Act Amendment Act, 1924 created the Provincial Women’s Institute, made up of the members of every local institute, with a board of five directors to advise the Minister.', S.act1924,
    [assembly(1924), P.acts.act1924, P.agriculture(1924)]),
  item('1926', 'year', 'government', 'Evangeline MacLachlan, Superintendent', 'MacLachlan, secretary to the Advisory Board since 1919, became the first woman Superintendent of the Women’s Institutes, a post she held until 1946.', S.zacharias,
    [P.agriculture(1926)]),
  item('1946', 'year', 'government', 'Stella Gummow, Superintendent', 'Stella Gummow, provincial president 1940–1944, became Superintendent of the Women’s Institutes, a post she held for twelve years.', S.gummow,
    [P.agriculture(1946)]),
  item('1949', 'year', 'work', 'The dogwood', 'From 1949 to 1958 the institutes documented the dogwood across the province and, by their account, influenced its choice as the floral emblem.', S.about,
    [], { dateLabel: '1949–1958', check: 'The finding aid’s Dogwood file runs from 1955 (BCWI 04-033).' }),
  item('1954-06-01', 'day', 'work', 'The dogwood proposed', 'Stella Gummow, the Superintendent, urged the flowering dogwood as the province’s emblem in the institutes’ newsletter of June 1, 1954. The Provincial Board asked that it be proclaimed, and she took the resolution to the Minister of Agriculture, Kenneth Kiernan, who approved.', S.dogwood,
    [P.agriculture(1954)], { check: 'Her account, written in 1979, says an Order in Council followed. The emblem was adopted by statute, the Floral Emblem Act of March 2, 1956.' }),
  item('1956-03-02', 'day', 'law', 'The Farmers’ and Women’s Institutes Act, 1956', 'A new Act made the Superintendent of Women’s Institutes a statutory office under the Minister of Agriculture. The same day, the Centennial Celebration Act created the British Columbia Centennial Committee.', S.act1956,
    [assembly(1956), P.acts.act1956, P.centenary]),
  item('1956-03-02', 'day', 'law', 'The dogwood, floral emblem', 'The Floral Emblem Act adopted the flower of Cornus nuttallii, the flowering dogwood, as the floral emblem of the province. It received assent with the Farmers’ and Women’s Institutes Act, 1956, while Kenneth Kiernan was Minister of Agriculture.', S.floralEmblem,
    [assembly(1956), P.agriculture(1956)]),
  item('1958', 'year', 'centennial', 'Adventures in Cooking', 'The institutes’ centennial project, a cookbook of recipes from across the province, printed by the Evergreen Press. Its acknowledgments thank the Centennial Committee, the Department of Agriculture and the Travel Bureau’s photographers.', { title: 'Adventures in Cooking (1958), acknowledgments page', file: ACKNOWLEDGMENTS_PHOTO },
    [P.centenary, P.agriculture(1958), P.recreation(1958)]),
  item('1960', 'year', 'government', 'Self-governing', 'Stella Gummow resigned as Superintendent in 1958 and was not replaced. The Deputy Minister, William MacGillivary, worked out with the Provincial Board under Frances Decker a grant equal to what the Department had spent on the Superintendent, a secretary and an office. The 1960 biennial convention approved, and the institute became self-governing.', S.lookBack,
    [P.agriculture(1960)], { check: 'The 1961 amendment gave this effect in law: it incorporated the institute, provided for the grant and ended the statutory office of Superintendent of Women’s Institutes.' }),
  item('1961-03-27', 'day', 'law', 'Incorporated', 'An amendment made the institute an incorporated body, the British Columbia Provincial Women’s Institute, with eight directors and a ministerial grant. It ended the statutory office of Superintendent of Women’s Institutes; only a Superintendent of Farmers’ Institutes remained.', S.act1961,
    [assembly(1961), P.acts.act1961, P.agriculture(1961)]),
  item('2012-02-23', 'day', 'legislature', 'Women’s Institute Week in the House', 'Katrine Conroy, MLA, marked Women’s Institute Week in a members’ statement, crediting the institutes with being “instrumental in naming the Pacific dogwood as a provincial flower”.', S.hansard2012,
    [assembly(2012)]),
  item('2020-11-26', 'day', 'government', 'A new minister for the Act', 'Order in Council 602/2020 moved the Farmers and Womens Institutes Act to the Minister of Agriculture, Food and Fisheries. It moved to the Minister of Agriculture and Food in spring 2022.', S.oic2020,
    [{ label: 'Ministry of Agriculture, Food and Fisheries', to: gov('ministry-of-agriculture-food-and-fisheries-2020', 2021) }, P.acts.current])
].map((entry, index) => ({ id: `bcwi-${String(index + 1).padStart(2, '0')}`, ...entry }))

// ── The record ───────────────────────────────────────────────────────────────────────────────────

/** Its connections. `reciprocal` ones are listed back on the government node's own panel. */
const connections = [
  { id: 'department-of-finance-and-agriculture-1873', year: 1911, reciprocal: true, label: 'Department of Finance and Agriculture', period: '1909–1916', description: 'The Province invited Laura Rose to organize the first institutes in 1909. The Agricultural Associations Act gave them legal standing in 1911, the Deputy Minister served as their Superintendent, and an Advisory Board appointed by the department oversaw them from 1911.', source: S.bulletin43 },
  { id: 'department-of-agriculture-1916', year: 1958, reciprocal: true, label: 'Department of Agriculture', period: '1916–1961', description: 'The Provincial Women’s Institute advised its Minister from 1924. The Superintendent of Women’s Institutes was its officer: Evangeline MacLachlan 1926–1946 and Stella Gummow 1946–1958, a statutory office from 1956 to 1961. Thanked in the 1958 centennial cookbook.', source: S.act1956 },
  { id: 'department-of-recreation-and-conservation-1957', year: 1958, reciprocal: true, label: 'Department of Recreation and Conservation', period: '1958', description: 'Its Photographic Branch, formerly the Travel Bureau’s photographic department, is thanked for the photographs in the 1958 centennial cookbook.', source: S.recreation1957 },
  { id: 'ministry-of-agriculture-and-food-2022', year: 2024, reciprocal: true, label: 'Ministry of Agriculture and Food', period: '2022–', description: 'Charged with administering the Farmers and Womens Institutes Act, which continues the British Columbia Provincial Women’s Institute (s. 27) and lets the minister make it a grant (s. 28).', source: S.province },
  { id: 'sub-bc-childrens-hospital', year: 2024, reciprocal: true, label: 'BC Children’s Hospital', period: '1925–', description: 'Begun by the Women’s Institutes: a committee and fund in 1923, the Women’s Institute Hospital Association for Crippled Children, registered as a society on May 6, 1925, and the Crippled Children’s Hospital, opened in Point Grey in 1928.', source: S.childrensHospital }
]

export const BCWI_RELATED_BODY = {
  id: BCWI_ID,
  name: 'British Columbia Women’s Institute',
  shortName: 'BC Women’s Institute',
  kind: 'rural-institute',
  aliases: ['BCWI', 'B.C.W.I.', 'British Columbia Provincial Women’s Institute', 'Provincial Women’s Institute', 'Women’s Institutes', 'BC Women’s Institutes', 'Farmers and Womens Institutes Act', 'Superintendent of Women’s Institutes', 'Adventures in Cooking', 'For Home and Country', 'Advisory Board of Women’s Institutes'],
  officialUrl: 'https://www.bcwi.ca/',
  description: 'The provincial body of British Columbia’s Women’s Institutes, rural women’s organizations begun in 1909 and given legal standing as associations in 1911. Created in law in 1924 and incorporated in 1961, it is continued as the British Columbia Provincial Women’s Institute by s. 27 of the Farmers and Womens Institutes Act, which the Minister of Agriculture and Food administers. It belongs to the Federated Women’s Institutes of Canada and is based in Barriere.',
  historyNote: 'Provincial Women’s Institute, December 19, 1924. British Columbia Provincial Women’s Institute, incorporated March 27, 1961. Read from the Acts on BC Laws, the finding aid for its records at UBC Okanagan, the Department of Agriculture’s 1912 bulletin and the acknowledgments page of its 1958 centennial cookbook.',
  checked: '2026-12-16',
  sources: [S.rs1996, S.act1911, S.act1924, S.act1956, S.act1961, S.findingAid, S.bulletin43, S.zacharias, S.province, S.about, S.charities2025],
  relationships: connections,
  history: {
    summary: S.findingAid,
    timelineNote: 'Read from the Acts, the 1912 bulletin, the UBC Okanagan finding aid, Hansard, a 1980 history and the institute’s own accounts, each with its source.',
    names: BCWI_NAMES,
    legislation: BCWI_LEGISLATION,
    legislationNote: 'The Act that gave the local institutes standing, then each Act that created, continued or incorporated the provincial institute, read from the Act on BC Laws.',
    administration: BCWI_ADMINISTRATION,
    themes: BCWI_THEMES,
    timeline: BCWI_TIMELINE,
    officeHoldersTitle: 'Superintendents, board officers, presidents and convenors',
    officeHolders: BCWI_OFFICE_HOLDERS,
    publications: [ADVENTURES_IN_COOKING]
  },
  salaryEmployers: []
}
