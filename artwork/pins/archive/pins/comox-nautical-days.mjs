const BLUE = '#0a68ae'
const CREAM = '#ebe9da'

export default {
  id: 'comox-nautical-days',
  title: 'Comox Nautical Days',
  place: 'Comox',
  topic: 'festivals',
  listings: ['196246345312'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A topsail schooner under full sail, cream on harbour blue.',
  about: ['Nautical Days is the summer festival on the Comox waterfront, and its button puts a schooner in the middle of a wide blue sea.', 'Two square topsails ride high on the foremast, with a tall gaff mainsail and a jib below. Everything is one cream colour, so the rigging is drawn by the blue left between the sails.'],
  details: [
    { part: 'Schooner', label: 'The schooner', words: 'The hull heels a little over a few lines of water, with a flag at the masthead.' },
    { part: 'Nautical Days', label: 'Nautical Days', words: 'The festival’s name follows the top of the button in broad capitals.' },
    { part: 'Comox', label: 'Comox B.C.', words: 'The town’s name answers it along the bottom.' }
  ],
  links: [{ label: 'Comox identity', to: { view: 'gallery', logos: 'collected-municipality-comox' } }],
  backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), BLUE)),
      k.layer('Schooner', k.p(k.traced(this.id, 'ship'), CREAM)),
      k.layer('Nautical Days', k.arcText('NAUTICAL', { cx: 148, cy: 150, r: 108, h: 26, at: -30, span: 95, font: 'arimo-700', fill: CREAM, stroke: CREAM, strokeWidth: 2 }),
        k.arcText('DAYS', { cx: 148, cy: 150, r: 108, h: 26, at: 54, span: 48, font: 'arimo-700', fill: CREAM, stroke: CREAM, strokeWidth: 2 })),
      k.layer('Comox', k.arcText('COMOX', { cx: 150, cy: 150, r: 135, h: 26, at: 202, inside: true, span: 66, font: 'arimo-700', fill: CREAM, stroke: CREAM, strokeWidth: 2 }),
        k.arcText('B.C.', { cx: 150, cy: 150, r: 135, h: 26, at: 142, inside: true, span: 35, font: 'arimo-700', fill: CREAM, stroke: CREAM, strokeWidth: 2 }))
    ]
  }
}
