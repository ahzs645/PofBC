import { contour } from '../contours.mjs'
import { published } from './native.mjs'

// Original cap widths, including the condensed O and narrow lower-case of.
const type = {
  R: 'M0 35V0H12C24 0 24 15 17 17Q21 18 21 24L22.6 35H15L14 25Q14 20 10 20H7V35ZM7 5V14H11C16 14 16 5 11 5Z',
  E: 'M0 0H19V5.6H7V13.7H18V19.4H7V29.4H19V35H0Z',
  G: 'M23 35H18L17 32Q16 35 10 35C2.5 35 0 31 0 17S3.6 -.2 12 -.2Q23 0 23 11H16Q16 5 12 5C8 5 7 8 7 17Q7 30 11 30Q16 30 16 21H11V15H23Z',
  I: 'M0 0H7V35H0Z',
  O: 'M0 17.6C0 3.7 3.2 -.25 11.4 -.25S23 3.4 23 17.6S19.6 35.1 11.4 35.1S0 31.9 0 17.6ZM7 17.6C7 27 7.75 30.2 11.4 30.2S16 27 16 17.6S15 5 11.4 5S7 8.5 7 17.6Z',
  N: 'M0 35V0H8L16.2 23.7V0H23V35H15L6.7 11.85V35Z',
  A: 'M0 35L8 0H17L25 35H17.5L16 27H8.75L7 35ZM9.4 21.4H15L12.1 6.5Z',
  L: 'M0 0H7V29.2H19V35H0Z',
  D: 'M0 0H10.3C19 0 22 4.4 22 17C22 30 18.3 35 10.5 35H0ZM7 5.2V29.6H10Q15.1 29.6 15.1 17Q15 5.2 10 5.2Z',
  S: 'M21.3 10.2H14.5C15 3.3 7.2 3.2 7.2 9C7.2 15 22 13.5 22 24.9Q22 35.4 10.65 35.4Q-.25 35.4 .05 24.1H7C6.45 32.2 14.8 31.4 14.8 26.1C14.8 19 .4 20.9 .4 9.6Q.4 -.2 11 -.2Q21.3 -.2 21.3 10.2Z',
  T: 'M0 0H21V5.65H14V35H7V5.65H0Z',
  C: 'M21.8 11H15Q15 5 11 5C7 5 7 9 7 17C7 27 7.4 30 11.3 30Q15.2 30 15.2 22H22Q22 35 11.1 35Q0 35 0 17.5Q0 0 11.1 0Q22 0 21.8 11Z',
  K: 'M0 0H7V14.5L15 0H23L13.7 15.3L23.75 35H15.7L9.2 20.8L7 24V35H0Z',
  o: 'M0 13.4C0 3.5 2.1 0 9.2 0S18.3 3.5 18.3 13.4S16.2 27 9.2 27S0 23.2 0 13.4ZM6.3 13.4Q6.3 22.4 9.2 22.4Q12 22.4 12 13.4Q12 4.5 9.2 4.5Q6.3 4.5 6.3 13.4Z',
  f: 'M1.6 34V13H0V8H1.6Q1 -1 11 0V4.4Q7.9 4.4 8 8H11V13H8V34Z',
}

