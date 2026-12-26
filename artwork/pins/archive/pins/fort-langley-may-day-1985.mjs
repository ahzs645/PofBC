const PLUM = '#5a1140'
const GOLD = '#d3b45f'

export default {
  id: 'fort-langley-may-day-1985',
  title: 'Fort Langley’s 63rd May Day',
  place: 'Fort Langley',
  topic: 'festivals',
  listings: ['296872249398'],
  kind: 'round',
  size: [300, 300], mm: 54, sizeFrom: 'ruler', ground: PLUM, when: '1985',
  blurb: 'A participant’s button from the village’s 63rd May Day.',
  about: ['The Fort Langley Lions gave this button to people who took part in May Day in 1985, the celebration’s 63rd year.', 'It is all lettering, gold on deep plum, with the big number doing the bragging.'],
  details: [
    { part: 'Year', label: '63rd year', words: 'The count fills the middle of the button in tall, tightly packed letters.' },
    { part: 'May Day', label: 'May Day celebrates', words: 'The day’s name is in capitals, and one looping script word leads down to the number.' },
    { part: 'Lions', label: 'Fort Langley Lions', words: 'The club that ran the day signs the top edge.' },
    { part: 'Participant', label: '’85 participant', words: 'The bottom line says who the button was for.' }
  ],
  links: [
    { label: 'Langley (Township) identity', to: { view: 'gallery', logos: 'collected-municipality-langley-township' } },
    { label: 'Langley Days, 1977', to: { view: 'pins', pin: 'langley-days-1977' } }
  ],
  backSeen: true,
  draw(k) {
    const gold = { fill: GOLD, stroke: GOLD, strokeWidth: 0.8 }
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), PLUM)),
      k.layer('Lions', k.arcText('FORT LANGLEY LIONS', { cx: 152, cy: 197, r: 160, h: 20, at: -0.5, span: 80, font: 'arimo-700', ...gold })),
      k.layer('May Day', k.text('MAY DAY', { x: 147, y: 87, h: 28.5, w: 131, font: 'arimo-700', fill: GOLD, stroke: GOLD, strokeWidth: 2.2 }),
        k.text('Celebrates', { x: 147, y: 119, h: 17, w: 88, font: 'great-vibes-400', fill: GOLD, stroke: GOLD, strokeWidth: 0.7 })),
      k.layer('Year', k.text('63', { x: 68, y: 217, h: 76, w: 65, font: 'anton-400', ...gold }),
        k.text('RD', { x: 115, y: 162, h: 18, w: 25, font: 'oswald-600', ...gold }),
        k.text('YEAR', { x: 201, y: 217, h: 76, w: 124, font: 'anton-400', ...gold })),
      k.layer('Participant', k.arcText('’85 PARTICIPANT', { cx: 149, cy: 139, r: 143, h: 20, at: 180, inside: true, span: 74, font: 'archivo-narrow-700', ...gold }))
    ]
  }
}
