import { gamesLeaf, gamesLink } from './canada-games-2015-canfor-goalie.mjs'
const ID = 'canada-games-2015-transcanada'
const [WHITE, TEAL, BLUE, FIR, NIGHT] = ['#f4f5f7', '#148cb0', '#22349f', '#10251f', '#1c1e23']

export default {
  id: ID,
  title: 'TransCanada, 2015 Canada Winter Games sponsor',
  place: 'Prince George',
  topic: 'games',
  listings: ['401814382164'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [194, 300], mm: 23, sizeFrom: 'usual', ground: WHITE, when: '2015',
  blurb: 'Bright paper-cut peaks stand on a lake that breaks them into zigzags.',
  about: ['TransCanada, the pipeline company, was an official sponsor of the 2015 Canada Winter Games in Prince George.', 'Its pin is a small landscape poster. Flat blue and teal triangles rise from a black forest, and below the red shoreline the same colours come back as a jagged reflection.'],
  details: [
    { part: 'Peaks', label: 'The peaks', words: 'One full triangle, one half hidden, and one that is only its long left side.' },
    { part: 'Reflection', label: 'The reflection', words: 'The still lake repeats the colours of the hills, upside down and out of order.' },
    { part: 'Forest', label: 'The forest', words: 'The tree line is a dark silhouette, with two taller spruces standing above the rest.' }
  ],
  uses: ['public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'],
  links: [gamesLink],
  backing: { pattern: 'smooth', fitting: 'two-clutches' }, backSeen: true,
  cut: 'M2 0H192L194 2V298L192 300H2L0 298V2Z',
  draw(k) {
    const m = k.metal
    const s = k.struck
    const part = (d, fill) => k.p(d, fill, m, 2.800)
    const line = (words, y, w) => k.text(words, { x: 97, y, h: 10, w, font: 'libre-franklin-500', fill: s, stroke: s, strokeWidth: 0.9 })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('TransCanada', k.p('M31 16Q20 25 21.500 34Q24 45 37 48.500Q28 39 28 31Q28 23 31 16ZM39 22Q28 28 29.500 35Q31 42 37 45.500Q33 35 39 22ZM42 17Q55 24 55.500 34Q54 45 43 48Q50 40 50 33Q49 25 42 17ZM40 24Q48.500 29 47.500 35Q45.500 41 39 42Q44 34 40 24Z', s),
        k.text('Trans', { x: 65, y: 39, h: 12.5, w: 46, align: 'left', font: 'libre-franklin-800', fill: s }), k.text('Canada', { x: 113, y: 39, h: 12.5, w: 61, align: 'left', font: 'libre-franklin-500', fill: s })),
      k.layer('Sponsor', line('2015 CANADA', 70, 97), line('WINTER GAMES', 85, 107), line('OFFICIAL SPONSOR', 100, 132)),
      k.layer('Forest', k.p(k.traced(ID, 'forest'), NIGHT), k.p('M0 200H60L30 242H0ZM70 215H194V242H50ZM62 212L74 190L77 193L82 176L85 181L89 168L92 175L96 171L97 181L62 242H42Z', NIGHT)),
      k.layer('Leaf', gamesLeaf(k, { x: 133, y: 104, s: 0.275, ring: s, disc: WHITE })),
      k.layer('Peaks', part('M90 108L98.500 120L32 240H15Z', FIR), part('M99 121L107 134L46 240H32Z', TEAL), part('M154 182L188 240H158L142 204Z', TEAL), part('M111 155L161 240H62Z', BLUE)),
      k.layer('Reflection', k.p('M0 240H194V300H0Z', NIGHT), part('M152 247H190V288L181 296L163 272Z', FIR), part('M41 247H63L52 265ZM94 247H112L101 260Z', FIR), part('M10 247H28L14 276L4 262ZM72 247H92L82 265ZM123 247H131L145 274L138 274Z', BLUE), part('M153 253L163 270L152 287L142 272Z', BLUE),
        part('M4 263L14 276L28 251H40L52 266L64 251L71 260L76 257L82 266L94 251L101 260L109 253L116 264L123 271L131 264L141 274L152 287L164 272L180 296H4Z', TEAL), part('M182 296L189 286V296Z', TEAL)),
      k.layer('Shore', k.p('M0 239H194V247H0Z', m), k.l('M3 243H191', '#a11c2e', 3)),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
