const BLUE = '#1f2a63'
const RED = '#cc3230'
const SUN = '#f3cd27'
const WHITE = '#e9e0cf'
const FLAG = 'artwork/flag/spirit-of-bc-flag.svg'
const BADGE = 'artwork/posters/our-british-columbia/assets/bc-pavilion-expo86-reconstructed.svg'
const CLOTH = 'M0 721.6L77 138.6C173 76 320 -5 359 45C389 63 359 124 373 140C392 162 432 121 445 116L488 92L587 28L623 6C653 -1 682 -6 698 18C710 37 687 90 703 96C721 104 805 51 805 51L873 30L939 10L882 516C863 522 830 533 803 546C744 576 684 609 655 606C646 605 637 604 635 596L637 545L637 540C637 521 628 504 615 506C577 513 444 628 395 646C381 651 341 663 330 656C319 649 308 637 308 622C308 602 313 568 305 556C285 526 241 564 185 596C45 677 -1 727 0 722Z'

/** The waving flag of the 1980s in a pin's own inks, with the white of the cloth behind it. */
export function wavingFlag(k, { x, y, w, h, blue, red, sun, white, line = 0 }) {
  return (white ? k.p(k.shift(CLOTH, { sx: w / 939.2, sy: h / 721.7, x, y }), white, line ? white : undefined, line) : '') +
    k.reuse(FLAG, { x, y, w, h, colours: { '#013366': blue, '#ad0000': red, '#fcba19': sun } })
}

export default {
  id: 'bc-pavilion-brushed-gold',
  title: 'British Columbia Pavilion',
  place: 'British Columbia',
  topic: 'expo-pne',
  listings: ['257223881873'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'The waving flag and the pavilion’s name, printed straight on brushed gold.',
  about: [
    'This square plate has no enamel and no border. The provincial flag ripples across bare gold metal, and the words British Columbia Pavilion stand beneath it in dark blue.',
    'The same flag and the same tucked together capitals appeared on the province’s pavilion badge for Expo 86 in Vancouver.'
  ],
  details: [
    { part: 'Flag', label: 'The waving flag', words: 'The flag of British Columbia caught in the wind: the Union Jack above, a rising sun in the middle and two blue waves below.' },
    { part: 'Name', label: 'British Columbia Pavilion', words: 'The tall B and C lean out past their neighbours, and the curl of the C tucks in under the B.' }
  ],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  uses: [BADGE],
  backing: { pattern: 'smooth' },
  cut: 'M22 0H278Q300 0 300 22V278Q300 300 278 300H22Q0 300 0 278V22Q0 0 22 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Flag', wavingFlag(k, { x: 53, y: 33, w: 201, h: 145, blue: BLUE, red: RED, sun: SUN, white: WHITE, line: 1.5 })),
      k.layer('Name',
        `<g stroke="${BLUE}" stroke-width="2.6">${k.reuse(BADGE, { crop: [33, 382, 436, 170], x: 42, y: 181, w: 206, h: 68, all: BLUE }).replaceAll(' stroke="none"', '')}</g>`,
        k.reuse(BADGE, { crop: [58, 557, 389, 78], x: 62, y: 256, w: 172, h: 28, all: BLUE }))
    ]
  }
}
