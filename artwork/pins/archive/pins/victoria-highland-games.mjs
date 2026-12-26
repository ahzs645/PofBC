const BLUE = '#1487bd'
const CREAM = '#ece9d8'

export default {
  id: 'victoria-highland-games',
  title: 'Victoria Highland Games',
  place: 'Victoria',
  topic: 'festivals',
  listings: ['336651800308'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'Three plain words, as big as the button allows.',
  about: [
    'No pipers, no thistles, no tartan. This button for the Victoria Highland Games says its name in tall cream capitals on a bright blue ground and leaves it there.',
    'Set that large, it could be read from the far side of the field.'
  ],
  details: [{ part: 'Lettering', label: 'Victoria Highland Games', words: 'Three stacked lines of heavy, narrow capitals, with the longest word across the middle.' }],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backSeen: true,
  draw(k) {
    const line = { font: 'archivo-narrow-700', fill: CREAM, stroke: CREAM, strokeWidth: 3.200, track: 0.05, h: 40.5 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE)),
      k.layer('Lettering',
        k.text('VICTORIA', { x: 151, y: 113, w: 224, ...line }),
        k.text('HIGHLAND', { x: 151, y: 168, w: 252, ...line }),
        k.text('GAMES', { x: 148, y: 222.500, w: 177, ...line }))
    ]
  }
}
