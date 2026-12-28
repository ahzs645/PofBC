// The filename of the website PNG mentions an underline. Its pixels show
// the 19 letters only, as on the cover of the 2026 shipping guide.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = fileURLToPath(new URL('../../', import.meta.url))
const input = 'identity-expanded/bc-cannabis-wholesale/bc-cannabis-wholesale-shipping-2026-black.svg'
const copy = 'identity-recovered/bc-cannabis-wholesale/website-margins.svg'
const sha = text => createHash('sha256').update(text).digest('hex')

export function websiteWordmark() {
  const guide = readFileSync(resolve(root, 'public', input), 'utf8')
  if (sha(guide) !== '1554847cf5897f445c6d2f3da20ab3cc9b7432de14a2d10fec5fe520c7d9a4b6' ||
      guide.match(/<path\b/g)?.length !== 19) throw Error('Review the shipping guide lettering')
  // Match the width and vertical centre of the visible type without
  // stretching the outlines. Leave every transform in PDF coordinates.
  const scale = (307.8891 - 3.3382) / (303.6018 - 2.1997)
  const x = 2.1997 - 3.3382 / scale
  const y = (2.9999 + 18.9459) / 2 - (2.5486 + 18.5645) / (2 * scale)
  const box = [x, y, 311 / scale, 22 / scale].map(n => +n.toFixed(6)).join(' ')
  return guide.replace('width="306.0" height="21.0" viewBox="0 0 306.0 21.0"',
    'width="311" height="22" viewBox="' + box + '"')
    .replace('</desc>', ' Canvas fitted to the website image. The 19 paths are unchanged.</desc>')
}

if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  const original = readFileSync(resolve(root, 'public/identity-expanded/bc-cannabis-wholesale/website-logo.png'))
  if (sha(original) !== 'aaddee8add619b0ed9d7ddd0970bd53b209cb116c1fcee5ce912d0072b67957b') throw Error('Review website margins')
  const svg = websiteWordmark()
  const output = resolve(root, 'public', copy)
  if (process.argv.includes('--check')) {
    if (readFileSync(output, 'utf8') !== svg) throw Error('Rebuild ' + copy)
  } else writeFileSync(output, svg)
  console.log(copy, Buffer.byteLength(svg), sha(svg))
}
