const SITE = 'public/identity-recovered/municipalities/penticton/municipal-penticton-annual-report-2016.svg'

export default {
  id: 'penticton-cherries-and-lakes',
  title: 'City of Penticton, blossom, fruit and two lakes', place: 'Penticton', topic: 'towns',
  listings: ['364291440733'],
  kind: 'enamel', enamel: 'printed', metal: 'brass', size: [300, 111], mm: 32, sizeFrom: 'usual', ground: '#b39459',
  cut: 'M44 0H250Q276 0 289 18Q300 34 300 55Q300 76 284 89Q268 101 246 101Q226 101 212 90L206 85Q203 83 199 83H143Q140 83 138 86Q126 111 106 111Q94 111 84 103Q82 101 79 103Q70 110 58 110Q44 108 36 94Q34 91 30 91Q12 90 7 78Q4 70 4 60Q0 50 0 40Q1 10 26 2Q36 0 44 0Z',
  blurb: 'The whole Okanagan summer on one gold plate: blossom, cherries, sails and sunshine.',
  about: ['Penticton’s city logo, printed in full colour on brushed gold and cut to follow its own shape.', 'Pink blossom ripens into red fruit along the bottom. The last letter curls into a round window, with a yellow beach, green hills and a sail on blue water.'],
  details: [
    { part: 'Logo', label: 'The city logo', words: 'The big brush letters run from fruit blossom on the left to a lake scene on the right, and a small orange sail crosses the blue band between them.' }
  ],
  uses: [SITE],
  links: [
    { label: 'Penticton identity', to: { view: 'gallery', logos: 'collected-municipality-penticton' } },
    { label: 'Flag of the City of Penticton', to: { view: 'flags', flag: 'cha-158-flag-2' } }
  ],
  draw(k) {
    // The logo's colour blends keep their two ends and two steps between.
    const eased = (markup) => markup.replace(/(<(radial|linear)Gradient[^>]*>)([\s\S]*?)(<\/\2Gradient>)/g, (all, open, kind, inner, close) => {
      const stops = inner.match(/<stop[^>]*\/>/g) ?? []
      return open + [0, 1, 2, 3].map((i) => stops[Math.round(i * (stops.length - 1) / 3)]).join('') + close
    })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Logo', eased(k.reuse(SITE, { x: 14.500, y: 13.500, w: 270, h: 83.500 })))
    ]
  }
}
