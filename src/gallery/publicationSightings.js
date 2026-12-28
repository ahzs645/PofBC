import { formatDate } from '../site/dates.js'

// These references belong in the profile’s research notes. Dates identify documents
// or editions. They supply no artwork assets or adoption dates.
const publication = (title, date, page, url, note) => ({
  title: [title, formatDate(date), 'PDF p. ' + page].filter(Boolean).join(' · '),
  url: url + '#page=' + page,
  note
})

export const PUBLICATION_SIGHTINGS = new Map([
  ['bc-agriculture-council', {
    sources: [
      publication('BC Agriculture Council, letter on Agricultural Land Reserve use', '2026-09-17', 1,
        'https://bcac.ca/wp-content/uploads/2026/09/2026-09-17-BCAC-Response-Regarding-Potential-Changes-to-the-ALR-Use-Regulation.pdf',
        'The letterhead includes the BCAC emblem and full name.'),
      publication('BC Farmer ID Card Application', '2026-10-29', 1,
        'https://bcac.ca/wp-content/uploads/2026/10/BCAC-FID-application_new-terms_fillable-form.pdf',
        'The form preserves the landscape and both lines of type as paths. The file records the date in its metadata.'),
    ]
  }],
  ['bc-agriculture-in-the-classroom-foundation', {
    sources: [
      publication('BC Agriculture in the Classroom Foundation, annual report', '2025', 1,
        'https://www.bcaitc.ca/sites/default/files/2026-09/BCAITC-Annual%20Report-2025-WEB-financial.pdf',
        'The green farm and book motif appears with the stacked name and web address at lower left.'),
      publication('BC Agriculture in the Classroom Foundation, annual report', '2024', 1,
        'https://www.bcaitc.ca/sites/default/files/2025-06/Annual%20Report%202024%20web%20.pdf',
        'The cover preserves outlines for the farm, book, name and web address.'),
    ]
  }],
  ['bc-council-on-admissions-and-transfer', {
    sources: [
      publication('BC Council on Admissions and Transfer, annual report letter', '2026-06-11', 1,
        'https://www.bccat.ca/reviews/LetterToDM2026Final.pdf',
        'The upper-left letterhead shows the joined BCCAT initials in teal and orange.'),
      publication('BC Council on Admissions and Transfer, 2025/26 research plan', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/04b7ec92-7217-4c20-91ce-52be5278931f/content',
        'The light single-colour BCCAT lettering appears at the left of the blue title band.'),
    ]
  }],
  ['bc-energy-commission', {
    nextAction: 'Look for the commission’s printing plate or original lettering artwork.',
    sources: [
      publication('BC Energy Commission, annual report', '1973', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/2e44fea9-669e-4870-b9a2-f1eb8b5ff623/content',
        'The brown impression on green stock shows the inner lines of the crown and the right supporter.'),
      publication('BC Energy Commission, annual report', '1974', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/51d61ce5-9942-4342-9e39-19bf8fb79fee/content',
        'The red impression includes a pen mark to the left of the stag.'),
      publication('BC Energy Commission, annual report', '1975', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/2b6a999b-f0de-4ffc-b037-11bfffc678c9/content',
        'The heavier black impression shows the ram’s back, the sun disc and the shape of the scroll.'),
      publication('BC Energy Commission, energy supply and requirements forecast', '1978-09', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/8c11c349-65d8-4720-9e8e-ddab95d6f0c7/content',
        'The commission name encircles the arms at the top of the scanned cover.'),
    ]
  }],
  ['bc-innovation-council', {
    sources: [
      publication('BC Innovation Council, annual service plan report 2004/05', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/1fd943fb-d826-42a5-8b86-3b2c146721a1/content',
        'The white name and orbit appear at upper left. PDF page 14 distinguishes the April merger announcement from the October 2004 public launch.'),
      publication('BC Innovation Council, service plan 2005/06–2007/08', null, 1,
        'https://www.bcbudget.gov.bc.ca/2005/sp/crownagency/bcic.pdf',
        'The cover shows the white stacked name and orbit on blue. The colour version appears in the footer of PDF page 2.'),
      publication('BC Innovation Council, service plan', '2018-02', 1,
        'https://www.bcbudget.gov.bc.ca/2018/sp/pdf/agency/bcic.pdf',
        'The lower right shows the green initials and lightbulb.'),
    ]
  }],
  ['centre-for-curriculum-transfer-and-technology', {
    sources: [
      publication('Centre for Curriculum, Transfer and Technology, Towards a Learning Province', '2000', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/90411c9f-c150-4a39-a7de-e09c79dcf202/content',
        'The 1,500 × 636 stencil on the left of the cover preserves both lines of lettering.'),
      publication('Centre for Curriculum, Transfer and Technology, annual report 2001/02', null, 4,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/e8831008-2dfe-49d1-b208-881adab538ae/content',
        'The header has all five strokes in a single compound path. The cover splits the colours between two fields.'),
      publication('Centre for Curriculum, Transfer and Technology, Risk Management for Outdoor Programs', '2003', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/15e925bb-001c-47aa-9585-5f2ecb91070e/content',
        'The centre’s wave and lettering appear at lower left. PDF page 4 gives the publication credit and permission terms.'),
    ]
  }],
  ['childrens-commission', {
    nextAction: 'Look for an original black vector with the shadows as printed in the 2001 special report.',
    sources: [
      publication('Children’s Commission, Weighing the Evidence', '1999', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/12815e23-8d76-4756-92d0-0776cdd56aac/content',
        'The upper-left corner has the four figures and all three lines of lettering in blue. The letterhead on PDF page 4 repeats the same outlines.'),
      publication('Children’s Commission, annual report', '2000', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/3442b386-bd47-4921-8094-e2a50ac8526b/content',
        'A 795 × 620 stencil confirms the shapes of the four figures, the curved apostrophe and the three separate lines of lettering.'),
      publication('Children’s Commission, report on alcohol and young people', '2001-10', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/33a0815c-82ba-418a-a532-a0913c7e8b12/content',
        'The small black version in the centre measures 100 × 78 pixels.'),
    ]
  }],
  ['electoral-boundaries-commission', {
    nextAction: 'Compare the signatures on preliminary and final reports from each commission.',
    sources: [
      publication('Electoral Boundaries Commission, amendments to the preliminary report', '2008-02-14', 7,
        'https://elections.bc.ca/docs/rpt/BCEBC-Amendments/Cover.pdf',
        'The back cover shows a white map and two lines of lettering on green.'),
      publication('Electoral Boundaries Commission, final report', '2015-09-24', 1,
        'https://elections.bc.ca/docs/rpt/BC-EBC_Final_Report-Sept_24,_2015.pdf',
        'The upper-right signature repeats the drafting compass used in the preliminary report.'),
      publication('BC Electoral Boundaries Commission, preliminary report', '2022-10-03', 1,
        'https://elections.bc.ca/docs/rpt/BCEBC-Preliminary-Report-October-3-2022.pdf',
        'The lower-right purple line emblem recurs on the 2023 final report.'),
    ]
  }],
  ['fisheries-renewal-bc', {
    note: 'Fisheries Renewal BC used a fish motif with its name. The archived annual report and business plan show colour and black treatments.',
    nextAction: 'Find an early colour print with its lighter letter outlines embedded.',
    sources: [
      publication('Fisheries Renewal BC, annual report 1997/98', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/d899e73a-fb6f-441a-aff3-d72490e432b6/content',
        'The archived contents page shows the green and blue fish mark at top centre. The reporting period predates the capture.'),
      publication('Fisheries Renewal BC, business plan 1998/99', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/2e89ae88-09aa-4248-b188-d0960caae191/content',
        'The black panel has four native curves and embedded FuturaT Bold outlines. The cover for 2001/02 spreads both lines of type farther across the panel.'),
      publication('Fisheries Renewal BC, annual report 1998/99', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/d9c40a14-6fb8-4de5-880e-c916263b1f8a/content',
        'The colour mark has two original fish paths. The PDF names Futura Bold but lacks its outlines.'),
      publication('Fisheries Renewal BC, business plan 2001/02', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/3306c5ac-cea9-49f5-beb2-4e071a26867d/content',
        'The large black rectangle on the cover carries white fish lines and lettering.'),
    ]
  }],
  ['habitat-conservation-trust-foundation', {
    sources: [
      publication('Habitat Conservation Trust Foundation, style guide for proponents and partners', '2023', 4,
        'https://hctf.ca/wp-content/uploads/2023/04/HCTF-Style-Guide-2023-Proponents-Partners.pdf',
        'The guide shows the horizontal and stacked primary versions. PDF pages 5 and 6 cover reverse and small formats.'),
      publication('Habitat Conservation Trust Foundation, strategic plan', '2022', 1,
        'https://hctf.ca/wp-content/uploads/2022/03/HCTF_Strategic_Plan_2022-2027-WEB.pdf',
        'Two lines of type sit to the right of the water and reeds. All the marks and lettering retain their outlines.'),
      publication('Habitat Conservation Trust Foundation, Investing in Conservation with Revenue Associated with British Columbia’s Quality Waters', '2015-11', 1,
        'https://hctf.ca/wp-content/uploads/2019/04/QWS_Investing_in_Conservation_Report_HCTF.pdf',
        'A smaller version above the three lines of type uses the same circular landscape.'),
    ]
  }],
  ['health-quality-bc', {
    sources: [
      publication('Health Quality BC, patient safety strategy', '2025-10', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/a1469e30-3d94-4a5a-8fa3-fabd9c3ac88c/content',
        'The burgundy HQBC signature appears below the photograph at lower right.'),
      publication('Health Quality BC, Public Interest Disclosure Act report 2025/26', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/66650c38-6583-4b18-a38b-fd6940dfd943/content',
        'Compare the burgundy signature above the title with the compact grey version at the foot of the page.'),
    ]
  }],
  ['homeowner-protection-office', {
    sources: [
      publication('Homeowner Protection Office, financial report', '2006-03-31', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/02b794d7-490f-4da5-86d1-3fd1ea331ab9/content',
        'The green and dark roof shapes and office name appear at upper right.'),
      publication('Homeowner Protection Office, home warranty insurance guide', '2009', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/a40a684e-5e35-447f-a182-c4c466235034/content',
        'The office’s roof mark appears in colour at lower right.'),
    ]
  }],
  ['human-rights-commission-1973', {
    nextAction: 'Seek an original of the silhouette used by the 1973–84 commission.',
    sources: [
      publication('Human Rights Commission of BC, annual report', '1982', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/307fdb78-6d92-4f2b-823b-8e7bec313bdc/content',
        'The silhouette and commission name sit at upper left, beside the Ministry of Labour signature.'),
    ]
  }],
  ['innovate-bc', {
    sources: [
      publication('Innovate BC, service plan', '2019-02', 1,
        'https://www.bcbudget.gov.bc.ca/2019/sp/pdf/agency/ibc.pdf',
        'The round i sits above the wordmark at lower right, beside the provincial signature.'),
    ]
  }],
  ['ministers-advisory-council-on-indigenous-women', {
    sources: [
      publication('Minister’s Advisory Council on Indigenous Women, Indigenous Gender Based Analysis Plus Toolkit', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/b2028cc8-2bfc-4b16-bfbf-b40500ef652b/content',
        'Upper-left emblem and council name. The Legislative Library dates the toolkit to 2021. Consult the council on credit and permission.'),
    ]
  }],
  ['multicultural-advisory-council', {
    sources: [
      publication('Multicultural Advisory Council, Nesika Awards brochure', '2008', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/47bd6cb9-ad8e-49ff-a4c4-b2d9fe374503/content',
        'The sponsor panel preserves the map and three lines of type. The 2009 printing closes up the gaps between the lines.'),
      publication('Multicultural Advisory Council, Provincial Nesika Awards', '2009', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/ab626ad6-21ff-43ea-8ab5-f57e0526f1d6/content',
        'The council name over a faint BC map appears at lower right, separate from EmbraceBC.'),
    ]
  }],
  ['pacific-vehicle-testing-technologies', {
    nextAction: 'Seek a higher-resolution company signature and keep the AirCare program identity separate.',
    sources: [
      publication('Pacific Vehicle Testing Technologies, AirCare results for 2001 and 2002', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/6afe1d3b-1315-402d-9584-96a9154b7af1/content',
        'Blue company lettering and a green ellipse appear at the foot of the cover. PDF page 3 dates the copyright to 2003 and distinguishes the AirCare mark.'),
      publication('Pacific Vehicle Testing Technologies, AirCare results for 2003 and 2004', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/e35ca6ef-ba21-4c24-a410-050aec81cf4c/content',
        'The company name and ellipse recur at the foot of the cover. The copyright notice on PDF page 3 dates the publication to 2005.'),
    ]
  }],
  ['private-post-secondary-education-commission', {
    nextAction: 'Compare the white and black tree signatures and keep the later agency lettering separate.',
    sources: [
      publication('Private Post-Secondary Education Commission, annual report 2000/01', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/d3032975-0e29-4f8e-86ef-dba920231edd/content',
        'The small white tree at left carries the commission name and initials. The large tree is cover decoration.'),
      publication('Private Post-Secondary Education Commission, service plan 2002–2005', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/886959cb-49d4-4ac2-8d25-da729849af3f/content',
        'Black tree and initials at top centre. Compare the arched name with the later Private Career Training Institutions Agency version.'),
    ]
  }],
  ['science-council-of-bc', {
    sources: [
      publication('Innovation and Science Council, eSynapse', '2003-08', 3,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/a2e047f8-4259-4ab1-9d64-50c3ef32fd82/content',
        'The lower left shows the 25th anniversary version. The first news item describes a gradual rollout after the name change.'),
    ]
  }],
  ['seniors-advisory-council', {
    sources: [
      publication('Seniors’ Advisory Council, Ethnicity and Seniors', '1997-04', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/c71cd6bf-555f-4744-9e66-061ae5dd6682/content',
        'The cover has blue lettering inside a yellow sun at top centre.'),
      publication('Seniors Advisory Council, report on health services governance', '1999-09', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/56c84343-2a76-479f-ac68-1f74465d7f6b/content',
        'The upper right shows the council name within a sun. Compare the earlier lettering and colour.'),
    ]
  }],
  ['sub-bc-gaming-commission', {
    nextAction: 'Compare the four-colour emblem with other commission publications and keep the arms treatment separate.',
    sources: [
      publication('BC Gaming Commission, charitable gaming revenue distribution 2000/01', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/c1083a15-a921-45d6-aff2-664cf904973b/content',
        'The commission name and four-colour emblem appear above the table at upper left.'),
      publication('BC Gaming Commission, Class A ticket raffle procedures', '2001-04-27', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/58eb3fc8-b24c-4ae6-ab9b-abbbcac4bc6b/content',
        'The commission name sits under the provincial arms signature at the foot of the cover.'),
    ]
  }],
  ['sub-liquor-and-cannabis-regulation-branch', {
    sources: [
      publication('Liquor and Cannabis Regulation Branch, retail store licence handbook', '2024-07-16', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/d3be406e-3c0d-4c86-b2f8-6f50ac636ccf/content',
        'The handbook revision shows a white provincial signature and branch name at lower left.'),
      publication('Liquor and Cannabis Regulation Branch, Liquor to Go', null, 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/62ea2c74-b341-4c24-9885-ca2778d6c455/content',
        'The upper-left signature pairs the branch name with the provincial mark in colour. The Legislative Library dates the paper to 2025.'),
    ]
  }],
  ['western-agriculture-labour-initiative', {
    sources: [
      publication('Western Agriculture Labour Initiative, employer portal instructions', '2023-05', 1,
        'https://walicanada.ca/wp-content/uploads/2023/07/New-employer-portal-signup-instructions.pdf',
        'The heading at upper left shows the WALI signature above the portal screenshots.'),
      publication('Western Agriculture Labour Initiative, housing inspection form', '2020', 1,
        'https://walicanada.ca/wp-content/uploads/2019/11/101611-BCAC-WALI_Nov1_Sample.pdf',
        'The one-ink heading preserves the outlines of the mosaic and the lettering.'),
    ]
  }],
  ['workers-compensation-appeal-tribunal', {
    sources: [
      publication('Workers’ Compensation Appeal Tribunal, annual report', '2012', 2,
        'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/f2001b50-6ad7-4bf9-a017-26ab501094f9/content',
        'Widely spaced upright initials and the two-line tribunal name appear at the foot of the cover.'),
      publication('Workers’ Compensation Appeal Tribunal, annual report', '2010', 1,
        'https://www.wcat.bc.ca/app/uploads/sites/638/2020/11/10_annual_report.pdf',
        'The white heading on the teal band includes both faces used for the initials and the full tribunal name.'),
    ]
  }],
])

// Only the generic artwork-wanted fallback can be resolved by a sighting.
// Shared identities, open attribution questions and held entries keep their own treatment.
export const withPublicationSightings = (subject) => {
  const record = PUBLICATION_SIGHTINGS.get(subject.id)
  if (!record) return subject
  return {
    ...subject,
    ...record,
    sources: [...subject.sources, ...record.sources],
    ...(subject.identityStatus === 'artwork-missing' ? { identityStatus: undefined, sourceLocated: true } : {})
  }
}
