// The identity register's record for the British Columbia Women's Institute and the three designs its
// website holds: the "For Home and Country" crest, the "wi" mark with the B.C. sun, and the header that
// sets that mark beside the institute's name. All three are rasters, as the site serves them; no
// source vector has been found. None has a cited adoption record, so each is dated only by where it
// was seen (research/history/bc-womens-institute/README.md).

import { BCWI_ID, BCWI_RELATED_BODY as body, BCWI_SOURCES as sources } from '../government/bcWomensInstitute.js'

const dir = `identity-collected/${BCWI_ID}/`
const CDN = 'https://images.squarespace-cdn.com/content/v1/5f605e76449aec27868bddc4/'
const note = 'The provincial body of British Columbia’s Women’s Institutes, begun in 1909, created in law in 1924 and incorporated in 1961 as the British Columbia Provincial Women’s Institute. Its 1912 bulletin describes the first badge: an oval pin with B.C.W.I. in gold and a green and white enamel border bearing the motto “For Home and Country”.'
const nextAction = 'Find a source vector for the “wi” mark, a dated printing of the “For Home and Country” crest, and a surviving 1912 badge.'

export const BCWI_SUBJECT = {
  id: BCWI_ID, name: body.name, label: body.shortName, graphNode: BCWI_ID,
  aliases: ['BCWI', 'B.C.W.I.', 'British Columbia Provincial Women’s Institute', 'Provincial Women’s Institute', 'BC Women’s Institutes'],
  family: 'institutions', scope: 'institution', kind: 'rural-institute',
  collectionIds: [`collected-${BCWI_ID}`], salaryEmployers: [], priority: 3,
  sources: [sources.bulletin43, sources.about, sources.rs1996, sources.findingAid], note, nextAction,
  relations: [{ type: 'related-to', subject: 'sub-bc-childrens-hospital', label: 'Founded the Crippled Children’s Hospital, 1923–1928' }]
}

const observed = { observedDate: '2026-12-16', reconstruction: false, isVector: false, publisher: 'British Columbia Women’s Institute' }

export const BCWI_COLLECTION = {
  id: BCWI_ID, name: body.shortName, graphNode: null, historyId: BCWI_ID, kind: 'rural-institute',
  current: true, from: 1909, to: null, status: 'asset-collected', notes: note, nextAction,
  cover: 'bcwi-wi-mark',
  eras: [
    { id: 'bcwi-crest', label: 'For Home and Country', years: 'Seen 2012',
      note: 'The motto was adopted at the Advisory Board’s first meeting in 1911. The 1912 bulletin describes an oval badge bearing it. The crest on the institute’s website, an oval band with the motto, maple leaves and an interlaced monogram, is undated.',
      marks: ['bcwi-for-home-and-country-crest'], sources: [sources.bulletin43, sources.findingAid] },
    { id: 'bcwi-wi', label: 'British Columbia Women’s Institute', years: 'Seen 2020',
      note: 'The lower-case “wi”, filled with trees and water, under a sun marked B.C. The website sets it alone and beside the institute’s name.',
      marks: ['bcwi-wi-mark', 'bcwi-website-header'], sources: [sources.about] }
  ],
  assets: [
    {
      ...observed, id: 'bcwi-wi-mark', label: 'BC Women’s Institute “wi” mark',
      designLabel: '“wi” with the B.C. sun', versionLabel: 'Website (JPEG)',
      format: 'jpg', evidenceType: 'official-website-raster', sourceDate: '2020-11-01',
      file: dir + 'bcwi-wi-mark-2020.jpg',
      sourcePage: 'https://www.bcwi.ca/blog', sourceUrl: CDN + '1604225715423-TIZ05DF9CBINZ8NY3PJW/WI-LOGO.jpg',
      sourceLocator: 'bcwi.ca blog, image WI-LOGO.jpg (Squarespace upload 1604225715423)',
      notes: 'The letters “wi” in a tan outline, filled with green conifers above white water. A sun with rays and the letters B.C. sits over the i.',
      fidelityNote: 'The original 300 × 237 pixel JPEG on a white ground. The site also serves a 1,200 pixel square PNG of the same mark (WI Logo Square Spaced), which looks enlarged from a smaller copy. No source vector has been found.',
      dateNote: 'The date is the upload time in the file’s address (November 1, 2020), when the site moved to Squarespace. It dates the file, not the design.',
      sha256: '928f2b1f32e947f9930d576273186c6b56bc988f5c7f4847d874ca7dd2fce752'
    },
    {
      ...observed, id: 'bcwi-website-header', label: 'British Columbia Women’s Institute (website header)',
      designLabel: '“wi” mark with the institute’s name', versionLabel: 'Website header (PNG)',
      format: 'png', evidenceType: 'official-website-raster', sourceDate: '2020-09-15',
      file: dir + 'bcwi-website-header-2020.png',
      sourcePage: 'https://www.bcwi.ca/', sourceUrl: CDN + '1600151261196-445YZASS65NXP450IBB5/bcwi-header1.png',
      sourceLocator: 'bcwi.ca site header, bcwi-header1.png, alt “BC Women’s Institute”',
      notes: 'The “wi” mark at the left, with “British Columbia” and “Women’s Institute” on two lines in dark green.',
      fidelityNote: 'The original 382 × 80 pixel PNG with a transparent ground. The image server sends WebP unless PNG is asked for. No source vector has been found.',
      dateNote: 'The date is the upload time in the file’s address (September 15, 2020). The site still served it as its header on December 16, 2026.',
      sha256: '16aacdb1152b64a19d07233e1a2c8326355251faa804f065f5bb6a3799810047'
    },
    {
      ...observed, id: 'bcwi-for-home-and-country-crest', label: 'For Home and Country crest',
      designLabel: 'For Home and Country crest', versionLabel: 'Website (JPEG)',
      format: 'jpg', evidenceType: 'official-website-raster', sourceDate: '2012-01-24',
      file: dir + 'bcwi-for-home-and-country-crest.jpg',
      sourcePage: 'https://www.bcwi.ca/blog/january-trivia',
      sourceUrl: 'https://images.squarespace-cdn.com/content/5f605e76449aec27868bddc4/1604225574523-W31HBX7WSFO8LVY5KT47/BCWI-CREST-21.jpg',
      sourceLocator: 'BCWI blog, “January Trivia” (published January 24, 2012), head image BCWI-CREST-21.jpg',
      notes: 'A green oval band reading FOR HOME / AND COUNTRY, with a maple leaf at each side and an interlaced monogram in the centre.',
      fidelityNote: 'The original 400 × 263 pixel JPEG, soft and on an off-white ground. It looks like a scan of printed artwork. Whose monogram it is, and how it relates to the 1912 badge, is not confirmed. No source vector has been found.',
      dateNote: 'Seen on the blog post of January 24, 2012; the file in its present address was uploaded on November 1, 2020, when the blog moved. Neither dates the design.',
      sha256: 'e730350f32b76601ac26a7843d699466469e7707848e59d5bf32ad82e081a6c7'
    }
  ]
}
