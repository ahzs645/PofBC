// The identity register's record for the Association of BC Forest Professionals (Forest Professionals
// BC) and its two logos: the arched tree with the association's name, drawn as native vectors on the
// cover of its own Historical Summary, and the Forest Professionals BC logo its website shows. Neither
// has a cited adoption record, so each is dated only by where it was seen.

import { FPBC_ID, FPBC_RELATED_BODY as body, FPBC_SOURCES as sources } from '../government/forestProfessionals.js'

const dir = `identity-collected/${FPBC_ID}/`
const note = 'The regulatory body for registered professional foresters and forest technologists in British Columbia, incorporated by the British Columbia Foresters Act in 1947. Its legal name has been the Association of British Columbia Forest Professionals since November 5, 2003. It works as Forest Professionals BC.'
const nextAction = 'Find a council record or announcement giving the day either logo was adopted: council minutes of November 2003 and late 2022, or the original of the CEO’s January 2023 column.'

export const FPBC_SUBJECT = {
  id: FPBC_ID, name: body.name, label: body.shortName, graphNode: FPBC_ID,
  aliases: ['FPBC', 'ABCFP', 'Forest Professionals British Columbia', 'Association of BC Forest Professionals', 'Association of British Columbia Professional Foresters', 'Association of British Columbia Foresters'],
  family: 'regulators-administration', scope: 'institution', kind: 'professional-regulator',
  collectionIds: [`collected-${FPBC_ID}`], salaryEmployers: [], priority: 2,
  sources: [sources.summary, sources.about, sources.act1947, sources.pgaPage], note, nextAction,
  relations: [{ type: 'related-to', subject: 'university-of-british-columbia', label: 'Faculty of Forestry, continuing education and the Sopron affiliation' }]
}

const observed = { observedDate: '2026-12-16', reconstruction: false }

// FPBC's prescribed-fire competence standards draw both colourways of the current logo as paths:
// white on the navy cover and full colour in the page footer.
const fireStandards = {
  title: 'Forest Professionals BC, Competence Standards: Prescribed Fire (October 31, 2025)',
  url: 'https://www.fpbc.ca/wp-content/uploads/2026/06/2025-FPBC-Prescribed-Fire-Competence-Standards.pdf'
}
const fireVector = {
  ...observed, format: 'svg', isVector: true, evidenceType: 'native-pdf-vector-extraction',
  publisher: 'Forest Professionals BC', designLabel: 'Forest Professionals British Columbia', sourceDate: '2025-10-31',
  sourceUrl: fireStandards.url,
  downloads: [{ file: dir + 'fpbc-prescribed-fire-standards-2025.pdf', label: 'Download the prescribed fire standards (PDF)' }],
  dateNote: 'The date is the one printed on the standards’ cover. Acrobat made the PDF on June 30, 2026, and it was uploaded the same month. Neither dates the logo’s adoption.'
}

