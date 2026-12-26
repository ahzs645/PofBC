const YELLOW = '#eae322'
const RED = '#e93a27'
const INK = '#242427'
const ID = 'kelowna-regatta-hydroplane-yellow'

export default {
  id: ID,
  title: 'Kelowna Regatta hydroplane, in yellow',
  place: 'Kelowna', topic: 'festivals',
  listings: ['113719862123'],
  kind: 'round', size: [300, 300], mm: 53, sizeFrom: 'usual', ground: YELLOW, maker: 'Loder Collier, Edmonton',
  blurb: 'A red race boat on a yellow you could spot from across the lake.',
  about: [
    'Hydroplanes barely touch the water at speed, and they were one of the loud, fast attractions of the Kelowna Regatta on Okanagan Lake.',
    'This boat stretches the full width of the button. Only red and black are printed, so the yellow of the button shows through as trim, seats and the gleam along the hull.'
  ],
  details: [
    { part: 'Hydroplane', label: 'The hydroplane', words: 'Two long red floats run ahead of the driver, who leans in low under a red helmet.' },
    { part: 'Lettering', label: 'Kelowna Regatta', words: 'Fat, swelling slab letters bend round the boat at top and bottom.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  edgeText: { text: 'Loder Collier   Edmonton Alta.   Made in Canada', at: 0, cap: 1.4 }, backSeen: true,
  backStory: 'The maker’s name runs round the yellow edge, and a sprung steel wire crosses the open tin back.',
  draw(k) {
    const words = { cx: 150, cy: 150, font: 'caprasimo-400', fill: INK, stroke: INK, strokeWidth: 1.4 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), YELLOW)),
      k.layer('Hydroplane', k.p(k.traced(ID, 'red'), RED), k.p(k.traced(ID, 'black'), INK)),
      k.layer('Lettering',
        k.arcText('KELOWNA', { ...words, r: 107, at: -6.5, h: 32, span: 119 }),
        k.arcText('REGATTA', { ...words, r: 136, at: 173, inside: true, h: 32, span: 102 }))
    ]
  }
}
