import { existsSync, readFileSync } from 'node:fs'
import sharp from 'sharp'
import { decode, draw, hash, contour } from '../contours.mjs'
import { achievement, ambulance } from './achievement.mjs'

const input = name => new URL('../../../research/identity/arms-review-2026-12-27/' + name, import.meta.url)

async function seal(page) {
  // The higher-resolution PDF object and its placement on the slide show
  // the same impression. Account for the different source pixel grids.
  const full = existsSync(input('seal.png'))
  const source = full ? await decode(input('seal.png'), {}) :
    await decode(page.source, { crop: [367, 34, 566, 557] })
  const { width, height } = source
  function category({ x, y, w, h }) {
    // The rays of the antler and the crest cross the two inner circles.
    // The printed discontinuities belong to the impression.
    x *= 1136 / width
    y *= 1120 / height
    w *= 1136 / width
    h *= 1120 / height
    if (h > 640 || (y < 145 && w > 255)) return 'rules'
    if (Math.hypot(x + w / 2 - 563, y + h / 2 - 553) > 467) return 'legend'
    return 'arms'
  }
  const paths = []
  for (const id of ['rules', 'legend', 'arms']) {
    const path = await contour(source.native, (r, g) => (255 - g) / 224, {
      scale: full ? 2 : 4, id, fill: '#231f20', corner: .8, dust: 2, tolerance: .28,
      component: box => category(box) === id
    })
    paths.push(path)
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1136 1120" width="1136" height="1120" role="img" aria-labelledby="title desc">
  <title id="title">Great Seal of British Columbia · preliminary reconstruction</title>
  <desc id="desc">Charles III King of Canada. The Great Seal of the Province of British Columbia. Separate paths for the double rules, inscription and provincial arms follow the image on page 32 of the coronation presentation. Small counters and edges are approximate.</desc>
  <g fill-rule="evenodd" transform="scale(${1136 / width} ${1120 / height})" data-source="great-seal-2023" data-sha256="${hash(source.bytes)}">
    ${paths.join('\n    ')}
  </g>
</svg>
`
  return { ...source, svg, sourceSha256: hash(source.bytes) }
}

async function educational(page) {
  // The original PDF stores the image at twice the resolution on the
  // French-language page, with its opacity in a separate JPEG XObject.
  let colour, mask, source = page.source
  if (existsSync(input('educational-bilingual.jpeg')) && existsSync(input('educational-mask.jpeg'))) {
    colour = readFileSync(input('educational-bilingual.jpeg'))
    mask = readFileSync(input('educational-mask.jpeg'))
    const { data, info } = await sharp(mask).greyscale().raw().toBuffer({ resolveWithObject: true })
    source = await sharp(colour).joinChannel(data, { raw: info }).png().toBuffer()
  }
  const result = await draw({
    source, title: 'The Coat of Arms of British Columbia · educational painting', id: 'full-legislature-factsheet-2025',
    note: 'The Legislative Assembly’s fact sheet repeats this painting at twice the resolution on page 2. The fine modelling, handwritten ribbon and shadow are approximate.',
    settings: {
      inks: 'ffffff e6e6eb bbc7db 769cc3 2b537f 161f37 5b2f29 994525 dc2923 a0171b e67942 e2a53a fad65c ffe2a9 b16a31 187748 366a35'.split(' ').map(c => '#' + c),
      size: 1970, dust: 5, tolerance: .52, alpha: 92
    }
  })
  if (mask) result.svg = result.svg.replace('data-sha256="' + result.sourceSha256 + '"', 'data-jpeg-sha256="' + hash(colour) + '" data-mask-sha256="' + hash(mask) + '"')
  return result
}

export { ambulance }
export const recent = {
  22: { build: achievement, rect: [24, 137, 1260, 1416], placement: [37.61,157.54,1227.74,1372.78] },
  24: { use: 22, placement: [41.92,7.36,280.55,314.02] },
  26: { build: educational },
  32: { build: seal, rect: [354, 20, 591, 586], placement: [367.07,34.04,565.87,556.95] }
}
