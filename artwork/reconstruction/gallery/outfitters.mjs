import { readFileSync } from 'node:fs'
import { place } from './layers.mjs'

// Retain only the three groups of outlined lettering from PofBC's earlier
// reverse drawing (c71179a5ad4247ccf95b4e53024cd7a8d8483164ad7ca7a1b4485721e778e239).
const type = readFileSync(new URL('./outfitters-type.xml', import.meta.url), 'utf8')

// Mark out the scene on the larger 215 by 192 website image. Both impressions
// show one rider and a second horse with a pack. The sky runs under all ridges.
function wildlife(print) {
  const scene = `<defs><clipPath id="horizon"><path d="M0 107A107.5 107 0 0 1 215 107Z"/></clipPath></defs>
<g clip-path="url(#horizon)">
<rect width="215" height="107" fill="#d2d5e4"/>
<circle id="sun" cx="117" cy="41.4" r="35.1" fill="#fbb51b"/>
<path id="rear-range" fill="#50618e" d="M15 31L30 36L39 36.5L47 39L64 42L72 40L82 35.8L86.5 36.4L99.5 44.9L113 41.5L125 35.8L133.1 34.7L140.5 30L154 34.3L165 38.4L191 43.4L211 44V112H0Z"/>
<path id="middle-range" fill="#233f72" d="M0 44L36 49L45 46L60 45.8L64.6 49.4L72 52L78 57.7L95 55.9L111 51L122 48.8L136 53L143 52.8L151 47.3L170.4 42.8L176.1 46.4L196 52L206 50V109H0Z"/>
<path id="front-range" fill="#03285a" d="M0 55L23 56L38 61L61 62L82 57.7L105 58.5L117 62.4L128 61.1L141 69L170 67.2L189 65.6L205 54.7L220 48V112H0Z"/>
<g fill="#ffffff">
<path id="river" d="M215 90.6C137 91.4 135 91.8 151 97C166 102 177 104.4 175.1 107H211.2C212.4 100.4 195 100.6 166 96.8C147 94.1 176 92.5 215 91.2Z"/>
<path id="bank-detail" d="M171.2 86.2Q172.4 81.5 176.8 79L181.3 81.4L184.4 87.7L182 87.2L180.4 84.1L176.5 84.4L173.2 86.6Z"/>
<path id="pack-horse" d="M22.4 89.3Q21.9 85.3 23.8 81.1C24.7 71.3 24.5 66.1 39.1 65.8V62.1Q39.2 60 42 60H55Q58.4 60 58.4 63.4V66C64.5 65.7 71 61 78.5 58.8L80.7 55.9L81.8 60.4Q85.3 62.2 88.3 71L86.9 74.1Q85.9 74.8 84.6 73.4L77.3 69.5L75.3 69.1L67.4 78.5Q67.6 83 64.6 85L61.2 101.5L63.4 107H57.7L56.3 104L58.6 86.1L57.6 85.3Q43.8 87.3 37.9 82.1L31.9 92.7L31.1 98.1L33.9 103.8L36.5 106.9H31.7L28.4 96.2L28.6 90L25.4 94.6L25.8 103.8L27.2 107H24.1L22.6 95L23.9 89Z"/>
<path id="saddle-horse" d="M97.6 88Q96.2 85.4 98.3 81.7C98.2 72.7 103.1 67.6 115.1 68.9L116.2 66.6L129 65.7L131.8 69.3C138.1 68 144.5 64.4 150.7 62.6L153 59L153.6 63.5L159.9 73.7L158.6 76.8L155.9 76.2L148.5 72L140.4 81Q140.4 85 137.3 87.8L135.2 102.6L136.3 106.9H130.3L131.6 89.5L130.1 88.6Q119.3 90.1 112.3 84.7L106.1 95.6L106.6 101.6L110.8 107H106.1L102.9 96.5L104.3 91.1L100.3 96.4L100.6 104.3L102.2 107H98.7L97.2 96.3L98.1 92.3Z"/>
<path id="rider" d="M117.9 66.9L117.1 54.7L120.6 50.2L119.7 47.7L116.4 47.4L120.1 45.8L120.3 43.9L124.6 43.8L125.4 46.1L128 46.6L125.2 47.2L125.6 49.8L123.4 50.9L126.8 59.1L132.3 61.5L132 63.8L124.9 62L129.4 64.4L129.5 68.1L127 69Z"/>
</g>
<g id="reins" fill="none" stroke="#ffffff" stroke-width=".38">
<path d="M67 77Q80.3 82.4 81.5 78.7L83.2 73M70.1 78Q78 92.5 99.6 87.6M141.3 80.7L150.8 82.1L154.5 75M131 62.9L133 69"/>
</g>
</g>`
  // Keep the light type separate from the white knockout in the illustration
  // so the gallery can darken the words alone on pale paper.
  const lettering = print ? type.replace(/fill="#ffffff"/g, (ink, at) =>
    at > type.indexOf('Association of') && at < type.indexOf('Wildlife First') ? 'fill="#6b7b68"' : 'fill="#102958"') : type.replaceAll('#ffffff', '#fefefe')
  const line = `<rect id="rule" x="2" y="169.4" width="211" height="3.2" rx="1.6" fill="${print ? '#102958' : '#fdb328'}"/>`
  const mark = [scene, place(lettering, [0,0,215 / 184,192 / 164]), line].join('\n')
  return print ? place(mark, [37.71, 6.43, .57193, .5753]) : mark
}

const notes = 'Both Wildlife First signatures use a single mountain scene, with a rider, pack horse, fine reins and a bend in the river. The three existing lines of outlined type use Oswald and Roboto Condensed.'
const fidelityNote = 'The rider’s hat, tack and small white mark above the river are approximate at the resolution of the source.'

export const outfitters = {
  'guide-outfitters-association-bc-wildlife-first-reverse': {
    notes, fidelityNote: fidelityNote + ' The website image cuts off the bottom of the tagline. The full line follows the appendix printing.', body: () => wildlife(false),
  },
  'guide-outfitters-association-bc-appendix-2024': {
    notes, fidelityNote: fidelityNote + ' The printed copy has a blue rule and a grey-green second line.', body: () => wildlife(true),
  },
}
