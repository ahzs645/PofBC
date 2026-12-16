// The identity register's record for the Association of BC Forest Professionals (Forest Professionals
// BC) and its two logos: the arched tree with the association's name, drawn as native vectors on the
// cover of its own Historical Summary, and the Forest Professionals BC logo its website shows. Neither
// has a cited adoption record, so each is dated only by where it was seen.

import { FPBC_ID, FPBC_RELATED_BODY as body, FPBC_SOURCES as sources } from '../government/forestProfessionals.js'

const dir = `identity-collected/${FPBC_ID}/`
const note = 'The regulatory body for registered professional foresters and forest technologists in British Columbia, incorporated by the British Columbia Foresters Act in 1947. Its legal name has been the Association of British Columbia Forest Professionals since November 5, 2003. It works as Forest Professionals BC.'
const nextAction = 'Find an announcement or council record dating either logo, and a source vector for the Forest Professionals BC logo.'

export const FPBC_SUBJECT = {
  id: FPBC_ID, name: body.name, label: body.shortName, graphNode: FPBC_ID,
  aliases: ['FPBC', 'ABCFP', 'Forest Professionals British Columbia', 'Association of BC Forest Professionals', 'Association of British Columbia Professional Foresters', 'Association of British Columbia Foresters'],
  family: 'regulators-administration', scope: 'institution', kind: 'professional-regulator',
  collectionIds: [`collected-${FPBC_ID}`], salaryEmployers: [], priority: 2,
  sources: [sources.summary, sources.about, sources.act1947, sources.pgaPage], note, nextAction,
  relations: [{ type: 'related-to', subject: 'university-of-british-columbia', label: 'Faculty of Forestry, continuing education and the Sopron affiliation' }]
}

const observed = { observedDate: '2026-12-16', reconstruction: false }

export const FPBC_COLLECTION = {
  id: FPBC_ID, name: body.shortName, graphNode: null, historyId: FPBC_ID, kind: 'professional-regulator',
  current: true, from: 1947, to: null, status: 'asset-collected', notes: note, nextAction,
  cover: 'abcfp-arched-tree',
  eras: [
    { id: 'abcfp-name', label: 'Association of BC Forest Professionals', years: '2003–2022',
      note: 'The association took this name on November 5, 2003, when forest technologists joined it. Its Historical Summary prints the arched-tree logo and the line “Ensuring BC’s Forests Are In Good Hands.” on its cover.',
      marks: ['abcfp-arched-tree'], sources: [sources.summary, sources.act2003PointInTime] },
    { id: 'fpbc-name', label: 'Forest Professionals British Columbia', years: '2022–',
      note: 'Forest Professionals BC is the association’s business name. Its website logo redraws the tree under a dark arch, with the new name in lower-case letters. The file sits in the site’s August 2022 uploads.',
      marks: ['fpbc-website'], sources: [sources.about, sources.news] }
  ],
  assets: [
    {
      ...observed, id: 'abcfp-arched-tree', label: 'Association of BC Forest Professionals with arched tree',
      designLabel: 'Arched tree with the association’s name', versionLabel: 'Blue and green (SVG)',
      format: 'svg', isVector: true, evidenceType: 'native-pdf-vector-extraction', sourceGround: 'light',
      publisher: 'Association of BC Forest Professionals', file: dir + 'abcfp-historical-summary.svg', sourceDate: '2015-06-09',
      sourcePage: sources.summary.url + '#page=1',
      sourceLocator: 'ABCFP Historical Summary, cover (PDF p. 1), upper right',
      notes: 'A blue arch rises over a green tree on a green hill. The two lines of blue lettering read ASSOCIATION OF and BC FOREST PROFESSIONALS. The back cover reprints it as a small bitmap.',
      fidelityNote: 'The 36 filled paths of the logo (35 in blue #0079c1, the tree and hill in green #7ac142) were kept unchanged by MuPDF’s SVG export of the cover with scripts/pdf_vector_region.py. Region [414, 15, 590, 86] in PDF points. The page’s rules and titles are left out. No bitmap.',
      extraction: { method: 'MuPDF SVG export of the 36 logo paths (scripts/pdf_vector_region.py)', page: 1, pdfBounds: [416.3, 17.4, 586.3, 83.5] },
      dateNote: 'The date is the PDF’s creation date (InDesign CS5, June 9, 2015). The file was uploaded in October 2022. Neither dates the logo’s adoption.',
      sha256: 'e91db6f433b77c655b803d5fe4ac71575eeb0f9e406260af158bd9e77c7d1fea'
    },
    {
      ...observed, id: 'fpbc-website', label: 'Forest Professionals British Columbia',
      designLabel: 'Forest Professionals British Columbia', versionLabel: 'Website (PNG)',
      format: 'png', isVector: false, evidenceType: 'official-website-raster',
      publisher: 'Forest Professionals BC', file: dir + 'fpbc-website-2022.png', sourceDate: '2022-08',
      sourcePage: 'https://www.fpbc.ca/', sourceUrl: 'https://www.fpbc.ca/wp-content/uploads/2022/08/logo.png',
      sourceLocator: 'fpbc.ca site header, wp-content/uploads/2022/08/logo.png',
      notes: 'A dark blue arch over a green tree, beside “Forest Professionals” in blue and BRITISH COLUMBIA in grey capitals.',
      fidelityNote: 'The original 425 × 140 pixel PNG from the website. No source vector has been found.',
      dateNote: 'The month is the upload folder in the file’s address, not an adoption date. The site still served the file on December 16, 2026.',
      sha256: '04e8367969f4ecd2b908bc98b1aa7054a075bb51cc3ca2db53ccbf1ec01352c2'
    }
  ]
}
