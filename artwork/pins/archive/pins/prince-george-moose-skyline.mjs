const BLACK = '#121316'
const SITE = 'public/identity-collected/northern-bc-travel-guides/pg-moose-white-2015.svg'

export default {
  id: 'prince-george-moose-skyline',
  title: 'Prince George moose and skyline',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['296872241209'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 151], mm: 31, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'The city’s moose, drawn in a few bright silver lines on shiny black.',
  about: ['A bull moose looks back over the city’s name, with buildings and hills low on either side of him.', 'This is Prince George’s moose mark done as night drawing: glossy black enamel and nothing else but thin silver line. The top of the pin follows his antlers and the skyline.'],
  details: [
    { part: 'Moose', label: 'Moose and skyline', words: 'He stands taller than the blocks beside him, and his antlers break through the top of the pin.' }
  ],
  uses: [SITE],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }, { label: 'Tourism Prince George identity', to: { view: 'gallery', logos: 'collected-tourism-prince-george' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M0 101Q0 97 4 96.500L17 95L37 80Q42 78 49 80L61 62Q64 58.500 69 58.500H88Q91 51 85 42Q78 33 85 25Q91 20 99 20Q95 9 100 4Q106 -1 114 2Q120 0 125 3Q132 -1 138 3Q148 -3 156 2Q165 2 168 8Q178 11 178 20Q178 29 171 35Q188 43 192 57H224Q230 57 233 66L257 74L281 88H295Q300 89 300 94V147Q300 151 296 151H4Q0 151 0 147Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Moose', k.reuse(SITE, { x: 4, y: 6, w: 292, h: 134, all: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
