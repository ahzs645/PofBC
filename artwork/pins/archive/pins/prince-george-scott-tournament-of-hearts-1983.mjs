const [INK, WHITE, RED] = ['#191b2a', '#eef0ee', '#a4162a']

export default {
  id: 'prince-george-scott-tournament-of-hearts-1983',
  title: 'The Scott Tournament of Hearts, 1983',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['296872250334'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 28, sizeFrom: 'ruler', ground: INK, when: '1983', maker: 'Artiss, Regina',
  blurb: 'Four red hearts meet at their points for Canada’s women’s curling championship.',
  about: ['The Scott Tournament of Hearts is the Canadian women’s curling championship, and in 1983 it was played in Prince George.', 'Four fat red hearts turn round the centre like the leaves of a clover. A heavy silver ring holds the name of the event above and the host city below.'],
  details: [
    { part: 'Hearts', label: 'Four hearts', words: 'The gaps between them make a white cross.' },
    { part: 'Tournament', label: 'The tournament', words: 'Chunky storybook capitals in raised silver.' },
    { part: 'Host city', label: 'Prince George ’83', words: 'A dot on each side marks off the host city and the year.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'hammered', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['ARTISS-REGINA', 'TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const m = k.metal
    const heart = 'M0 -9L-46 -54Q-57 -66 -50 -79Q-41 -92 -25 -91.500Q-6 -90 0 -72Q6 -90 25 -91.500Q41 -92 50 -79Q57 -66 46 -54Z'
    const word = { cx: 150, cy: 150, fill: m, stroke: m }
    return [
      k.layer('Ground', k.p(this.cut, INK)),
      k.layer('Field', k.c(150, 150, 106, WHITE, m, 4)),
      k.layer('Hearts', k.repeat(4, (i) => k.p(k.shift(heart, { x: 150, y: 150, turn: 90 * i }), RED, m, 4))),
      k.layer('Tournament', k.arcText('THE SCOTT TOURNAMENT OF HEARTS', { ...word, r: 116.500, h: 19, at: -3, span: 246, font: 'young-serif-400', strokeWidth: 0.8 })),
      k.layer('Host city', k.arcText('PRINCE GEORGE ’83', { ...word, r: 135.500, h: 19, inside: true, span: 98, font: 'besley-700', strokeWidth: 0.4 }), [232.5, 126.5].map((a) => k.c(150 + 126 * Math.sin(a * Math.PI / 180), 150 - 126 * Math.cos(a * Math.PI / 180), 2.800, m))),
      k.layer('Rim', k.p(this.cut, 'none', m, 9))
    ]
  }
}
