const WHITE = '#eef0ef'
const GREEN = '#2f7a3b'
const YELLOW = '#e3cf3a'
const NAVY = '#24265c'
const SITE = 'public/initiatives/handle-with-care/bc-handle-with-care-stacked.svg'

export default {
  id: 'handle-with-care',
  title: 'British Columbia, Handle with Care',
  place: 'British Columbia',
  topic: 'public',
  listings: ['186502199063'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 232], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Mountains, sun and sea in four quick strokes, with a gentle request.',
  about: ['“British Columbia, Handle with care” asked people to look after the place they live in. The words are the kind you would find on a fragile parcel.', 'The mark is drawn as if with one fat pen: a green ridge, a yellow sun behind it and a wavy blue line for the water.'],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'One bent green line makes a tall peak and a smaller one.' },
    { part: 'Sun', label: 'The sun', words: 'The yellow sun is tucked in behind the slope between the two peaks.' },
    { part: 'Water', label: 'The water', words: 'Four rolling waves, thick at both ends like a brush stroke.' },
    { part: 'Words', label: 'Handle with care', words: 'Dark blue letters are set into the bare silver at the foot of the pin.' }
  ],
  uses: [SITE], links: [],
  backing: { pattern: 'smooth', fitting: 'bare-post', text: [{ lines: ['made', 'in B.C.'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M3 150Q4 86 46 43Q90 0 150 0Q210 0 254 43Q296 86 297 150L300 228Q300 232 296 232H4Q0 232 0 228Z',
  draw(k) {
    const cut = this.cut
    // Each colour lies inside its own metal line.
    const part = (crop, box, colour) => k.reuse(SITE, { crop, ...box, all: k.metal }).replaceAll('stroke="none"', `stroke="${k.metal}" stroke-width="17"`) + k.reuse(SITE, { crop, ...box, all: colour })
    return [
      k.layer('Ground', k.p(cut, WHITE)),
      k.layer('Plate', k.p('M0 151.500H300V232H0Z', k.metal), k.p(cut, 'none', k.metal, 17)),
      k.layer('Mountains', part([144, 56, 620, 310.2], { x: 38, y: 22, w: 212, h: 92 }, GREEN)),
      k.layer('Sun', part([471.5, 65.5, 118, 90], { x: 146, y: 23, w: 42, h: 29.2 }, YELLOW)),
      k.layer('Water', part([119, 342, 695.6, 106], { x: 28, y: 109, w: 241, h: 30 }, NAVY)),
      k.layer('Words', k.reuse(SITE, { crop: [47, 505, 841.5, 235], x: 17, y: 159, w: 268, h: 63, all: NAVY }))
    ]
  }
}
