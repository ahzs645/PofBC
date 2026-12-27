// Website signatures and printed arms use different colourways, frames and
// scrolls. Reuse the grant where the outlines match the actual impression.
import { readFileSync, writeFileSync } from 'node:fs'
import { decode, draw, escapeXml, hash } from './contours.mjs'
import { removePaper } from './arm-fits.mjs'
import { clearLetters, letterScroll } from './civic-lettering.mjs'
import { midwayPrint } from './midway.mjs'
import { compare } from './proof.mjs'
import { findGalleryEntry } from '../../src/gallery/collections.js'
import arms from '../../src/arms/reconstructions.json' with { type: 'json' }

process.env.POFBC_FITTER ??= 'curves'
const pub = file => new URL('../../public/' + file, import.meta.url)
const index = new URL('../../src/gallery/rasterReconstructions.json', import.meta.url)
const records = JSON.parse(readFileSync(index))
const website = key => 'source-recovered-municipal-' + key + '-website-logo'
const civic = {
  kaslo: {
    register: 1663, title: 'Village of Kaslo',
    note: 'The website shows the blue arms on a cropped white oval. The Canadian Heraldic Authority illustration supplies the bird, boat and folded scroll with INDUSTRY, PROGRESS and WEALTH.',
    detail: 'The website print is very small. The blue inks and pale scroll are fitted to that print. Small feather lines and the lettering are approximate.',
    // Measured alpha edge of the original oval. Its centre lies above the image centre.
    mount: '<path id="oval" fill="#ffffff" d="M26.85 0H197.15A112 128.5 0 1 1 26.85 0Z"/>',
    transform: 'translate(50.602 19.058) scale(.24484 .24395)',
    inks: {
      '#003267': '#4360a9', '#001450': '#364e9e', '#38598b': '#5773bc', '#7791ae': '#95a7d4',
      '#11121e': '#2b2844', '#17131e': '#342a38', '#eae4d5': '#ffffff', '#d2ccbd': '#ebeaf3',
      '#a8a9a3': '#c7c7cf', '#394556': '#586278', '#491c0d': '#534251', '#856053': '#94818a', '#623c2d': '#635461'
    }
  },
  sayward: {
    register: 1541, title: 'Village of Sayward',
    note: 'The website pairs the register arms with the two-line name. The swan, two elk, salmon, killer whale and AMICUS · NATURAE scroll all come from the same drawing.',
    detail: 'The lettering of Village of Sayward follows the published shapes. The fine outlines in the arms and the capitals on the scroll are approximate.',
    transform: 'translate(.066 .379) scale(.67165 .67164)',
    settings: {
      inks: ['#020202'], size: 2160, dust: 4, tolerance: .22,
      isolate({ data, info }) {
        for (let i = 0; i < data.length; i += 4) {
          data[i + 3] = i / 4 % info.width < 340 ? 0 : 255 - data[i + 1]
        }
      }
    }
  },
  armstrong: {
    register: 756, title: 'City of Armstrong',
    note: 'The city uses an olive and green rendering. It retains the pheasant, the sun, the cornucopia and the three parts of the motto, PRIDE, SPIRIT and VISION.',
    detail: 'The colours, black outlines and complete scroll follow the website. Shading, grain and the hand-fitted inscription are approximate.',
    palette: 'ffffff a29061 008265 000000 535344 7a6e4e d2c6aa 124b3d 00705d 45aa99 a4d4cb ceddd7 b7b7b7 878787 444445 1f1f20 59482e',
    settings: { size: 1594, neutral: 14, dust: 5, tolerance: .31 }
  },
  duncan: {
    id: 'municipal-duncan-coat-of-arms-colour', register: 507, title: 'City of Duncan',
    note: 'The 2020 annual report shows the stag and red shield above a fish and the motto UNITY AND PROGRESS. Its blue and silver shading differs from the register illustration.',
    detail: 'Fitted to the report illustration. Silver highlights, fine lines in the trees and the letters of the motto remain approximate.',
    palette: 'fefefe 324796 2c3178 232551 989199 563329 8a5649 96362a 833421 c0beb7 cecbca 989eaa aebac6 aebaba babac6 625546 475463 4f66a9 506e63 234247 80937e b69756 8f7635 cdc184 542b26',
    settings: { size: 1950, dust: 11, tolerance: .49 }
  },
  midway: {
    id: 'midway-coat-of-arms-2014-letterhead', register: 1707, title: 'Village of Midway',
    note: 'The 2014 letterhead uses a wider rendering than the register painting. The scroll reads BETWEEN THE MOUNTAINS AND THE SEA.',
    detail: 'The letter survives in narrow raster strips. The bull, antlers and locomotive wheels follow the register drawing. Colour and position are approximate, particularly at the base of the scroll.',
    fit: midwayPrint,
    inks: {
      '#150e0d': '#403739', '#970707': '#cd2018', '#0d155f': '#070f83', '#b1b9c6': '#a0c6ee',
      '#005a00': '#00570f', '#ddd9d5': '#d8eaf0', '#71655d': '#647d90', '#4d0000': '#810000',
      '#002d00': '#0e340d', '#a16800': '#ab441d', '#c29656': '#d66636', '#42352d': '#352730',
      '#080d38': '#0a0a4d', '#9e9289': '#9ca4ac', '#1c110f': '#2b2222'
    }
  }
}

