const source = (id, title, url, date) => ({ id, title, url, date })
const ref = (sourceId, page, locator) => ({ sourceId, ...(page ? { page } : {}), ...(locator ? { locator } : {}) })

const sources = [
  source('e-team-stewardship', 'Community Stewardship: A Guide to Establishing Your Own Group, Environment Youth Team entry headed June 1994', 'https://waves-vagues.dfo-mpo.gc.ca/library-bibliotheque/189954.pdf'),
  source('act', 'Build BC Act, S.B.C. 1993, c. 3', 'https://www.bclaws.gov.bc.ca/civix/document/id/94consol18/94consol18/93003', '1993-05-26'),
  source('audit', 'Auditor General of British Columbia · Report on the 1994/95 Public Accounts', 'https://www.oag.bc.ca/app/uploads/sites/963/2024/08/OAGBC-19951001-observations-on-financial-reporting.pdf', '1995'),
  source('hansard', 'B.C. Hansard · Ministry of Employment and Investment estimates', 'https://lims.leg.bc.ca/hdms/file/Debates/35th3rd/19940630am-Hansard-v17n4.htm', '1994-06-30'),
  source('community-ad', 'Gulf Islands Driftwood · BC 21 Community Projects advertisement', 'https://saltspringarchives.com/driftwood/1994/v35n9March2-1994A.pdf', '1994-03-02'),
  source('highway-agreement', 'Highway Constructors Ltd. agreement cover, reproduced in Lessons Learned and Best Practices', 'https://policygroupontradeswomen.org/wp-content/uploads/2021/12/Braundy-Lessons-Learned-and-Best-Practices-2018-Nov-29.pdf', '1994-06-17'),
  source('power-smart-ad', 'Gulf Islands Driftwood · BC 21 and Power Smart advertisement', 'https://saltspringarchives.com/driftwood/1995/v36n11MArch15-1995A.pdf', '1995-03-15'),
  source('mackenzie', 'HMCS Mackenzie artificial reef souvenir pamphlet', 'https://www.forposterityssake.ca/RCN-DOCS/RCND0812.pdf', '1995-09-17'),
  source('now-audit', 'Auditor General of British Columbia · Review of NOW Communications Group contracts', 'https://www.oag.bc.ca/app/uploads/sites/963/2024/08/OAGBC-19950501-NOW-communications-group.pdf', '1995-05'),
  source('nukko', 'Ministry of Education · Nukko Lake Elementary groundbreaking', 'https://archive.news.gov.bc.ca/releases/archive/pre2001/1995/nr05-08-95.asp', '1995-08-09'),
  source('internet', 'Ministry of Women’s Equality · BC 21 Community Internet Training Program', 'https://archive.news.gov.bc.ca/releases/archive/pre2001/1996/960411-weq.asp', '1996-04-11'),
  source('build-bc-estimates', 'British Columbia · 2004/05 Estimates, Other Appropriations', 'https://www.bcbudget.gov.bc.ca/2004/est/40-47_Other_Appropriations.html', '2004'),
  source('build-bc-repeal', 'BC Laws · Build BC Act point-in-time record', 'https://www.bclaws.gov.bc.ca/civix/document/id/consol21/consol21/96040_pit', '2004-12-31'),
  source('transportation-act', 'Transportation Act, S.B.C. 2004, c. 44, section 25', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/04044_01#section25', '2004-12-31'),
  source('hydro-tender-ad', 'Gulf Islands Driftwood · BC Hydro invitation to tender', 'https://saltspringarchives.com/driftwood/1995/v36n25june21-1995A.pdf', '1995-06-21'),
  source('ferries-ad', 'Gulf Islands Driftwood · BC Ferries expansion advertisement', 'https://saltspringarchives.com/driftwood/1995/v36n14April5-1995.pdf', '1995-04-05'),
  source('courts', 'Ministry of Attorney General · Prince George Law Courts backgrounder', 'https://archive.news.gov.bc.ca/releases/archive/pre2001/1997/9709sept/96PGcrt.asp', '1997')
]

const artwork = [
  ['period-punctuation', 'Colour · period punctuation', 'The outlined slogan follows the punctuation seen on dated standard prints: “Building B.C.”'],
  ['standard', 'Colour · unpunctuated reference', 'The unpunctuated treatment follows the supplied colour reference.'],
  ['symbol', 'Colour · square only', 'Modern isolated square for comparison, not a separately dated historical lockup.'],
  ['monochrome', 'Monochrome reconstruction', 'Modern monochrome comparison, not an authenticated period print master.']
].map(([name, label, caption]) => ({
  file: `initiatives/bc-21/${name}.svg`, label, caption,
  alt: name === 'symbol' ? 'White BC and yellow 21 in a blue square' : 'BC 21 square with the Building B.C. for the 21st Century slogan',
  evidenceType: 'vector-reconstruction', downloadLabel: 'reconstructed SVG',
  sourceId: 'highway-agreement', sourcePage: 97, sourceLocator: 'PDF page 97, period reference for the arrangement'
}))

export const bc21Detail = (entry) => ({
  id: entry.id, title: entry.title, sources,
  hero: { title: entry.title, eyebrow: entry.subtitle, description: entry.summary, image: entry.cover, caption: entry.cover.caption },
  relatedLinks: [
    { label: 'BC Transportation Financing Authority', to: { view: 'government', node: 'bc-transportation-financing-authority', year: 1994 } },
    { label: 'Ministry of Employment and Investment', to: { view: 'government', node: 'ministry-of-employment-and-investment-1993', year: 1994 } },
    { label: 'Power Smart initiative', to: { view: 'initiatives', initiative: 'power-smart' } },
    { label: 'Environment Youth Team: BC 21-funded youth employment', to: { view: 'initiatives', initiative: 'environment-youth-team' } }
  ],
  sections: [
    { id: 'marks', label: 'Logos', type: 'records', layout: 'marks', title: 'BC 21 and its printed variants',
      notice: 'The downloadable drawings are reconstructions. No original vector master, confirmed brand colours, exact slogan typeface or retirement date has been established.',
      records: [
        { id: 'bc21-standard-mark', title: 'Building B.C. for the 21st Century', kind: 'program-identity',
          description: 'White BC and yellow 21 sit inside a blue square above a three-line slogan. The colour values and serif typeface are approximations. A five-specimen overlay informed revisions to the numerals; the final B and C have equal 44.5-unit side margins within the 1,000-unit field.',
          images: artwork, sourceRefs: [ref('highway-agreement', 97, 'Reproduced agreement cover'), ref('mackenzie', 3), ref('hydro-tender-ad', 43, 'Monochrome standard logo on tender notice; page scan'), ref('ferries-ad', 16, 'Monochrome standard logo on BC Ferries advertisement; page scan')] },
        { id: 'bc21-community-projects-mark', title: 'BC 21 Community Projects', kind: 'program-identity', statusLabel: 'Period scan · original vector sought',
          description: 'The grant advertisement adds COMMUNITY above the square and PROJECTS down its right edge. It is not the standard BC 21 lockup.',
          sourceRefs: [ref('community-ad', 11, 'Printed page A11, grant advertisement')] },
        { id: 'bc21-power-smart-mark', title: 'BC 21 and Power Smart', kind: 'program-identity', statusLabel: 'Period scan · original vector sought',
          description: 'A distinct joint advertisement links energy conservation and employment. The standalone Power Smart identity is documented separately.',
          sourceRefs: [ref('power-smart-ad', 20, 'Printed page A20, joint advertisement')],
          links: [{ label: 'Power Smart initiative', url: '?view=initiatives&initiative=power-smart' }] }
      ] },
    { id: 'program', label: 'Program', type: 'records', title: 'Four kinds of investment',
      description: 'The Auditor General identified four components. The Ministry of Employment and Investment coordinated the overall initiative.',
      records: [
        { id: 'economic-development', title: 'Economic development', description: 'Community projects, resource and environmental work, science and technology, and community enhancement. An Environment Youth Team entry headed June 1994 explicitly identifies that youth employment program as BC 21-funded.',
          sourceRefs: [ref('audit', 132, 'Printed page 131, Exhibit 8.1'), ref('e-team-stewardship', 68, 'Printed pp. 62–63; PDF pp. 68–69')],
          links: [{ label: 'BC E-Team program and pin', url: '?view=initiatives&initiative=environment-youth-team' }] },
        { id: 'social-capital', title: 'Social capital', description: 'Capital spending on public infrastructure, including education, health and justice facilities.', sourceRefs: [ref('audit', 132)] },
        { id: 'transportation', title: 'Transportation', description: 'The BC Transportation Financing Authority planned and financed transportation infrastructure.', sourceRefs: [ref('act'), ref('audit', 132)] },
        { id: 'crown-investment', title: 'Crown corporation investment', description: 'The initiative coordinated Crown corporations’ investment with regional development, local purchasing and skills development.', sourceRefs: [ref('audit', 132)] }
      ] },
    { id: 'timeline', label: 'Timeline', type: 'timeline', title: 'From legislation to projects', records: [
      { id: 'build-bc-act', date: '1993-05-26', title: 'Build BC Act receives Royal Assent', description: 'The Act provided for the Committee on Building British Columbia’s Future, created the Build BC Special Account with an opening $100 million, and established the BC Transportation Financing Authority.', sourceRefs: [ref('act')] },
      { id: 'community-projects-launch', date: '1993-09-03', title: 'Community Projects announced', description: 'The provincial announcement provided up to $20 million in fiscal 1993/94 for community facilities. This date is for the grant program, not the whole BC 21 initiative.', sourceRefs: [ref('audit', 133, 'Printed page 132')] },
      { id: 'tender-identity', date: '1994-06-30', title: 'Legislature discusses BC 21 on tender ads', description: 'In estimates, Glen Clark discussed the mark on B.C. Buildings Corporation tenders as a sign that projects had been reviewed within the coordinated investment strategy.', sourceRefs: [ref('hansard')] },
      { id: 'nukko-lake-school', date: '1995-08-09', title: 'Nukko Lake Elementary addition begins', description: 'The Province announced construction of a $4.4 million addition, with funding coordinated through BC 21’s consolidated capital planning process.', sourceRefs: [ref('nukko')] },
      { id: 'internet-training', date: '1996-04-11', title: 'Community Internet Training Program announced', description: 'The $500,000 program aimed to help about 145 community organizations get online and train new users.', sourceRefs: [ref('internet')] },
      { id: 'prince-george-law-courts', date: '1997', title: 'Prince George Law Courts completion documented', description: 'The provincial backgrounder identifies the completed $29.9 million courthouse as a BC 21 initiative and records 160 person-years of employment.', sourceRefs: [ref('courts')] },
      { id: 'build-bc-account-closed', date: '2004-03-31', title: 'Build BC Special Account eliminated', description: 'The provincial estimates record the closing of the account. This is a funding milestone, not a date for the end of BC 21 branding.', sourceRefs: [ref('build-bc-estimates', null, 'Build BC special account')] },
      { id: 'build-bc-act-repealed', date: '2004-12-31', title: 'Build BC Act repealed; financing authority continued', description: 'The Transportation Act repealed the Build BC Act and continued the BC Transportation Financing Authority under section 25. The repeal did not dissolve the authority or establish when the BC 21 logo fell out of use.', sourceRefs: [ref('build-bc-repeal'), ref('transportation-act')] }
    ] },
    { id: 'sources', label: 'Sources', type: 'sources', title: 'Legislation, audit and period specimens',
      description: 'The May 1995 audit documents NOW Communications’ work on BC 21 communications and signage. It is a lead for production files, not proof of logo authorship.', records: sources }
  ]
})
