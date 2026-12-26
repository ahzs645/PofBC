const ID = 'williams-lake-willy'
const [WHITE, BLACK, BLUE, TAN] = ['#f7f4ee', '#17191b', '#6fd0ee', '#dcc294']

export default {
  id: ID,
  title: 'Willy of Williams Lake', place: 'Williams Lake', topic: 'north',
  listings: ['266788547465'],
  kind: 'round', size: [300, 300], mm: 38, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A cowboy with a grand black moustache and a sky blue hat, introduced by name.',
  about: ['Williams Lake is stampede country, and on this button it has a face. Willy wears a big blue hat with a black band and a moustache that curls up at both ends.', 'A length of rope frames him on each side, and his name sits below in quotation marks.'],
  details: [
    { part: 'Willy', label: 'Willy', words: 'Heavy black ink does nearly everything. The only bright colour is the blue of the hat and his eyes.' },
    { part: 'Town', label: 'Williams Lake, B.C., Canada', words: 'The lettering has the thick slab ends of an old rodeo poster.' },
    { part: 'Rope', label: 'The rope', words: 'Two tan strands twist together up either side.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }],
  edgeText: { text: 'De Brij Sales 604 392-3226', at: 140, cap: 1.05 }, backSeen: true, backStory: 'A safety pin sits in the open tin back, and the rolled edge carries the name De Brij Sales and a telephone number.',
  draw(k) {
    const strand = (from, to, n) => k.repeat(n, (i) => {
      const a = from + (to - from) * (i + 0.5) / n
      return k.rot(a, 150, 150, k.rot(from < 180 ? 32 : -32, 150, 18, k.e(150, 18, 2.600, 6, TAN, BLACK, 1.800)))
    })
    const arc = (a, b) => { const at = (t) => [150 + 132 * Math.sin(t * Math.PI / 180), 150 - 132 * Math.cos(t * Math.PI / 180)].map((v) => +v.toFixed(2)).join(' '); return `M${at(a)}A132 132 0 0 1 ${at(b)}` }
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), WHITE)),
      k.layer('Rope', k.l(arc(91, 146) + arc(214, 269), BLACK, 9), strand(91, 146, 17), strand(214, 269, 17)),
      k.layer('Willy', k.move(5, 0, [k.p(k.traced(ID, 'blue'), BLUE, BLUE, 1.5), k.p(k.traced(ID, 'black'), BLACK)].join(''))),
      k.layer('Town', k.arcText('WILLIAMS LAKE B.C. CANADA', { cx: 150, cy: 150, r: 109, h: 25, span: 164, font: 'ultra-400', fill: BLACK })),
      k.layer('Name', k.text('WILLY', { x: 150, y: 282, h: 30, w: 78, font: 'ultra-400', fill: BLACK }), k.text('“', { x: 101, y: 276, h: 30, w: 14, font: 'ultra-400', fill: BLACK }), k.text('”', { x: 199, y: 276, h: 30, w: 14, font: 'ultra-400', fill: BLACK }))
    ]
  }
}