function content(svg) {
  const match = svg.match(/<\/desc>\s*([\s\S]+)<\/svg>/)
  if (!match) throw Error('Expected an editable drawing with a description')
  return match[1].trimEnd()
}

function fromGrant({ register, transform, fit, inks = {} }) {
  const key = 'cha-' + register + '-arms-1'
  const record = arms[key]
  const svg = readFileSync(pub(record.file), 'utf8')
  if (hash(svg) !== record.sha256) throw Error('Rebuild ' + key)
  const paths = content(svg).replace(/#[\da-f]{6}/gi, colour => inks[colour] ?? colour)
  const placement = transform ? ' transform="' + transform + '"' : ''
  return '  <g id="grant-' + register + '"' + placement + ' data-sha256="' + record.sha256 + '">\n' +
    (fit ? fit(paths) : paths) + '\n  </g>'
}

for (const [key, spec] of Object.entries(civic)) {
  const { title, note, detail, settings, palette, register, transform } = spec
  const id = spec.id ?? website(key)
  const entry = findGalleryEntry(id)
  const original = (entry.versions ?? [entry.asset]).find(v => v.id === id)
  if (original.isVector || original.reconstruction) throw Error('Review image for ' + id)
  const source = pub(original.file)
  const sketch = settings && await draw({
    source, title, id, note,
    settings: {
      ...settings, ...(palette ? {
        inks: palette.split(' ').map(c => '#' + c),
        isolate(image) {
          if (key !== 'armstrong') removePaper(image)
          clearLetters(key, image)
        }
      } : {})
    }
  })
  const drawing = sketch ?? await decode(source, {})
  const { width, height } = drawing
  const parts = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-labelledby="title desc">',
    '  <title id="title">' + escapeXml(title) + ' · reconstruction</title>',
    '  <desc id="desc">' + escapeXml(note + ' ' + detail) + '</desc>',
    spec.mount && '  ' + spec.mount,
    (transform || spec.fit) && fromGrant(spec),
    sketch && content(letterScroll(key, sketch.svg)).replace('id="artwork"', 'id="website-' + key + '"'),
    '</svg>'
  ]
  drawing.svg = parts.filter(Boolean).join('\n') + '\n'
  // Web and register ink IDs can coexist in a signature. Scope the name separately.
  if (transform && sketch) drawing.svg = drawing.svg.replace(/(<g id="website-[\s\S]+)$/, text => text.replaceAll('id="ink-', 'id="name-ink-'))
  const file = records[id]?.file ?? 'identity-collected/reconstructions/' + id + '.svg'
  const sha256 = hash(drawing.svg)
  writeFileSync(pub(file), drawing.svg)
  records[id] = {
    sourceId: id, file, sha256, darkBackground: false, notes: note, fidelityNote: detail,
    reconstructionDate: '2026-12-27',
    references: [{ label: 'Canadian Heraldic Authority · ' + title, url: 'https://www.gg.ca/en/heraldry/public-register/project/' + register }]
  }
  console.log(key, await compare(drawing, 'light', process.env.PROOF_DIR, id))
}
writeFileSync(index, JSON.stringify(records, null, 2) + '\n')