async function landscape({ drawing: { native } }) {
  const purple = '#471588', green = '#429d2a', blue = '#34abcd'
  const paint = (id, fill, ink) => contour(native, (r,g,b,x,y) =>
    y < 383 && (x < 623 || (x < 635 && (b > g || y < 115))) ? ink(r,g,b) : 0,
  { id, fill, scale: 2, dust: 14, tolerance: .62, corner: .87 })
  const line = (s,x,y) => Array.from(s).map((ch,i) =>
    `<path transform="translate(${x[i]} ${y + (ch === 'o' ? 7 : 0)})" d="${type[ch]}"/>`).join('\n')
  return [
    await paint('ridge', purple, (r,g,b) => Math.min((b - g) / 106, (255 - g) / 213)),
    await paint('shore', green, (r,g,b) => Math.min((g - b) / 96, (255 - r) / 184)),
    await paint('water', blue, (r,g,b) => Math.min((g - r) / 105, (b - r) / 126)),
    `<g id="rdco" fill="${green}">
<path d="M639 115H686C729 115 744 162 701 181Q732 226 753 237V130Q753 119 743 115H795C881 115 878 220 822 239H723C712 234 685 198 672 175C709 173 724 123.2 668.5 127.8V226Q668.5 237 677 242H639Q648.1 237 648.1 226V130Q648.1 119 639 115ZM773.5 129V228C857 239 863 114 773.5 129Z"/>
<path d="M728 265C693 237 646 255 646 310C646 350 690 375 738 344L726 368C668 388 623 355 623 307C623 263 657 224 727.8 240Z"/>
<path d="M730.3 305C730 214 873 212 873 305C873 396 730.3 400 730.3 305ZM752 304C752 374 851 380 851 307C851 234 752 229 752 304Z"/>
</g>`,
    `<g id="name" fill="${purple}">
${line('REGIONALDISTRICT', [35,89,139,196,237,291,345,400,491,546,584,638,689,743,784,836], 399)}
${line('ofCENTRALOKANAGAN', [35,78,146,194,237,285,330,378,428,500,548,593,643,689,737,786,834], 461.6)}
</g>`,
  ].join('\n')
}

// The older script signature has sharp rays, a thin underline and a town
// skyline. Only the newer stacked signature matches the 2016 PDF geometry.
async function script({ drawing: { native } }) {
  const blue = '#282465', gold = '#efb71b'
  const title = await contour(native, (r,g,b,x,y) => {
    const start = x < 428 || x >= 600 ? 230 : 285
    const top = x > 560 && x < 603 ? 261 : start
    const inQ = x >= 139 && x < 151
    return y > top && (y < 344 || (inQ && y < 368)) ? (255 - g) / 206 : 0
  }, { id: 'squamish-lillooet', scale: 3, corner: .74, tolerance: .66, fill: blue })
  const lower = await contour(native, (r,g,b,x,y) => y > 368 ? (255 - b) / 223 : 0,
    { id: 'regional-district', fill: gold, scale: 3, corner: .74, tolerance: .75 })
  return `<g stroke="${blue}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="none">
<path id="rays" fill="${gold}" d="M5.8 132L116.8 178.7L98 208.2ZM101.7 106.1L146.1 157.6L120.8 172.8ZM155.3 40.2L189.4 151.7L156.2 154.6ZM200.3 151.6L252.4 85L228.7 162.8ZM26.6 228.5L91.7 220.1L88.5 252Z"/>
<path id="sun" d="M103.5 248Q110 186 161 169.6Q197.5 158.3 228.4 182.7"/>
<path id="rooftops" stroke="#e6bd49" stroke-width="1.45" d="M447.4 103.6L462.6 85L484.9 104V136H505.1V103.1L528.3 62.2L555.6 101.6H594.6V123.4H605.7V107.6L628.8 79.2L648.2 105.5L667.5 84.2L677 93"/>
<path id="range" stroke-width="2.45" d="M152.8 247.9C239 222.6 219 199 294.3 102C330 51.6 357 25 372.3 10C398.8 5.9 423.3 79.6 463.6 125C500 166 538 194 581.6 217C607 230 560.4 250.2 528 261.2Q484 279.2 436.5 276.9M905.5 194C858 166 831 155.7 794 90Q754 21.2 734.4 38.7C669 108.1 645 133.5 539 159.5C503 168.8 579 180.4 621 192Q649 200.4 679 203C763 209.3 777 288 914.5 252"/>
<path id="rule" d="M30 347.1L131.5 347.6M158 347.5L910 351.6"/>
</g>
${title}
${lower}`
}

export const districtPrints = {
  'rd-central-okanagan-earlier-landscape': {
    notes: 'The three rough strokes and RDCO sit above two rows of narrow capitals and the lower-case “of”.',
    fidelityNote: 'The openings along the brush edges follow the printed example. Their finest gaps and the uneven lettering are approximate.',
    body: landscape,
  },
  'rd-squamish-lillooet-script-2013': {
    notes: 'Five triangular rays sit to the left of two peaks. The thin line of rooftops falls between the peaks.',
    fidelityNote: 'The underline breaks below the q. The script, fine purple lines and ochre skyline follow the printed example, with small variations at the joins.',
    body: script,
  },
}
