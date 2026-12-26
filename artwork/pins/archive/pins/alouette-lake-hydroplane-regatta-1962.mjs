const CREAM = '#d9cea6'
const BLUE = '#17405e'

export default {
  id: 'alouette-lake-hydroplane-regatta-1962',
  title: 'Alouette Lake hydroplane regatta, 1962',
  place: 'Alouette Lake',
  topic: 'festivals',
  listings: ['147730028294'],
  kind: 'round',
  size: [300, 300], mm: 35, sizeFrom: 'ruler', ground: CREAM, when: '24 June 1962', maker: 'Hewco, Vancouver',
  blurb: 'A day of boat racing on Alouette Lake, in blue ink on cream.',
  about: ['The Kiwanis hydroplane regatta ran on Alouette Lake, near Maple Ridge, on June 24, 1962. This small button was made for that one day.', 'One blue ink does everything: the lettering, the racing boat and the spray it throws up behind.'],
  details: [
    { part: 'Hydroplane', label: 'The hydroplane', words: 'A low racing boat with a tall tail fin skims across the lake in a sketch of quick pen strokes.' },
    { part: 'Regatta', label: 'Kiwanis Hydroplane Regatta', words: 'The event’s name bends round the top, with REGATTA set straight beneath it.' },
    { part: 'Place and date', label: 'Alouette Lake, June 24, 1962', words: 'The lake is named in wide squared capitals, and the date follows in heavier type.' }
  ],
  links: [{ label: 'Maple Ridge identity', to: { view: 'gallery', logos: 'collected-municipality-maple-ridge' } }],
  backSeen: true, backStory: 'The rolled edge carries the maker’s name, HEWCO VANC’R, in blue. A bent steel wire inside the open tin back is the pin.',
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), CREAM)),
      k.layer('Hydroplane', k.p(k.traced(this.id, 'boat') + k.traced(this.id, 'spray'), BLUE)),
      k.layer('Regatta',
        k.arcText('KIWANIS', { cx: 148, cy: 152, r: 112, h: 27, at: -52.5, span: 63, font: 'archivo-narrow-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.8 }),
        k.arcText('HYDROPLANE', { cx: 148, cy: 152, r: 112, h: 27, at: 37.5, span: 97, font: 'archivo-narrow-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.8 }),
        k.text('REGATTA', { x: 150, y: 107.5, h: 29, w: 131, font: 'archivo-narrow-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.8 })),
      k.layer('Place and date',
        k.text('ALOUETTE', { x: 109.5, y: 205.5, h: 17, w: 137, font: 'saira-500', fill: BLUE, stroke: BLUE, strokeWidth: 1 }), k.text('LAKE', { x: 221, y: 206.5, h: 17, w: 65, font: 'saira-500', fill: BLUE, stroke: BLUE, strokeWidth: 1 }),
        ...[['June', 82.5, 57], ['24,', 144, 43], ['1962', 207, 61]].map(([words, x, w]) => k.text(words, { x, y: 253, h: 29, w, font: 'archivo-narrow-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.8 })))
    ]
  }
}
