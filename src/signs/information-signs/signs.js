// The Province's generic caution, warning and danger information signs, from the Government
// Communications and Public Engagement design specification. The specification shows each template
// only as a raster. These drawings are rebuilt from those rasters by
// artwork/signs/information-signs/build.py: the panel measured, the lettering fitted in Myriad Pro,
// and the BC mark drawn from the B.C. Design System. The Version 4 drawing (March 2026) is the
// default. Version 2 (May 2024), the edition first supplied, loads in the same frame.

import layout from './layout.json' with { type: 'json' }

const base = 'https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/services-policies-for-government/policies-procedures-standards/web-content-development-guides/corporate-identity-assets/visid-pdfs/'
const specification = {
  v4: { label: 'Design Specifications: Warning, Caution & Danger Information Signs, Version 4, March 2026', href: `${base}warning-caution-danger_infosigns_v4.pdf#page=2` },
  v2: { label: 'Design Specifications: Warning, Caution & Danger Information Signs, Version 2, May 2024', href: `${base}warning-caution-danger_informationsigns.pdf#page=2` }
}
const designSystem = {
  label: 'B.C. Design System, @bcgov/design-system-react-components 0.9.1 (the BC mark)',
  href: 'https://www.npmjs.com/package/@bcgov/design-system-react-components/v/0.9.1'
}

const RICH_BLACK = 'Rich Black, CMYK 30/30/30/100'
const PLATES = [
  {
    id: 'caution-sign', word: 'CAUTION', title: 'CAUTION · sign template',
    lede: 'Government Communications and Public Engagement publishes this generic caution template. Ministries keep its colours, type and BC mark and replace the sample wording with approved text. The sample warns of a contaminated site.',
    field: [['Caution (BCID) Yellow', 'CMYK 0/30/100/0 in both versions']],
    lettering: 'Rich black in both versions.',
    corners: 'The black band has rounded top corners and the yellow field rounded bottom corners.'
  },
  {
    id: 'warning-sign', word: 'WARNING', title: 'WARNING · sign template',
    lede: 'The warning template has the same layout and sample wording as the caution sign on an orange field. Between the May 2024 and March 2026 editions the orange was lightened and the lettering changed from white to black.',
    field: [['Warning Orange, Version 4', 'CMYK 0/65/100/0'], ['Warning Orange, Version 2', 'CMYK 0/85/100/0']],
    lettering: 'Black on the lighter Version 4 orange and white on the deeper Version 2 orange. Version 4 notes that its colour pairs meet the WCAG AA contrast standard.',
    corners: 'Unlike the caution and danger templates, the orange field has square bottom corners in both versions.'
  },
  {
    id: 'danger-sign', word: 'DANGER', title: 'DANGER · sign template',
    lede: 'The danger template carries the same sample wording in white on a red field. It is the strongest of the three signal levels.',
    field: [['Danger Red, Version 4', 'CMYK 10/100/100/0'], ['Danger Red, Version 2', 'CMYK 15/100/100/0']],
    lettering: 'White in both versions, including the two rules.',
    corners: 'The black band has rounded top corners and the red field rounded bottom corners.'
  }
]

const box = (id, part) => layout[id].boxes[part]

export const INFORMATION_CARDS = Object.fromEntries(PLATES.map(({ id, title }) => [id, {
  id, title, series: 'information-signs', when: 'May 2024 and March 2026 templates', exportFormat: 'svg',
  view: { x: 0, y: 0, w: 1224, h: 1222 }, page: { w: 12, h: 11.98 }
}]))

export const informationReference = (id) => ({
  box: layout[id].reference,
  caption: 'The Version 4 (March 2026) template raster from the specification. Version 2 differs in colour only.'
})

const downloads = (id) => ({ downloads: [
  { label: 'Download Version 4 outlines (SVG)', file: `sign-reconstructions/information-signs/${id}-v4.svg` },
  { label: 'Download Version 2 outlines (SVG)', file: `sign-reconstructions/information-signs/${id}-v2.svg` },
  { label: 'Download Version 4 with live text (SVG)', file: `sign-reconstructions/information-signs/${id}-v4-editable.svg` },
  { label: 'Download Version 2 with live text (SVG)', file: `sign-reconstructions/information-signs/${id}-v2-editable.svg` }
] })

export const informationEditionFile = (id, edition) => `sign-reconstructions/information-signs/${id}-${edition}.svg`

