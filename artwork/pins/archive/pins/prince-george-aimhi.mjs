const NAVY = '#161c33'
const CREAM = '#f1e8ae'
const FIELD = '#a19b70'

export default {
  id: 'prince-george-aimhi',
  title: 'AiMHi',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['296872240320'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 212], mm: 19, sizeFrom: 'ruler', ground: FIELD,
  blurb: 'Two letters in the AiMHi name turn into people standing between the others.',
  about: ['AiMHi is a community living organization in Prince George, and its name does the talking on this small oval pin.', 'Each small letter i is a standing figure, with the dot for a head, so two people take their place among the big capitals.'],
  details: [
    { part: 'Letters', label: 'The capitals', words: 'The heavy A leans back like a ramp, and all the capitals share one pale outline.' },
    { part: 'Figures', label: 'Two people', words: 'Both figures stand as tall as the letters, arms at their sides.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M150 0A150 106 0 1 0 150 212A150 106 0 1 0 150 0Z',
  draw(k) {
    const big = 'M32.500 141L70 82Q73.500 77 79 77H93Q95.500 77 95.500 79.500V138.500Q95.500 141 93 141H77.500V133.500Q77.500 131 75 131H62.500Q60 131 58.500 133.500L53.500 141ZM71.500 115H78V106Z'
      + 'M134 77H151L162.500 102.500L171 79H190Q192.500 79 192.500 81.500V139Q192.500 141 190.500 141H171V121.500L163 141H160L151.500 121.500V141H134Q131.700 141 131.700 139V79.500Q131.700 77 134 77Z'
      + 'M199 79H215.500Q217.500 79 217.500 81V100H222V81Q222 79 224 79H241Q243 79 243 81V139Q243 141 241 141H224Q222 141 222 139V121H217.500V139Q217.500 141 215.500 141H199Q197 141 197 139V81Q197 79 199 79Z'
    const person = (x, y) => k.shift('M0 -10.800A10.800 10.800 0 1 0 0 10.800A10.800 10.800 0 1 0 0 -10.800ZM-7.500 15.800H7.500Q9.200 15.800 9.200 17.500V52.500H2V39Q2 37 0 37Q-2 37 -2 39V52.500H-9V17.500Q-9 15.800 -7.500 15.800ZM-14.500 15.800H-13Q-12.300 15.800 -12.300 17V36H-15.700V17Q-15.700 15.800 -14.500 15.800ZM13 15.800H14.500Q15.700 15.800 15.700 17V36H12.300V17Q12.300 15.800 13 15.800Z', { x, y })
    const people = person(114, 88.500) + person(260.500, 89)
    return [
      k.layer('Ground', k.p(this.cut, FIELD)),
      k.layer('Outline', k.p(big + people + 'M98 100H130V141H98ZM245 101H275V120H245ZM250 110H271V141H250Z', CREAM, CREAM, 7)),
      k.layer('Letters', k.p(big, NAVY)),
      k.layer('Figures', k.p(people, NAVY)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
