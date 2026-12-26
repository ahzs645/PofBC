const CREAM = '#f0ead3'
const BLUE = '#2145a6'
const PALE = '#a9bfd6'
const GREEN = '#4f7f3c'
const SITE = 'public/identity-display/rd-fraser-valley-landscape-2004.light.svg'

export default {
  id: 'fraser-valley-regional-district',
  title: 'Fraser Valley Regional District', place: 'Fraser Valley',
  topic: 'towns',
  listings: ['257693117440'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 268], mm: 22, sizeFrom: 'usual', ground: CREAM,
  blurb: 'The regional district’s landscape mark: a tall fir, a pale mountain and the river.',
  about: ['The Fraser Valley Regional District fits its whole landscape into one mark, with the initials set between mountain and river.', 'The pin has the same soft pillow shape as the frame of the mark, edged in gold.'],
  details: [
    { part: 'Mark', label: 'Fir, mountain and river', words: 'The fir breaks through the blue frame at the left, close to the viewer, with the mountain far behind.' }
  ],
  uses: [SITE],
  links: [{ label: 'Fraser Valley Regional District identity', to: { view: 'gallery', logos: 'collected-regional-district-fraser-valley' } }],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M32 6Q150 -6 268 6Q282 7 285 21Q315 134 285 247Q282 261 268 262Q150 274 32 262Q18 261 15 247Q-15 134 15 21Q18 7 32 6Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Mark', k.reuse(SITE, { crop: [8.058, 4.26, 91.697, 67.74], x: 4.400, y: 5, w: 289, h: 205.400, drop: ['#ffffff'], colours: { '#3a2e7c': BLUE, '#cbd0c7': PALE, '#507633': GREEN } }),
        k.reuse(SITE, { crop: [20, 72, 70, 9], x: 42, y: 210.400, w: 220.600, h: 27.300, drop: ['#ffffff'], all: PALE })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 10))
    ]
  }
}