export const INFORMATION_SIGNS = Object.fromEntries(PLATES.map(({ id, word, title, lede, field, lettering, corners }) => {
  const others = PLATES.filter((plate) => plate.id !== id)
  const parts = {
    overview: {
      label: 'Whole sign', box: INFORMATION_CARDS[id].view, pad: 0.04,
      panel: {
        eyebrow: 'Information sign template · GCPE',
        heading: title,
        lede,
        blocks: [
          { facts: [
            ...field,
            ['Band and rules', RICH_BLACK],
            ['Lettering', lettering],
            ['Typeface', 'Myriad Pro Bold and Black'],
            ['Sign size', 'Not given in the specification']
          ] },
          corners,
          'General information signs do not use these templates. They use the Province’s blue and gold sign templates.',
          { note: 'This is a vector reconstruction. The specification shows the templates as rasters only, 959 pixels wide in Version 2 and 1224 in Version 4. Panel edges, corners and colours are measured from those rasters. Each word is fitted in Myriad Pro to the raster, and the outlines are kept. The BC mark is the B.C. Design System drawing in one colour. The Edition switch loads the Version 2 drawing, fitted to its own raster.' },
          downloads(id),
          { links: others.map((plate) => ({ label: plate.title, note: 'Same layout, another signal level', to: { view: 'signs', sign: plate.id } })) },
          { sources: [specification.v4, specification.v2, designSystem] }
        ]
      }
    },
    signal: {
      label: 'Signal word', box: box(id, 'signal'), layer: `#${id}-signal`, pad: 0.1,
      panel: {
        eyebrow: 'Signal word', heading: word,
        lede: 'Widely spaced white capitals fill the black band. The rebuild matches them to Myriad Pro Black, letter-spaced by five to seven per cent of the type size.'
      }
    },
    message: {
      label: 'The hazard', box: box(id, 'message'), layer: `#${id}-message`, pad: 0.08,
      panel: {
        eyebrow: 'Sample wording', heading: 'RESTRICTED AREA, AUTHORIZED PERSONNEL ONLY',
        lede: 'Two lines of Black capitals sit between two sentence-case lines in Myriad Pro Bold. The top line names the hazard and the bottom line its risk.',
        blocks: ['The specification asks that sign text be clear, concise and plain, and that it focus on what the reader needs to do.']
      }
    },
    instruction: {
      label: 'The instruction', box: box(id, 'instruction'), layer: `#${id}-instruction`, pad: 0.1,
      panel: {
        eyebrow: 'Sample wording', heading: 'DO NOT PLAY, RECREATE, OR DISTURB THIS AREA',
        lede: 'The one action asked of the reader is set in Black capitals between two full-width rules.'
      }
    },
    contact: {
      label: 'Contact', box: box(id, 'contact'), layer: `#${id}-contact`, pad: 0.08,
      panel: {
        eyebrow: 'Sample wording', heading: 'Crown Contaminated Sites Program',
        lede: 'Three centred lines give the program’s email address and the Front Counter BC telephone number. The address and number are set in Black to stand out from the Bold text.'
      }
    },
    notice: {
      label: 'Legal notice', box: box(id, 'notice'), layer: `#${id}-notice`, pad: 0.2,
      panel: {
        eyebrow: 'Notice', heading: 'It is illegal to remove, alter, destroy or deface this sign',
        lede: 'The smallest line on the sign, in widely spaced Black capitals at the foot of the field.'
      }
    },
    mark: {
      label: 'BC mark', box: box(id, 'mark'), layer: `#${id}-mark`, pad: 0.15,
      panel: {
        eyebrow: 'Signature', heading: 'The BC mark',
        lede: 'The Province’s horizontal mark, in rich black on the white board below the field. The sun, mountains and wordmark are the B.C. Design System’s drawing, scaled to the raster.'
      }
    }
  }
  const regions = ['signal', 'message', 'instruction', 'contact', 'notice', 'mark']
  const variations = {
    label: 'Edition', toolbar: true, defaultId: 'v4',
    options: [
      { id: 'v4', label: 'Version 4 · March 2026' },
      {
        id: 'v2', label: 'Version 2 · May 2024', changed: 'Version 2, May 2024',
        loadSvg: async () => {
          const file = informationEditionFile(id, 'v2')
          const response = await fetch(`${import.meta.env.BASE_URL}${file}`)
          if (!response.ok) throw new Error(`Could not load ${file} (${response.status})`)
          const raw = await response.text()
          if (!raw.trimStart().startsWith('<svg ')) throw new Error(`Expected SVG artwork in ${file}`)
          return raw
        }
      }
    ]
  }
  return [id, { id, parts, regions, variations, order: ['overview', ...regions], spotlight: { keep: [`${id}-panel`] } }]
}))
