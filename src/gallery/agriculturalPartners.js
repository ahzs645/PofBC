// The province's program funders, the industry council and its delivery company appear
// together in publications. Each mark belongs to the organization named on it.
const iaf = 'investment-agriculture-foundation'
const ard = 'bc-agricultural-research-development-corporation'
const council = 'bc-agriculture-council'
const wali = 'western-agriculture-labour-initiative'
const classroom = 'bc-agriculture-in-the-classroom-foundation'
const wineAuthority = 'british-columbia-wine-authority'
const wineCertification = 'bc-vqa'
const grapeCouncil = 'bc-wine-grape-council'
const grapeAssociation = 'bc-grapegrowers-association'
const iafName = 'Investment Agriculture Foundation of British Columbia'
const ardName = 'BC Agricultural Research & Development Corporation'
const archive = 'https://iafbc.ca/wp-content/uploads/2026/07/'
const waterGuide = 'https://www.bcclimatechangeadaptation.ca/app/uploads/BF01-Resource-Summary-Water-Management-Resources-Agriculture-BC-2021.pdf'
const waterPage = 'https://www.bcclimatechangeadaptation.ca/library/transferring-knowledge-about-water-management/'
const councilReport = 'https://bcac.ca/wp-content/uploads/2022/04/BCAC-Annual-Report-2022.pdf'
const audit = 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/agriculture-and-seafood/animal-and-crops/crop-production/tree-fruit-stabilization-plan/analysis_and_audit_of_organizations.pdf'
const anniversary = 'https://bcac.ca/wp-content/uploads/2022/04/2022-Gala-Program.pdf'
const climate = 'https://www.bcclimatechangeadaptation.ca/about-us/'
const orgbook = 'https://orgbook.gov.bc.ca/api/v4/topic/'
const launch = archive + 'IAF-2020-AnnualReport_FINAL.pdf'
const report2010 = archive + 'IAFBC_2010_AR_English_web.pdf'
const report2019 = archive + 'IAF-2019-AnnualReport_Web_Updated_compressed.pdf'
const report2021 = archive + 'Annual-Report-2021-Final_Web.pdf'
const registerLink = (title, url) => ({ title, url })
const transferSource = registerLink('BC Agriculture Council, Annual Report 2021, p. 18. The board’s decision and December handover', councilReport)
const auditSource = registerLink('BC tree fruit sector review, Analysis + Audit of Organizations (2021), pp. 3–4, 11', audit)
const wineAuthorityName = 'British Columbia Wine Authority'
const grapeCouncilGuide = 'https://bcwgc.org/wp-content/uploads/2025/01/BCGWC-Corporate-Logo-Usage-Guide.pdf'
const grapeCouncilName = 'British Columbia Wine Grape Council'
const grapeAssociationName = 'British Columbia Grapegrowers’ Association'
const grapeAssociationSite = 'https://www.grapegrowers.bc.ca/'
const grapeAcreage2014 = 'https://winebc.com/industry/wp-content/uploads/sites/2/2018/02/2014-Acreage-Report.pdf#page=2'
const grapeAssociation2020 = 'https://winebc.com/industry/wp-content/uploads/sites/2/2020/07/BCGA-Update-July-14.pdf#page=1'
const wineryGuide2016 = 'https://doczz.net/doc/2131043/2016-bc-winery-touring-guide---british-columbia-wine-inst...'
const bcDnaRelease = 'https://archive.news.gov.bc.ca/releases/news_releases_2013-2017/2015AGRI0056-001347.htm'
const naramataReport = 'https://winewitandwisdomswe.com/wp-content/uploads/2019/05/Recommendation-Naramata-Bench-GI.pdf'
const tasteRoot = 'https://www.bcldb.com/'
const tasteSpring2007 = tasteRoot + 'files/2007%20Spring%20Taste.pdf'
const tasteFall2007 = tasteRoot + 'sites/default/files/2007%20Fall%20Taste.pdf'
const tasteFall2008 = tasteRoot + 'files/2008%20Fall%20Taste.pdf'
const tasteWinter2010 = tasteRoot + 'sites/default/files/optimized2.pdf'
const wineAuthorityAbout = 'https://bcvqa.ca/about/'
const wineRegulation = registerLink('Wines of Marked Quality Regulation, B.C. Reg. 168/2018, ss. 2–3', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/168_2018')
const wineAuthorityAppointment = registerLink('Province of BC, interim board announcement, November 25, 2005', 'https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2005AL0024-001093.htm')
const grapeCouncilHistory = 'https://mail.bcwgc.org/about-bcwgc'
const grapeCouncilCrop2017 = 'https://winebc.com/industry/wp-content/uploads/sites/2/2018/06/BC-Wine-Grape-Council-2017-Annual-Crop-Report_FINAL.pdf'
const grapeCouncilCrop2023 = 'https://bcwgc.org/wp-content/uploads/2025/02/2023-BC-Wine-Grape-Council-Crop-Assessment_FINAL_0.pdf'
const wineAnniversary = 'https://winebc.com/industry/wp-content/uploads/sites/2/2020/08/FISCAL-2020-Q4-report.pdf#page=6'
const wineInfographic = 'https://winebc.com/wp-content/uploads/2020/01/BCWI-30th-Then-Now-Infographic-5_5x8_5-screen.pdf'
const wineStrategicPlan = 'https://winebc.com/industry/wp-content/uploads/sites/2/2020/05/F2021-Strategic-Plan-FINAL.pdf'
const wineAuthorityHistory = 'The Province and industry announced an interim board to establish the Authority on November 25, 2005. It administers the provincial Wines of Marked Quality certification program, including BC VQA, and enforces the applicable wine and labelling standards.'
const wineCertificationHistory = 'British Columbia’s wine industry introduced BC VQA standards in 1990. Preceding regulations appointed the British Columbia Wine Authority as administrator of the provincial wines-of-marked-quality program in 2005. The current regulation continues that program. BC Liquor Stores illustrated its VQA wine indicator with a grape cluster in 2007 and white lettering on green in 2008. The Institute promoted BC VQA with its BC DNA campaign in 2015. The Authority used the monochrome wineglass on a 2019 report, and the Institute launched a 30th-anniversary design in January 2020.'
const grapeCouncilNote = 'Mainland growers approved forming the Council in a 2006 plebiscite. A provincial regulation and levy order followed on October 12, 2006. Its mandate includes viticulture and winemaking research and education. The 2014 acreage and 2017 crop reports show its circular grape crest. The report for the 2023 vintage shows the replacement map-and-bottle artwork.'
const grapeAssociationNote = 'The association dates its foundation to 1961. It represents wine grape producers on agricultural issues and manages the Okanagan–Similkameen Starling Control Program. The 2014 acreage survey credits the association, the Wine Grape Council and the Wine Institute separately. The association’s July 2020 bulletin and current site use the grape cluster and “A taste of our own”.'

const iafHistory = 'Incorporated as a BC nonprofit society in October 1996, the Foundation manages federal and provincial funding for agriculture. In 1997 it funded the working group that established BC Agriculture Council. Canada’s 2007 inventory listed IAF as a shared-governance corporation with one federally appointed director out of 15. From 2008 IAF and the Council, through ARDCorp, jointly delivered climate adaptation programming. In December 2021 IAF took over delivery of the Environmental Farm Plan, Beneficial Management Practices and Climate & Agriculture Initiative BC programs. Its 2023/24 accounts identify 15 member organizations and a board of ten directors from across agriculture.'
const ardHistory = 'BC Corporate Registry dates the company’s registration to January 1984. By 2011 BC Agriculture Council wholly owned ARDCorp. It delivered government-funded programs for farmers, including environmental farm planning, climate adaptation and food traceability. The Council chose to concentrate on advocacy in June 2021. With the ministry’s agreement, three programs moved to IAF in December. The registry continues to list the company as active.'

export const AGRICULTURAL_PARTNER_FAMILY = {
  id: 'agricultural-partners', label: 'Agricultural program partners',
  description: 'Industry organizations and nonprofit societies that administer publicly funded agricultural programs, and their documented relatives.'
}

const subject = (id, name, kind, fields) => ({
  id, name, label: name, kind, family: AGRICULTURAL_PARTNER_FAMILY.id, scope: 'institution',
  graphNode: null, priority: 3, salaryEmployers: [], collectionIds: [], relations: [], ...fields
})

export const AGRICULTURAL_PARTNER_SUBJECTS = [
  subject(iaf, iafName, 'nonprofit-society', {
    aliases: ['IAF', 'B.C. Investment Agriculture Foundation'], collectionIds: ['collected-' + iaf],
    relations: [
      { type: 'related-to', subject: council, label: 'Funded the working group that established the Council in 1997' }
    ],
    sources: [
      registerLink('IAF 2023/24 audited statements, note 1, p. 20. Society, members, directors and funding', archive + 'IAF-Annual-Report-2023-24.pdf'),
      registerLink('BC Corporate Registry, society S0036049', orgbook + '2156151/credential-set'),
      registerLink('Treasury Board of Canada, 2007 Crown Corporations and Other Corporate Interests of Canada, p. 146', 'https://publications.gc.ca/collections/collection_2008/tb-ct/BT1-15-2007E.pdf'),
      registerLink('BC Agriculture Council’s 25th anniversary account, p. 6', anniversary),
      registerLink('Climate Change Adaptation Program history, joint delivery from 2008', climate),
      registerLink('IAF announcement of EFP and BMP transfer, January 2022', 'https://iafbc.ca/cap-efp-bmp-program-update/'),
      transferSource, registerLink('IAF 2020 Annual Report, back cover. New logo launched in January 2021', launch),
      registerLink('IAF logo use guidelines and current colourways', 'https://iafbc.ca/wp-content/uploads/2026/08/IAF-Logo-Use-Guidelines.pdf')
    ],
    note: iafHistory, nextAction: 'Identify the designer and introduction date of the curled leaves, and locate the original colour master.'
  }),
  subject(ard, ardName, 'corporate-subsidiary', {
    aliases: ['ARDCorp', 'B.C. Agricultural Research & Development Corporation'], collectionIds: ['collected-' + ard],
    relations: [
      { type: 'owned-by', subject: council, label: 'Wholly owned subsidiary documented in 2011 and 2021' },
      { type: 'transferred-operations-to', subject: iaf, label: 'Environmental Farm Plan, Beneficial Management Practices and Climate & Agriculture Initiative BC, December 2021' }
    ],
    sources: [
      registerLink('BC Corporate Registry, company BC0273604. Registration and status', orgbook + '279398/credential-set'),
      registerLink('Province of BC, November 2011. ARDCorp ownership and the agrifood portal', 'https://news.gov.bc.ca/releases/2011AGRI0043-001537'),
      registerLink('BC Bioenergy Network, ARDCorp’s Renewable Agri-Energy Initiative established in 2009', 'https://bcbioenergy.ca/what-we-do/capacity-building-portfolio/ardcorp/'),
      auditSource, transferSource, registerLink('BC Agriculture Council, October 2022. Separating advocacy and program delivery', 'https://bcac.ca/wp-content/uploads/2023/02/MLA-Newsletter-October-2022.pdf'),
      registerLink('ARDCorp’s own notice of the handover', 'https://ardcorp.ca/')
    ],
    note: ardHistory, nextAction: 'Identify the company’s original owners, when the Council acquired it, and the first use of the field-furrows logo.'
  }),
  subject(council, 'BC Agriculture Council', 'nonprofit-society', {
    aliases: ['BCAC', 'B.C. Agriculture Council'],
    sources: [registerLink('BC Agriculture Council history, 2022 gala program, p. 6', anniversary), transferSource,
      registerLink('Province of BC, Buy BC licensing agreement with BCAC, 2002', 'https://archive.news.gov.bc.ca/releases/archive/2001-2005/2002AGF0019-000822.htm')],
    note: 'Industry advocacy council established in 1997. BCAC owned ARDCorp and WALI and took responsibility for managing Buy BC under a 2002 agreement.',
    nextAction: 'Compare the Council’s corporate logos across its own annual reports.'
  }),
  subject(wali, 'Western Agriculture Labour Initiative', 'corporate-subsidiary', {
    aliases: ['WALI', 'Western Agriculture Labour Initiative Corporation'],
    relations: [{ type: 'owned-by', subject: council, label: 'Labour-services subsidiary named in the 2021 sector audit' }],
    sources: [auditSource, registerLink('BCAC submission to the Select Standing Committee on Finance, June 2020', 'https://bcac.ca/wp-content/uploads/2021/04/2020-6-26-BCAC-Submission-to-the-Select-Standing-Committee-on-Finance.pdf'), registerLink('WALI website and visual identity', 'https://walicanada.ca/')],
    note: 'A separate Council subsidiary works with employers and governments on agricultural labour, including seasonal workers.',
    nextAction: 'Locate dated WALI artwork issued in its own name.'
  }),
  subject(classroom, 'BC Agriculture in the Classroom Foundation', 'nonprofit-society', {
    aliases: ['BCAITC'],
    sources: [registerLink('Foundation history, charitable status and provincial school fruit and vegetable program', 'https://www.bcaitc.ca/our-story')],
    note: 'Founded in 1992 and registered as a society in 1999, this charity works with provincial ministries on the BC School Fruit & Vegetable Nutritional Program.',
    nextAction: 'Document the foundation’s own marks separately from the school program and national organization.'
  }),
  subject(wineAuthority, wineAuthorityName, 'independent-regulator', {
    aliases: ['BC Wine Authority', 'BCWA'], collectionIds: ['collected-' + wineAuthority],
    sources: [wineAuthorityAppointment, wineRegulation, registerLink('Authority mandate and responsibilities', wineAuthorityAbout)],
    note: wineAuthorityHistory, nextAction: 'Locate a native vector and the earliest dated use of the BCWA signature.'
  }),
  subject(wineCertification, 'BC VQA', 'service-brand', {
    aliases: ['British Columbia Vintners Quality Alliance', 'BC Vintners Quality Alliance', 'Wines of Marked Quality'],
    collectionIds: ['collected-' + wineCertification],
    relations: [{ type: 'operated-by', subject: wineAuthority, label: 'Certification administered by the Wine Authority' },
      { type: 'related-to', subject: 'wine-growers-british-columbia', label: 'Former BC Wine Institute promoted BC VQA and led its 30th anniversary campaign' }],
    sources: [registerLink('Province of BC, 30 years of BC VQA, January 30, 2020', 'https://news.gov.bc.ca/releases/2020AGRI0006-000192'),
      registerLink('Original Wines of Marked Quality Regulation, B.C. Reg. 79/2005, ss. 2–4', 'https://www.bclaws.gov.bc.ca/civix/document/id/loo75/loo75/79_2005'),
      wineRegulation, registerLink('BC Liquor Stores, Spring 2007 TASTE, retail symbols', tasteSpring2007 + '#page=3'),
      registerLink('Province of BC, August 2015 BC DNA marketing program', bcDnaRelease),
      registerLink('BC Wine Authority, January 2019 Naramata Bench recommendation, letterhead', naramataReport + '#page=1'),
      registerLink('BC Wine Institute, fiscal 2020 Q4 report, anniversary launch', wineAnniversary)],
    note: wineCertificationHistory, nextAction: 'Find the original vector and earlier dated examples of the wineglass mark, including bottle labels.'
  }),
  subject(grapeCouncil, grapeCouncilName, 'nonprofit-society', {
    aliases: ['BC Wine Grape Council', 'BCWGC'], collectionIds: ['collected-' + grapeCouncil],
    relations: [{ type: 'related-to', subject: wineAuthority, label: 'Listed as an industry resource by the Wine Authority' }],
    sources: [registerLink('Council history and mandate', grapeCouncilHistory),
      registerLink('Province of BC, Order in Council 710/2006, October 12, 2006', 'https://www.bclaws.gov.bc.ca/civix/document/id/lc/bcgaz2/v49n20_272-2006'),
      registerLink('Province of BC, Order in Council 711/2006, mainland grower levy', 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0711_2006'),
      registerLink('Wine Authority industry resource listing', 'https://bcvqa.ca/information/bc-wine-grape-council/'),
      registerLink('2014 BC Wine Grape Acreage Survey Report, acknowledgements', grapeAcreage2014),
      registerLink('2017 Annual Crop Report, cover', grapeCouncilCrop2017 + '#page=1'),
      registerLink('Annual Crop Assessment, 2023 vintage, cover', grapeCouncilCrop2023 + '#page=1')],
    note: grapeCouncilNote, nextAction: 'Find public vector masters and narrow the transition from the circular crest to the map and bottle.'
  }),
  subject(grapeAssociation, grapeAssociationName, 'nonprofit-society', {
    aliases: ['BC Grapegrowers Association', 'BCGA', 'BCGGA', 'BC Grape Growers Association'], collectionIds: ['collected-' + grapeAssociation],
    relations: [{ type: 'related-to', subject: grapeCouncil, label: 'Partner on the 2014 acreage survey' },
      { type: 'related-to', subject: 'wine-growers-british-columbia', label: 'Worked with the former BC Wine Institute on the 2014 acreage survey' }],
    sources: [registerLink('Association website, establishment year and programs', grapeAssociationSite),
      registerLink('Wine Grape Council, Grapegrowers’ Association profile', 'https://bcwgc.org/organization/british-columbia-grapegrowers-association-bcgga/'),
      registerLink('2014 BC Wine Grape Acreage Survey Report, acknowledgements', grapeAcreage2014),
      registerLink('UBC Okanagan, Grapegrowers’ Association archival fonds', 'https://guides.library.ubc.ca/osc/agriculture'),
      registerLink('Association’s July 2020 bulletin, letterhead and logo', grapeAssociation2020)],
    note: grapeAssociationNote, nextAction: 'Look for the original vector and check the Association’s UBC fonds for earlier letterhead and artwork.'
  })
]

const observedDate = '2026-11-25'
const record = (owner, file, fields) => ({
  file: 'identity-collected/' + owner + '/' + file, format: file.split('.').pop(), isVector: file.endsWith('.svg'),
  observedDate, ...fields
})
const vector = { evidenceType: 'native-pdf-vector-extraction', publisher: iafName }
const annual = 'https://iafbc.ca/reports/'
const water2021 = { date: '2021', label: '2021 water-management guide, PDF p. 2. Joint funding acknowledgements', source: waterGuide }
const forageCaseStudy = 'https://bcforagecouncil.ca/wp-content/uploads/2017/11/fi03-on-farm-demonstration-research-case-study-1.pdf'
const forageAcknowledgements = {
  evidenceType: 'native-pdf-vector-extraction', publisher: 'BC Forage Council',
  sourcePage: forageCaseStudy, sourceUrl: forageCaseStudy,
  sourceLocator: 'A Guide to On-Farm Demonstration Research, case study 1, PDF p. 2', specimenDate: '2017'
}
const ardAssets = 'https://ardcorp.ca/wp-content/uploads/'
const wineRecord = (owner, file, fields) => record(owner, file, { observedDate: '2026-12-01', ...fields })
const authorityLogoPdf = 'https://bcvqa.ca/wp-content/uploads/2026/07/BCWA-Logo-1.pdf'
const wineAnniversaryArt = {
  publisher: 'British Columbia Wine Institute', role: 'historical', markRole: 'commemorative', specimenDate: '2020',
  evidenceType: 'native-pdf-vector-extraction', fidelityNote: 'Isolated 42 original outlined elements, including the separator, with MuPDF.'
}
export const AGRICULTURAL_PARTNER_BODIES = [
  {
    id: iaf, name: iafName, shortName: 'Investment Agriculture Foundation', kind: 'nonprofit-society',
    shelf: 'partners', cover: 'iaf-field-monogram', graphNode: null, current: true, from: 1996, notes: iafHistory, status: 'asset-collected',
    assets: [
      record(iaf, 'curled-leaves-horizontal.svg', {
        ...forageAcknowledgements,
        id: 'iaf-curled-leaves', label: 'Curled leaves and stacked name', designLabel: 'Curled leaves and stacked name',
        versionLabel: 'Sage and black · SVG',
        sha256: '558e7b5785c843e8a3d196210f40dce887c577c79b6c55706c65fa47cb8ed397',
        notes: 'Two curled leaves form a circle beside three lines of lettering and the italic “of British Columbia”. The same signature appears in the 2021 water-management guide.',
        fidelityNote: 'All 52 native vector paths isolated from the funding acknowledgements. The PDF metadata dates the specimen to 2017.'
      }),
      record(iaf, 'curled-leaves-horizontal.png', {
        id: 'iaf-curled-leaves-water-guide', variantOf: 'iaf-curled-leaves', label: 'Curled leaves and stacked name in the water guide',
        versionLabel: 'Water guide · PNG', publisher: 'BC Climate Change Adaptation Program',
        sourcePage: waterPage, sourceUrl: waterGuide, sourceLocator: 'Funding acknowledgements, PDF p. 2', specimenDate: '2021',
        sha256: '3c72c6f9e373cb59b3d93d3bcc559b147e364b2416f8ab5081696b5cb27782e5',
        notes: 'Two curled leaves form a circle beside three lines of lettering and the italic “of British Columbia”. The guide identifies IAF and ARDCorp as joint administrators of the project funding.',
        fidelityNote: '192 × 96 pixel crop of the original embedded colour acknowledgement strip. The library dates the resource to 2021. The available PDF has a later cover and February 2022 metadata.'
      }),
      record(iaf, 'curled-leaves-horizontal-white.svg', {
        ...vector, id: 'iaf-curled-leaves-white', label: 'White curled leaves and name', variantOf: 'iaf-curled-leaves', versionLabel: 'White',
        sourcePage: annual, sourceUrl: report2019, sourceLocator: '2019 Annual Report, front cover', specimenDate: '2019', darkBackground: true,
        sha256: '4b8dde6bdfe50a253b160c886ec8c54c4048955506d5d81eb448dd212d09f765',
        notes: 'The Foundation used a white version of the horizontal curled leaves on its 2019 annual report.',
        fidelityNote: 'All 52 original white vector paths isolated from the cover.'
      }),
      record(iaf, 'curled-leaves-stacked.svg', {
        ...vector, id: 'iaf-curled-leaves-stacked', label: 'Curled leaves above the name',
        sourcePage: annual, sourceUrl: report2010, sourceLocator: '2010 Annual Report, front cover', specimenDate: '2010',
        sha256: 'd85062df7ea8f6f5c14857d7617aede64d950855fca3f2d73af9829efd267b7e',
        notes: 'In the 2010 report the leaf emblem sits above the stacked name on a green cover panel.',
        fidelityNote: 'Original 52 vector paths. The white and black artwork retains its published inks.'
      }),
      record(iaf, 'iaf-monogram.svg', {
        ...vector, publisher: 'BC Climate Change Adaptation Program', id: 'iaf-field-monogram', label: 'IAF monogram',
        sourcePage: waterPage, sourceUrl: waterGuide, sourceLocator: 'Replacement cover, PDF p. 1', specimenDate: '2022',
        alsoSeen: [{ date: '2021', label: '2020 Annual Report, front and back covers. January 2021 launch', source: launch }],
        sha256: '67e257b281f1ab98bf5e36938da900182775a7ef539910ef6466a3cc386a6e8e',
        notes: 'A field crosses the IAF initials beside the full name. The Foundation dates the new design’s launch to January 2021.',
        fidelityNote: '35 original coloured paths from the available guide’s cover. The PDF metadata dates that edition to February 2022.'
      }),
      record(iaf, 'iaf-25-years-white.svg', {
        ...vector, id: 'iaf-25-years', label: 'IAF 25th anniversary',
        sourcePage: annual, sourceUrl: report2021, sourceLocator: '2021 Annual Report, front cover', specimenDate: '2021', darkBackground: true,
        sha256: 'b08214b2349533c737e1ae658bf364ca7a659edbae61f839711426205102c92c',
        notes: 'A thin rule divides the new IAF name and monogram from “25 YEARS 1996–2021”.',
        fidelityNote: 'Original 53 outlined shapes from the Foundation’s anniversary report.'
      })
    ]
  },
  {
    id: ard, name: ardName, shortName: 'ARDCorp', kind: 'corporate-subsidiary',
    shelf: 'partners', graphNode: null, current: true, from: 1984, notes: ardHistory, status: 'asset-collected',
    assets: [
      record(ard, 'field-furrows.svg', {
        ...forageAcknowledgements,
        id: 'ardcorp-field-furrows', label: 'ARDCorp field furrows', designLabel: 'ARDCorp field furrows', versionLabel: 'Full colour · SVG',
        sha256: 'e5c5bddcac8d18749c1b797e5a4ff05e0a9a95ae9f0ed7ad60919b81af2a0f56',
        notes: 'Three green furrows sweep beneath the grey lowercase name. The small lettering identifies the BC Agricultural Research & Development Corporation.',
        fidelityNote: 'All 54 native vector paths isolated from the funding acknowledgements. The PDF metadata dates the specimen to 2017.'
      }),
      record(ard, 'field-furrows.png', {
        id: 'ardcorp-field-furrows-media', variantOf: 'ardcorp-field-furrows', label: 'ARDCorp field furrows media attachment', versionLabel: 'Full colour · PNG',
        publisher: ardName, sourcePage: 'https://ardcorp.ca/ardcorp_logo_cymk/', sourceUrl: ardAssets + '2018/09/ARDCORP_Logo_CYMK.png', sourceDate: '2018-09-21',
        alsoSeen: [water2021, { date: '2021', label: 'BC Agriculture Council, Annual Report 2021, p. 18', source: councilReport }],
        sha256: '36f02345fd80e9ed56d9f9f9cbb579c4db2b6e73481d476d4d0ccf7e5ded9c7a',
        notes: 'Three green furrows sweep beneath the grey lowercase name. The small lettering identifies the BC Agricultural Research & Development Corporation.',
        fidelityNote: 'Original transparent 917 × 555 PNG published by ARDCorp. The date is the media-library record.'
      }),
      record(ard, 'field-furrows-reversed.png', {
        id: 'ardcorp-field-furrows-reversed', variantOf: 'ardcorp-field-furrows', versionLabel: 'White', label: 'White field furrows',
        publisher: ardName, sourcePage: 'https://ardcorp.ca/ardcorp_logo_rev/', sourceUrl: ardAssets + '2017/11/ARDCORP_Logo_REV.png', sourceDate: '2017-11-08', darkBackground: true,
        sha256: '30b7ffa0b8286b0aad2878279eb31c52c104a7e29562e6abe2d04a690ed1c34d',
        notes: 'The white signature retains the expanded name and all three field furrows.',
        fidelityNote: 'Original transparent 917 × 555 reversed PNG published by ARDCorp. The date is the media-library record.'
      })
    ]
  },
  {
    id: wineAuthority, name: wineAuthorityName, shortName: 'BC Wine Authority', kind: 'independent-regulator',
    shelf: 'partners', cover: 'bcwa-purple-wordmark', graphNode: null, current: true, from: 2005, notes: wineAuthorityHistory, status: 'asset-collected',
    assets: [
      wineRecord(wineAuthority, 'bcwa-purple.png', {
        id: 'bcwa-purple-wordmark', label: 'BCWA acronym and full name', versionLabel: 'Purple · PNG',
        darkVariant: 'bcwa-reversed-wordmark',
        publisher: wineAuthorityName, sourcePage: 'https://bcvqa.ca/bcwa-logo-2/', sourceUrl: authorityLogoPdf,
        sourceLocator: 'Authority logo attachment, PDF p. 1', sourceDate: '2026-07-09', sourceGround: 'light',
        sha256: '8868547daeed004eb860122f9f4263e3a862e9eaafe7860d71ec97bf32ada5d0',
        evidenceType: 'published-raster', role: 'current',
        notes: 'The purple BCWA initials sit above the regulator’s full name.',
        fidelityNote: 'Cropped to 270 × 96 from the attached PDF’s original 363 × 166 bitmap to remove its frame and shadow. The date is the upload date.'
      }),
      wineRecord(wineAuthority, 'bcwa-reversed.png', {
        id: 'bcwa-reversed-wordmark', label: 'BCWA acronym and full name in white', variantOf: 'bcwa-purple-wordmark', versionLabel: 'White · PNG',
        publisher: wineAuthorityName, sourcePage: wineAuthorityAbout,
        sourceUrl: 'https://bcvqa.ca/wp-content/uploads/2020/02/logo_bcwa_white-1.png', sourceLocator: 'Authority website masthead',
        sourceGround: 'dark', darkBackground: true, evidenceType: 'published-raster', role: 'current',
        sha256: '765a6e0cd835b4423611dc2b54c1871ebfd43d78642efa71539659820c37d7a0',
        fidelityNote: 'The Authority’s original transparent 200 × 79 site image.'
      })
    ]
  },
  {
    id: wineCertification, name: 'BC VQA', kind: 'service-brand',
    shelf: 'partners', cover: 'bc-vqa-glass', graphNode: null, current: true, from: 1990, notes: wineCertificationHistory, status: 'asset-collected',
    assets: [
      wineRecord(wineCertification, 'bc-vqa-glass.png', {
        id: 'bc-vqa-glass', label: 'BC VQA wineglass and expanded name', versionLabel: 'Black and gold · PNG',
        designLabel: 'BC VQA wineglass and expanded name',
        publisher: wineAuthorityName, sourcePage: wineAuthorityAbout, sourceUrl: 'https://bcvqa.ca/wp-content/uploads/2024/03/BCVQA-Logo-Colour.png',
        sourceLocator: 'Authority website, colour BC VQA artwork', sourceGround: 'light', evidenceType: 'published-raster', role: 'current',
        sha256: 'b5dc03fb741fa4d47a2073a1ac9455c44176c7f6fddddbeb20bca634591fcbbb',
        notes: 'Gold BC and black VQA lettering form part of a wineglass. The full certification name sits below.',
        fidelityNote: 'Original 663 × 740 transparent PNG served by the Authority.'
      }),
      wineRecord(wineCertification, 'bc-vqa-glass-monochrome-2019.png', {
        id: 'bc-vqa-glass-monochrome-2019', variantOf: 'bc-vqa-glass', label: 'Monochrome BC VQA wineglass on Authority letterhead',
        versionLabel: '2019 letterhead · PNG', publisher: wineAuthorityName, sourcePage: naramataReport + '#page=1', sourceUrl: naramataReport,
        sourceLocator: 'Naramata Bench recommendation, letterhead on PDF p. 1', specimenDate: '2019-01-28',
        sourceGround: 'light', role: 'historical', evidenceType: 'printed-source-crop',
        sha256: '9fffe34ab56c1cb5ae3c9b1ec472abb16b86ba51d2c5788e7bef52a565f79e08',
        notes: 'The Authority’s report pairs the certification wineglass with its own letterhead.',
        fidelityNote: '205 × 192 crop at the bitonal scan’s effective resolution. The irregular edges are present in the scan.'
      }),
      wineRecord(wineCertification, 'bc-vqa-retail-2007.png', {
        id: 'bc-vqa-retail-2007', label: 'VQA Wines retail badge with grape cluster', publisher: 'BC Liquor Stores',
        sourcePage: tasteSpring2007 + '#page=3', sourceUrl: tasteSpring2007, sourceLocator: 'Spring 2007 TASTE, “Our Symbols” legend, PDF p. 3',
        specimenDate: 'Spring 2007', sourceGround: 'light', role: 'historical', markRole: 'decorative', evidenceType: 'printed-source-crop',
        sha256: '3a38e02cdfae533da526251177ebe925678e9cded7f3577f43e12303fb0f2788',
        notes: 'The BC Liquor Stores editorial badge places the stylized bc grape cluster above VQA WINES on a shaded grey circle.',
        fidelityNote: 'Rendered the original 11.35-point emblem to preserve its paths, image fragments and shading as printed.',
        alsoSeen: [{ date: 'Fall 2007', label: 'Fall 2007 TASTE, “Our Symbols” legend, PDF p. 3', source: tasteFall2007 + '#page=3' }]
      }),
      wineRecord(wineCertification, 'bc-vqa-retail-green-2008.png', {
        id: 'bc-vqa-retail-green-2008', label: 'Green VQA Wines retail badge', publisher: 'BC Liquor Stores',
        sourcePage: tasteFall2008 + '#page=4', sourceUrl: tasteFall2008, sourceLocator: 'Fall 2008 TASTE, “Our Symbols” legend, PDF p. 4',
        specimenDate: 'Fall 2008', sourceGround: 'dark', darkBackground: true, role: 'historical', markRole: 'decorative', evidenceType: 'printed-source-crop',
        sha256: 'e5d5d6de3192f571bb0624d86416e802e9b7cd98364469f3595dfffeccf60a82',
        notes: 'White VQA WINES lettering sits on a glossy green disc, with the original purple page visible around the icon.',
        fidelityNote: 'Rendered the original print region to retain the white paths, placed shading and original background.',
        alsoSeen: [{ date: 'Winter 2010', label: 'Winter TASTE with December 2010 product listings, “Our Symbols”, PDF p. 4', source: tasteWinter2010 + '#page=4' }]
      }),
      wineRecord(wineCertification, 'bc-vqa-dna-campaign-2016.svg', {
        id: 'bc-vqa-dna-campaign-2016', label: 'BC VQA. Or you could call it BC DNA.', publisher: 'British Columbia Wine Institute',
        sourcePage: wineryGuide2016, sourceUrl: wineryGuide2016, sourceLocator: '2016 Winery Touring Guide, PDF p. 23, advertising headline',
        specimenDate: '2016', sourceGround: 'dark', darkBackground: true, role: 'historical', markRole: 'campaign',
        evidenceType: 'native-pdf-vector-extraction', sha256: '02d674bfc88a0ab2205ba742672aec11bb3c0dd5367c24a59c806abc8a14ba9b',
        notes: 'The all-caps headline appeared in the 2015 Buy Local campaign as part of the Institute’s celebration of 25 years of BC VQA.',
        fidelityNote: 'Outlined 35 native glyph placements in their original positions. The surrounding photograph and other marks are outside the extract.',
        extraction: { method: 'Kept the original PDF text positions and outlined the glyphs with MuPDF.', pdfPage: 23, pdfBounds: [284, 17, 556, 143], outlinedGlyphPlacements: 35 }
      }),
      wineRecord(wineCertification, 'bc-vqa-30th-colour.svg', {
        ...wineAnniversaryArt, id: 'bc-vqa-30th-colour', label: '30 years of BC VQA with Wines of British Columbia', versionLabel: 'Full colour · SVG',
        darkVariant: 'bc-vqa-30th-white',
        sourcePage: wineInfographic + '#page=1', sourceUrl: wineInfographic, sourceLocator: '1990–2020 anniversary infographic, top centre',
        sourceGround: 'light', sha256: '344793cab199d26d7cbafdda9ce725b36e886cfbc1cc69d8e5fcab7674d0097f',
        notes: 'The Institute paired the gold 30-year mark with the Wines of British Columbia grape cluster. It dates the campaign launch to mid-January 2020.',
        extraction: { method: 'Isolated native PDF paths with MuPDF.', pdfPage: 1, pdfBounds: [111, 24, 277, 101], nativePathCount: 42 },
        alsoSeen: [{ date: '2020-01', label: 'BC Wine Institute fiscal 2020 Q4 report, anniversary launch', source: wineAnniversary }]
      }),
      wineRecord(wineCertification, 'bc-vqa-30th-white.svg', {
        ...wineAnniversaryArt, id: 'bc-vqa-30th-white', variantOf: 'bc-vqa-30th-colour', label: '30 years of BC VQA and grape cluster in white',
        versionLabel: 'White · SVG', sourcePage: wineStrategicPlan + '#page=1', sourceUrl: wineStrategicPlan,
        sourceLocator: 'Fiscal 2021 Strategic Plan, front cover lower right', sourceGround: 'dark', darkBackground: true,
        sha256: 'd8f77ec41768622fa2240ec9c37380c969af674fb3f07f9da2903d90bff7c2da',
        extraction: { method: 'Isolated native PDF paths with MuPDF.', pdfPage: 1, pdfBounds: [375, 656, 559, 741], nativePathCount: 42 },
        notes: 'The Institute printed the paired 30-year signature in white over vineyard photography.'
      })
    ]
  },
  {
    id: grapeCouncil, name: grapeCouncilName, shortName: 'BC Wine Grape Council', kind: 'nonprofit-society',
    shelf: 'partners', cover: 'bcwgc-bottle-and-map', graphNode: null, current: true, from: 2006, notes: grapeCouncilNote, status: 'asset-collected',
    assets: [
      wineRecord(grapeCouncil, 'council-bottle-and-map.png', {
        id: 'bcwgc-bottle-and-map', preferredVector: 'bcwgc-bottle-and-map-guide-2021', versionLabel: 'Published image', label: 'Map, vineyard and wine bottle beside the Council name',
        publisher: grapeCouncilName, sourcePage: 'https://bcwgc.org/', sourceUrl: 'https://bcwgc.org/wp-content/uploads/2025/04/BCGWC-Colour-horizontal.png',
        sourceLocator: 'Council media library, horizontal colour logo', sourceDate: '2025-04-24', sourceGround: 'light',
        evidenceType: 'published-raster', role: 'current',
        sha256: '23d240a54b5048c4a32a54cfe3f5f189b1a1afd85bfeae1dd9ed276b336e48f3',
        fidelityNote: 'Original transparent 922 × 389 PNG. The date is the media-library record.'
      }),
      wineRecord(grapeCouncil, 'council-horizontal-guide-2021.svg', {
        id: 'bcwgc-bottle-and-map-guide-2021', variantOf: 'bcwgc-bottle-and-map', label: 'Map, vineyard and wine bottle beside the Council name',
        versionLabel: 'Full colour · 2021 logo guide', publisher: grapeCouncilName, sourcePage: grapeCouncilGuide + '#page=4', sourceUrl: grapeCouncilGuide,
        sourceLocator: 'Logo Usage Guide, last updated March 2021, PDF p. 4, horizontal logo', specimenDate: '2021-03', observedDate: '2026-12-27', sourceGround: 'light',
        evidenceType: 'native-pdf-vector-extraction', role: 'current', sha256: 'd3c6738cb3cb257029698f01b10ec20e09e81bbc45a871f693a680865320b002',
        notes: 'The Council’s own vector artwork, from its logo usage guide.',
        extraction: { method: 'Isolated native PDF paths with MuPDF (scripts/extract_wine_grape_council_logo.py).', pdfPage: 4, pdfBounds: [388.7, 158.7, 699.8, 279.3], nativePathCount: 235 },
        fidelityNote: 'The paths, lettering and flat colours are the guide’s own. The guide paints the sky and label as smooth shadings, kept as linear gradients, and the bottle’s mesh shading, kept as 28 bands of its colours.'
      }),
      wineRecord(grapeCouncil, 'council-stacked-2024.png', {
        id: 'bcwgc-bottle-and-map-stacked', preferredVector: 'bcwgc-bottle-and-map-stacked-guide-2021', versionLabel: 'White lettering · 2024 report cover', designLabel: 'Map and wine bottle above the Council name', label: 'Map and wine bottle above the white Council name',
        publisher: grapeCouncilName, sourcePage: grapeCouncilCrop2023 + '#page=1', sourceUrl: grapeCouncilCrop2023,
        sourceLocator: '2023 vintage Annual Crop Assessment, 2024 PDF, cover top centre', specimenDate: '2024',
        sourceGround: 'dark', darkBackground: true, evidenceType: 'published-raster',
        sha256: '634a185fe063b6331927ad7326abcf9f90eff8c351281e44170f9dc807b37988',
        notes: 'The map and wine bottle sit above three lines of white type on the crop assessment cover.',
        fidelityNote: 'Original 336 × 443 PDF bitmap with its embedded transparency mask. PDF metadata dates the report to May 2024.',
        extraction: { method: 'Extracted the PDF image at its original size and applied its original soft mask.', pdfPage: 1, imageObject: 12 }
      }),
      wineRecord(grapeCouncil, 'council-stacked-guide-2021.svg', {
        id: 'bcwgc-bottle-and-map-stacked-guide-2021', variantOf: 'bcwgc-bottle-and-map-stacked', label: 'Map and wine bottle above the Council name',
        versionLabel: 'Full colour · 2021 logo guide', publisher: grapeCouncilName, sourcePage: grapeCouncilGuide + '#page=4', sourceUrl: grapeCouncilGuide,
        sourceLocator: 'Logo Usage Guide, last updated March 2021, PDF p. 4, vertical logo', specimenDate: '2021-03', observedDate: '2026-12-27', sourceGround: 'light',
        evidenceType: 'native-pdf-vector-extraction', role: 'current', sha256: '35f76da24b86f5694f27f845d0b183cf7483fe8e208b59514ed2b5cbc447acdf',
        notes: 'The Council’s own vector artwork, with dark lettering for a light ground.',
        extraction: { method: 'Isolated native PDF paths with MuPDF (scripts/extract_wine_grape_council_logo.py).', pdfPage: 4, pdfBounds: [464, 365, 599.8, 528.2], nativePathCount: 235 },
        fidelityNote: 'The paths, lettering and flat colours are the guide’s own. The guide paints the sky and label as smooth shadings, kept as linear gradients, and the bottle’s mesh shading, kept as 28 bands of its colours.'
      }),
      wineRecord(grapeCouncil, 'council-crest-2017.png', {
        id: 'bcwgc-grape-crest-2017', label: 'Circular grapevine crest',
        publisher: grapeCouncilName, sourcePage: grapeCouncilCrop2017 + '#page=1', sourceUrl: grapeCouncilCrop2017,
        sourceLocator: '2017 Annual Crop Report, cover upper left', specimenDate: '2017', sourceGround: 'light',
        evidenceType: 'published-raster', role: 'historical',
        sha256: '11ebcd6b959edb1cf50352ae13a7369cfa6e5809577afb94cf9949acf823832b',
        notes: 'The Council name circles a bunch of grapes and vine leaves in the older seal.',
        alsoSeen: [{ date: '2014', label: 'BC Wine Grape Acreage Survey Report, acknowledgements', source: grapeAcreage2014 }],
        fidelityNote: 'Extracted the PDF’s embedded 200 × 200 pixel image at its original dimensions.'
      })
    ]
  },
  {
    id: grapeAssociation, name: grapeAssociationName, shortName: 'BC Grapegrowers’ Association', kind: 'nonprofit-society',
    shelf: 'partners', cover: 'bcgga-grape-cluster', graphNode: null, current: true, from: 1961, notes: grapeAssociationNote, status: 'asset-collected',
    assets: [wineRecord(grapeAssociation, 'bcgga-grape-cluster.webp', {
      id: 'bcgga-grape-cluster', label: 'Purple grape cluster and “A taste of our own”', publisher: grapeAssociationName,
      sourcePage: grapeAssociationSite,
      sourceUrl: 'https://static1.squarespace.com/static/69c2b9f5a5bff2728c0a1a12/t/6a21d74c0431127cdb842cac/1780602700535/BCGA+Logo+-+purple+%26+green.jpg',
      sourceLocator: 'Association website masthead', sourceGround: 'light', role: 'current', evidenceType: 'official-website-raster',
      sha256: 'eecea53eb48ff2677427600414618de70bbee7c284a05813bc39d61f4219515f',
      notes: 'Purple grapes with one green grape and a green tendril sit beside the association’s name and its curved slogan.',
      fidelityNote: '1903 × 876 WebP served by the association’s image host.',
      alsoSeen: [{ date: '2014', label: 'BC Wine Grape Acreage Survey Report, acknowledgements', source: grapeAcreage2014 },
        { date: '2020-07', label: 'Association’s July 14, 2020 bulletin, PDF p. 1', source: grapeAssociation2020 }]
    })]
  }
]
