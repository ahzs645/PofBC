const CREAM = '#eef0dc'
const BLUE = '#3a55b5'
const INK = '#17171a'
const ID = 'kelowna-regatta-hydroplane-cream'

export default {
  id: ID,
  title: 'Kelowna Regatta hydroplane, in red and blue',
  place: 'Kelowna',
  topic: 'festivals',
  listings: ['116983683367'], lot: true,
  kind: 'round',
  size: [300, 300], mm: 53, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A red and blue race boat skims between the two words.',
  about: [
    'A helmeted driver leans into a red and blue hydroplane, the fast, flat boats that raced on Okanagan Lake during Kelowna’s regatta.',
    'The boat nearly touches both edges, with a big swelling KELOWNA above it and REGATTA below.'
  ],
  details: [
    { part: 'Hydroplane', label: 'The hydroplane', words: 'The boat has a red hull with blue along its foot, a blue deck and a white streak between them.' },
    { part: 'Lettering', label: 'Kelowna Regatta', words: 'Heavy, rounded slab letters bend round the boat at top and bottom.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const words = { cx: 150, cy: 150, font: 'caprasimo-400', fill: INK, stroke: INK, strokeWidth: 1.4 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE), k.c(150, 150, 142, CREAM)),
      k.layer('Hydroplane', k.l('M47 131L57 111H112M60 117H96', INK, 5), k.l('M47 131L57 111H112', '#ffffff', 2.400), t('white', '#ffffff'), t('blue', BLUE), t('red', '#ee3f3b'), t('black', INK)),
      k.layer('Lettering',
        k.arcText('KELOWNA', { ...words, r: 106, at: -12, h: 30, span: 112 }),
        k.arcText('REGATTA', { ...words, r: 134, at: 158, inside: true, h: 31, span: 104 }))
    ]
  }
}
