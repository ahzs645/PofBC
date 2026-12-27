// The courts printed the same small royal arms. The fields below describe
// the actual spans on PD-55, down to the separate tabs of the bottom scroll.
import { decode, hash } from '../contours.mjs'
import { capitals } from './lettering.mjs'
import { shield } from './royal-shield.mjs'
import { lowerField, rim } from './royal-scroll.mjs'
import { lion, lionHead, unicorn, crest, helmet } from './supporters.mjs'

const supreme = 'source-recovered-followup-supreme-court-forms-of-address-2020'
const appeal = 'source-recovered-followup-court-of-appeal-frequently-cited-authorities-2018'
const pd55 = new URL('../../../public/identity-recovered/supreme-court/class-actions-pd55.png', import.meta.url)
const lettering = (...args) => capitals(...args, 'arimo-700')

function title(upper) {
  return upper
    ? lettering('SUPREME COURT', 203.86, 11.18, '30.8-40.1 41.5-50.7 53-61.9 64.1-73.9 75.45-83.9 86-96.8 99-107.7 114-124.3 125.8-136.75 138.8-148 150.5-160.2 161.1-170.2') + '\n' +
      lettering('OF BRITISH COLUMBIA', 220.55, 11.5, '11-21.9 23.8-31.9 38.45-47.9 50.1-59.8 61.15-63.6 64.95-74.2 75.6-78 79.7-89.1 91.2-100.4 106-116.3 118-129 131-139.2 140.9-150.1 152.5-163.1 165.7-175.3 177.45-179.95 180.9-191.9')
    : lettering('COURT OF APPEAL', 257, 14.76, '32-44.4 46.1-60.1 62.1-74 77-90 91-102.2 109-123.1 125.3-135.15 141-155.35 157-168 170.8-182 184.2-195 196.2-210.4 212-223') + '\n' +
      lettering('FOR BRITISH COLUMBIA', 278, 14.2, '7-17.4 19-33 35.05-48.1 55.9-68.1 70.3-82.8 84.9-88.1 89.3-101 102.8-106.2 107.9-119.1 121.9-133.3 141.9-154.6 156-170.1 173-183.1 184.9-196.3 199.2-213 215.9-228.1 230.9-234.2 235-249')
}

function garter(ink) {
  const point = (radius, angle) => {
    const a = Math.PI * angle / 180
    return [(160.36 + radius * Math.cos(a)).toFixed(3), (199.7 + radius * Math.sin(a)).toFixed(3)].join(' ')
  }
  const arc = (r, from, to) => 'M' + point(r, from) + 'A' + r + ' ' + r + ' 0 0 1 ' + point(r, to)
  const letters = [
    ['H', 134.1, 9], ['O', 148.4, 9.75], ['N', 161.4, 8.8], ['I', 171.9, 2.4],
    ['P', 17.2, 8.3], ['E', 27.7, 8.4], ['N', 40.3, 9.2], ['S', 52.5, 8.3], ['E', 63.7, 8.2]
  ]
  return `<g id="garter">
  <g stroke="${ink}" stroke-width="1.25" fill="none" stroke-linecap="round">
    <path d="${arc(68.65, 126, 185)}${arc(58.45, 128, 185)}${arc(67.7, 9, 70)}${arc(57.6, 9, 70)}"/>
    <path stroke-width=".65" d="${arc(71, 126, 185)}${arc(55.7, 128, 185)}${arc(70.6, 9, 70)}${arc(55.1, 9, 70)}"/>
    <path d="M94.4 192.8 102 193.3M217.7 207.8 227.7 210.7"/>
    <circle cx="97" cy="199.1" r="2.23"/>
    <circle cx="222.1" cy="206.9" r="2.07"/>
  </g>
  ${letters.map(([c, a, w]) => '<g transform="translate(' + point(a > 100 ? 63.4 : 62.68, a) + ') rotate(' + (a + 90).toFixed(2) + ') translate(-' + w / 2 + ' -4.38)">' + lettering(c, 0, 8.76, '0-' + w) + '</g>').join('\n')}
</g>`
}

function scroll(ink) {
  return `<g id="garter-end" fill="none" stroke="${ink}" stroke-linejoin="round">
  <path d="M151.2 274.1V291.6H147.4L150 295.2C148 305.1 149.2 311 159.9 318Q172.7 310.6 169.4 295.2L172.4 291.6H168.4V279.5 M154.5 275.7V293L151.7 293.8M165.7 278.8V293L167.6 293.8 M151.5 307.5 159.9 314 168.7 307.5" stroke-width="1.15"/>
  <circle cx="159.98" cy="285.9" r="3.94" stroke-width="1.4"/>
  <path d="M159.8 284.6 161.2 285.9 159.8 287.3 158.6 285.9Z" fill="${ink}"/>
  <path stroke-width="1.45" d="M154.9 306Q150.5 305.8 152.6 298Q153.6 294.3 156 294.2L158.3 296 159.9 293.6 161.7 296 163.8 294.3Q167.9 296.2 167 303.9L164.9 306.3 163 303.7 165.1 302.6 166.9 303Q164.2 298.1 159.9 301.8C159.9 301.8 156.3 298.5 153.1 302.9H156Z"/>
</g>
<g id="motto-ribbon" stroke="${ink}" fill="none" stroke-linejoin="round">
  <path stroke-width="1.04" d="M55.9 305.8H149.6L148.2 321.3H59L55.9 305.8ZM171.4 305.8H264.5L261.2 321.3H172L171.4 305.8ZM148.6 319.3H171.6M148.5 312H153M166 312H171.5"/>
  <path stroke-width=".66" d="M56.6 307.45H149M59.1 319.8H148.55M171.6 307.45H264M172 319.8H261.5M61.8 309.8 62.9 318M66.4 309.9 66.8 317.5M137.7 317.5 138.6 310M142 318.1 143.1 310M175.1 309.8 176 317.5M257.7 317.5 258.7 309.8"/>
</g>
<g id="motto">
  ${lettering('DIEU ET', 309.2, 9.76, '71.5-80.3 83-85.4 88.1-96.4 98.5-106.7 117.2-125.1 126.3-134')}
  ${lettering('MON DROIT', 309.2, 9.76, '179.15-189.5 191-199.5 201.2-209.4 215.1-223.4 225-232.8 234-243 244.4-246.7 247.5-255.9')}
</g>`
}

function signature(upper, fill) {
  return {
    fill,
    notes: 'The Court of Appeal and the Supreme Court print the same royal arms above different names. The clearer impression in Supreme Court Practice Direction 55 supplies much of the fine line work.',
    fidelityNote: 'The quartered shield, garter, divided scroll and two-line name are reconstructed. Only the exposed parts of the garter inscription are shown. Hatching, foliage and the small figures remain approximate.',
    async body() {
      const { bytes } = await decode(pd55, {})
      if (hash(bytes) !== 'c33848e2f0e13e810c10b99475499fd824eb81222fa490e8bdb3c54f8311165b') throw Error('Check PD-55')
      return `<g id="royal-arms" transform="scale(${upper ? '.613952 .612178' : '.775077 .775085'})">
${lowerField(fill)}
${rim(fill)}
${lionHead(fill)}
${helmet(fill)}
${lion(fill)}
${unicorn(fill)}
${crest(fill)}
${garter(fill)}
${shield(fill)}
${scroll(fill)}
</g>
<g id="court-name">
${title(upper)}
</g>`
    }
  }
}

export const courts = {
  [supreme]: signature(true, '#337145'),
  [appeal]: signature(false, '#d82227')
}
