// Private legal companies from BC Power's 1954 group roster. These are
// catalogue subjects, not Crown bodies or attributed artwork collections.
const report = (id, page, title, note) => ({
  title, url: `https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/${id}.pdf#page=${page}`, note
})
const roster = report('637389', 4, 'BC Power annual report 1954 · printed p. 2',
  'The roster distinguishes voting-share control of Electric and Railway from wholly owned Engineering and Motor Transportation subsidiaries.')
const registry = {
  title: 'Corporations Canada · corporate number 0329231',
  url: 'https://ised-isde.canada.ca/cc/lgcy/fdrlCrpDtls.html?corpId=0329231',
  note: 'Corporate activities list incorporation on 19 May 1928 and Articles of Dissolution on 16 December 1980. The status also gives the dissolution date.'
}
const privateContext = {
  kind: 'historical-company', family: 'hydro', graphNode: null, collectionIds: [],
  salaryEmployers: [], priority: 2, scope: 'core'
}

export const BC_POWER_COMPANY_SUBJECTS = [
  {
    ...privateContext,
    id: 'bc-power-corporation-limited',
    label: 'BC Power Corporation',
    name: 'British Columbia Power Corporation, Limited',
    aliases: ['BC Power Corp', 'B.C. Power Corporation', 'British Columbia Power Corporation Limited'],
    sources: [
      registry, roster,
      { title: 'Supreme Court of Canada · [1968] S.C.R. 17',
        url: 'https://publications.gc.ca/collections/collection_2016/csc-scc/JU1-1-1968.pdf',
        note: 'The Supreme Court independently records the exact federal incorporation date and distinguishes the holding company from Electric.' },
      report('637381', 4, 'BC Power annual report 1962 · printed pp. 4–5',
        'After the acquisition of the Electric shares, Power Corporation continued with retained assets, litigation against the Crown and a dividend to its own shareholders.')
    ],
    nextAction: 'Find a mark attributable to the holding company itself, rather than to the shared BC Electric group.',
    note: 'Private federal holding company, incorporated 19 May 1928 and dissolved 16 December 1980. In the 1954 report it held the voting shares of British Columbia Electric Company Limited. The Province acquired Electric’s common shares, not Power Corporation itself. Do not confuse it with the BC Power Commission or the modern Columbia Power Corporation.',
    relations: [
      { subject: 'bc-electric-company-crown', type: 'shareholder-of', label: 'Held Electric’s voting shares · observed in the 1954 report, before provincial acquisition' },
      { subject: 'bc-electric-historical-identity', type: 'related-to', label: 'Shared group artwork appears in reports; not an exclusive holding-company mark' },
      { subject: 'bc-engineering-company-limited', type: 'related-to', label: 'Engineering was wholly owned by Power Corporation in the 1959 report' }
    ]
  },
  {
    ...privateContext,
    id: 'bc-engineering-company-limited',
    label: 'BC Engineering Company',
    name: 'B.C. Engineering Company Limited',
    aliases: ['BC Engineering', 'B.C. Engineering Co. Ltd.', 'BC Engineering Company Limited'],
    sources: [
      roster,
      report('637389', 11, 'BC Power annual report 1954 · printed p. 9',
        'Incorporated in September 1954 and commenced business on 1 October 1954. The incorporation day is not stated.'),
      report('637384', 3, 'BC Power annual report 1959 · printed p. 1',
        'Lists Engineering as wholly owned by Power Corporation. This does not give the ownership-transfer date.'),
      report('637383', 5, 'BC Power annual report 1960 · printed p. 3',
        'Reports that Engineering ceased operations early in 1960 and its functions were performed by IPEC. This does not establish a legal merger, rename or dissolution.')
    ],
    nextAction: 'Verify the incorporation day, ownership-transfer date, legal end and any distinct company artwork.',
    note: 'Private engineering subsidiary, incorporated in September 1954, with business beginning 1 October. The 1954 report shows Electric as its owner; the 1959 report shows Power Corporation. It stopped operating early in 1960. IPEC took over its functions but is a separate company. Engineering’s dissolution and any Crown period are unverified.',
    relations: [
      { subject: 'bc-electric-company-crown', type: 'owned-by', label: 'Wholly owned by Electric · observed in the 1954 report, before provincial acquisition' },
      { subject: 'bc-power-corporation-limited', type: 'owned-by', label: 'Wholly owned by Power Corporation · observed in the 1959 report' }
    ]
  },
  {
    ...privateContext,
    id: 'bc-motor-transportation-limited',
    label: 'BC Motor Transportation',
    name: 'British Columbia Motor Transportation Limited',
    aliases: ['B.C. Motor Transportation Limited', 'B.C. Motor Transportation', 'BC Motor Transportation Ltd.'],
    sources: [
      roster,
      { title: 'Supreme Court of Canada · [1958] S.C.R. 133, printed pp. 139–141',
        url: 'https://publications.gc.ca/collections/collection_2016/csc-scc/JU1-1-1958-eng.pdf',
        note: 'Records the full legal name, its wholly owned relationship to Railway in 1950, and the Public Utilities Commission order making bus service a condition of ending regular rail passenger service.' },
      { title: 'Vancouver Public Library · 1935 Pacific Stage Lines bus, accession 10686',
        url: 'https://localhistory.vpl.ca/link/photos554',
        note: 'Catalogue lead for bus no. 24 at the B.C. Motor Transportation garage. Not independently authenticated as a company logo.' },
      { title: 'Vancouver Public Library · 1938 Pacific Stage Lines bus, accession 24537',
        url: 'https://localhistory.vpl.ca/link/photos45021',
        note: 'Catalogue lead for a dated operating artifact; no exclusive legal-company artwork is attributed.' }
    ],
    nextAction: 'Verify incorporation, later ownership and legal end; examine the original bus photographs before attributing any livery.',
    note: 'A separate bus company, documented as a wholly owned Railway subsidiary in 1950 and in the 1954 roster. The Public Utilities Commission order of 20 September 1950 allowed Railway to end regular passenger rail between New Westminster and Chilliwack on condition that its subsidiary provide bus service. The order was approved on 22 September, and Railway retained freight service. Incorporation, any later Crown status and legal dissolution are unverified.',
    relations: [
      { subject: 'bc-electric-railway-company', type: 'owned-by', label: 'Wholly owned by Railway · documented in 1950 and the 1954 report' }
    ]
  }
]
