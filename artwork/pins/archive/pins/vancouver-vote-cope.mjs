const YELLOW = '#f2c12e'
const BLACK = '#171613'

export default {
  id: 'vancouver-vote-cope',
  title: 'Vote C.O.P.E.', place: 'Vancouver',
  topic: 'towns',
  listings: ['147701103824'],
  kind: 'round', size: [300, 300], mm: 38, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A Vancouver election button with four letters, two colours and no small talk.',
  about: ['C.O.P.E. is the Coalition of Progressive Electors, a party that runs in Vancouver’s city elections.', 'The button splits straight across: black on yellow above, yellow on black below. You could read it from the other side of a hall.'],
  details: [
    { part: 'Vote', label: 'Vote', words: 'The one word on the yellow half, in heavy black capitals.' },
    { part: 'Cope', label: 'C.O.P.E.', words: 'The initials fill the button nearly from edge to edge, every full stop included.' },
    { part: 'Emblem', label: 'The small emblem', words: 'Two hands shake across a globe, in a mark barely 5 mm wide.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backSeen: true, backStory: 'The tin is open behind, with a steel wire sprung under its rolled edge.',
  draw(k) {
    const globe = (r) => k.p(k.ellipse(160, 250, r), YELLOW)
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), BLACK)),
      k.layer('Yellow half', k.p(k.rect(320, 130, 0, -10, -10), YELLOW)),
      k.layer('Vote', k.text('VOTE', { x: 159, y: 98, h: 36, w: 129, font: 'libre-franklin-800', fill: BLACK, stroke: BLACK, strokeWidth: 0.8 })),
      k.layer('Cope', k.text('C.O.P.E.', { x: 152, y: 187, h: 52, w: 264, font: 'libre-franklin-800', fill: YELLOW, stroke: YELLOW, strokeWidth: 1.4 })),
      k.layer('Emblem', k.move(-6, 0, [
        k.c(160, 250, 18, 'none', YELLOW, 0.7), globe(14.4),
        k.l('M146 244.500H174M147.500 239.500H172.500M151 235.600H169M146 256.500H174M148 261H172M152 264.600H168M160 235.600V264.400M154 236.800Q149.500 250 154 263.200M166 236.800Q170.500 250 166 263.200', BLACK, 0.55),
        k.p('M145 246.600Q152 246.400 157 245.700Q161 244.800 164 246.600Q169 247 175 246.600V254.200Q169 253.800 165.500 254.600Q162 257.400 158.500 254.800Q152 254 145 254.200Z', BLACK),
        k.l('M157.500 248.600L163.400 252.800M159.300 247.600Q162 247.200 164.600 249.600M160 253.400L162 251.800', YELLOW, 0.6)].join('')))
    ]
  }
}