export const FPBC_COLLECTION = {
  id: FPBC_ID, name: body.shortName, graphNode: null, historyId: FPBC_ID, kind: 'professional-regulator',
  current: true, from: 1947, to: null, status: 'asset-collected', notes: note, nextAction,
  cover: 'abcfp-arched-tree',
  eras: [
    { id: 'abcfp-name', label: 'Association of BC Forest Professionals', years: '2003–2023',
      note: 'The association took this name on November 5, 2003, when forest technologists joined it. Its 2003 annual report says the new blue and green logo, chosen by an online vote, was approved that November in place of the stylized “RPF” logo. The Historical Summary prints the arched tree and the line “Ensuring BC’s Forests Are In Good Hands.” on its cover.',
      marks: ['abcfp-arched-tree'], sources: [sources.annual2003, sources.summary, sources.act2003PointInTime] },
    { id: 'fpbc-name', label: 'Forest Professionals British Columbia', years: '2023–',
      note: 'Forest Professionals BC is the association’s business name. The CEO announced it in January 2023 and explained it to the annual general meeting on February 8, and the new website launched as part of the rebrand that spring. FPBC said the new name and logo would be phased in. The logo redraws the tree under a dark arch, with the new name in lower-case letters.',
      marks: ['fpbc-website'], sources: [sources.magazineWinter2023, sources.agm2023, sources.magazineSpring2023, sources.annual2023, sources.about, fireStandards] }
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
      alsoSeen: [{ label: 'Association of BC Forest Professionals, 2003 Annual Report, cover (PDF created February 17, 2004)', source: sources.annual2003.url.replace('#page=7', '#page=1'), date: '2004-02-17' }],
      dateNote: 'The date is the PDF’s creation date (InDesign CS5, June 9, 2015). The file was uploaded in October 2022. The logo is also on the cover of the 2003 annual report, made on February 17, 2004. That report says the logo was approved in November 2003 but gives no day, so the design is dated by sightings.',
      sha256: 'e91db6f433b77c655b803d5fe4ac71575eeb0f9e406260af158bd9e77c7d1fea'
    },
    {
      ...observed, id: 'fpbc-website', preferredVector: 'fpbc-prescribed-fire-colour', label: 'Forest Professionals British Columbia',
      designLabel: 'Forest Professionals British Columbia', versionLabel: 'Website (PNG)',
      format: 'png', isVector: false, evidenceType: 'official-website-raster',
      publisher: 'Forest Professionals BC', file: dir + 'fpbc-website-2022.png', sourceDate: '2022-08',
      sourcePage: 'https://www.fpbc.ca/', sourceUrl: 'https://www.fpbc.ca/wp-content/uploads/2022/08/logo.png',
      sourceLocator: 'fpbc.ca site header, wp-content/uploads/2022/08/logo.png',
      notes: 'A dark blue arch over a green tree, beside “Forest Professionals” in blue and BRITISH COLUMBIA in grey capitals.',
      fidelityNote: 'The original 425 × 140 pixel PNG from the website. The full-colour vector from FPBC’s prescribed fire standards matches it: the same arch, tree, lettering and layout in the same three colours.',
      dateNote: 'The month is the upload folder in the file’s address, not an adoption date. WordPress records the upload on August 29, 2022, before the name was announced in January 2023. The site still served the file on December 16, 2026.',
      sha256: '04e8367969f4ecd2b908bc98b1aa7054a075bb51cc3ca2db53ccbf1ec01352c2'
    },
    {
      ...fireVector, id: 'fpbc-prescribed-fire-colour', variantOf: 'fpbc-website', label: 'Forest Professionals British Columbia',
      versionLabel: 'Full colour (SVG)', sourceGround: 'light', file: dir + 'fpbc-prescribed-fire-2025.svg',
      sourcePage: fireStandards.url + '#page=2',
      sourceLocator: 'Competence Standards: Prescribed Fire, page footer (PDF pp. 2–9), lower left',
      notes: 'A dark blue arch over a green tree, beside “Forest Professionals” in blue and BRITISH COLUMBIA in grey capitals. FPBC prints it in the footer of each page of its prescribed fire competence standards.',
      fidelityNote: 'The 36 filled paths of the logo were kept unchanged: the arch and “Forest Professionals” in blue #1c465d, the tree in green #478b41 and BRITISH COLUMBIA in grey #646b69. These are within one step per channel of the website PNG’s colours. The PDF holds no images. The logo is about 108 points wide on the page.',
      extraction: { method: 'MuPDF SVG export of the 36 logo paths (scripts/pdf_vector_region.py)', page: 2, pdfBounds: [55.19, 742.94, 163.38, 776.67] },
      sha256: '3fa2c4e030a7481b281fdfd4b85078334834242b347f79e27a6a2a610f6a04ea'
    },
    {
      ...fireVector, id: 'fpbc-prescribed-fire-white', variantOf: 'fpbc-website', label: 'White Forest Professionals British Columbia',
      versionLabel: 'White (SVG)', sourceGround: 'dark', darkBackground: true, file: dir + 'fpbc-prescribed-fire-2025-white.svg',
      sourcePage: fireStandards.url + '#page=1',
      sourceLocator: 'Competence Standards: Prescribed Fire, cover (PDF p. 1), upper left, on navy #284252',
      notes: 'The same logo in white, on the navy cover of FPBC’s prescribed fire competence standards. The fpbc.ca home page shows a 300 × 128 pixel PNG of it, served from the dev.fpbc.ca media library, where it was uploaded in September 2026.',
      fidelityNote: 'The 36 filled paths of the logo, all white #ffffff, kept unchanged. The cover’s navy ground, title and tree are left out. The PDF holds no images.',
      extraction: { method: 'MuPDF SVG export of the 36 logo paths (scripts/pdf_vector_region.py)', page: 1, pdfBounds: [38.35, 93.66, 313.15, 179.34] },
      sha256: '07f3059c428b6f6c8a94eb093892d99e54bfab0519ca62e6bb9de189f48837e4'
    }
  ]
}
