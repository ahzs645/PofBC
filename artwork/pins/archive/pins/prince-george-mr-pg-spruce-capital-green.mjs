const [GREEN, BLACK, YELLOW, BROWN] = ['#175040', '#121219', '#e2ac18', '#4c1d17']

export default {
  id: 'prince-george-mr-pg-spruce-capital-green',
  title: 'Mr. PG, Spruce Capital of the World',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['257740181707'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'Mr. PG leans in from the side and points to the city’s big claim.',
  about: ['This Mr. PG is all straight lines, with a yellow ball for a head and two brown sticks for legs. He stands at the edge of a dark green disc, half in and half out.', 'The rest of the space goes to words, because there is a lot to say: “Mr. PG. Prince George, B.C., Spruce Capital of the World”.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'His P and G are on a yellow plate, and his peg nose is a black square.' },
    { part: 'Name', label: 'His name', words: 'Mr. PG is in thin, wide letters with a small raised R.' },
    { part: 'Slogan', label: 'Spruce Capital of the World', words: 'Rounded silver letters, each line a different size to fill the circle.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M38 56.500A34 34 0 1 1 94 18.500A150 146.500 0 1 1 60 270.700L58 284Q57 288 53 288H39Q35 288 36 283L40 253A150 146.500 0 0 1 38 56Z',
  draw(k) {
    const m = k.metal
    const block = (d, fill = BLACK) => k.p(d, fill, m, 3)
    const line = (words, x, y, h, w, more) => k.text(words, { x, y, h, w, align: 'left', font: 'varela-round-400', fill: m, stroke: m, strokeWidth: more })
    const plate = (word, y) => k.text(word, { x: 61, y, h: 21, w: 14, font: 'archivo-narrow-700', fill: m })
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Mr. PG',
        block('M51 196H67L55 284.500H40Z', BROWN), block('M74 196H87L113 275L98 279Z', BROWN), block('M42 82V108L30 122L43 147L37 160L11 122Z'), k.c(38, 162, 8.500, YELLOW, m, 2.800),
        block('M93 85L116 103L142 84L148 95L117 119L93 101Z'), k.p('M142 84Q142 72 153 70L163 82L160 92L149 97Z', YELLOW, m, 3), k.l('M151 74L157 86M146 80L153 91', m, 2.200),
        block('M43 72H93V192H49L43 160Z'), k.p(k.rect(27, 74, 5, 48, 94), YELLOW, m, 3.600), plate('P', 125), plate('G', 156),
        k.p('M52 63H74V72H52Z', m), k.c(63, 35, 30, YELLOW, m, 3.600), k.p('M33 34Q34 12 56 6L66 11L68 27L56 36L44 32Z', m), k.p('M44 23L54 15L63 25L55 33Z', BLACK), k.l('M67 15Q72 12 78 16M66 24L80 23', m, 2.600), k.p('M41 42Q60 47 78 34Q77 55 60 57Q46 56 41 42Z', m)),
      k.layer('Name', line('M', 101, 77, 41, 31, 1.200), line('R', 138, 62, 24, 15, 1.200), line('P', 162, 77, 41, 20, 1.200), line('G', 188, 77, 41, 24, 1.200), k.c(217, 76, 1.900, m)),
      k.layer('City', line('PRINCE', 149, 135, 31, 112, 3), line('GEORGE, B.C.', 101, 174, 31, 185, 3)),
      k.layer('Slogan', line('SPRUCE', 101, 206, 21, 82, 3.200), line('CAPITAL', 194, 206, 21, 85, 3.200), line('OF', 121, 236, 19, 28, 2.600), line('THE', 167, 236, 19, 49, 2.600), line('WORLD', 123, 268, 19, 95, 2.600)),
      k.layer('Rim', k.p(this.cut, 'none', m, 9))
    ]
  }
}
