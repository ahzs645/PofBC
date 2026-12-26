import { gamesLink } from './canada-games-2015-canfor-goalie.mjs'
const ID = 'canada-games-2015-team-quebec-owl'
const [NAVY, BLACK] = ['#152140', '#1d1513']

export default {
  id: ID,
  title: 'Team Québec’s snowy owl, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['402650141051'],
  kind: 'enamel', enamel: 'soft', metal: 'copper',
  size: [300, 291], mm: 22, sizeFrom: 'usual', ground: '#c07f55', when: '2015',
  blurb: 'A snowy owl in a few dark strokes on plain copper.',
  about: ['The snowy owl is the official bird of Québec, and it came to Prince George on the province’s pin for the 2015 Canada Winter Games.', 'The pin is a solid piece of polished copper with a sloping top edge. The bird and the words are the only things on it.'],
  details: [
    { part: 'Owl', label: 'The owl', words: 'One long line goes over the head and down the breast, until it becomes the accent on the é of Québec.' },
    { part: 'Québec', label: 'Québec', words: 'Wide, leaning letters with thick and thin strokes.' },
    { part: 'Games', label: 'Jeux du Canada', words: 'The Canada Games and the host city are named in French only.' }
  ],
  links: [gamesLink],
  cut: 'M4 0Q160 12 296 78Q300 80 300 84V286Q300 291 295 291H8Q3 291 3 286L0 4Q0 0 4 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Owl', k.p('M116 106L117 90Q119 57 160 57Q203 59 203 101Q202 139 186 160L180 170.500L187 173L176 177L161 182L174 170Q191 140 191 100Q188 67.500 160 67Q130 68 128 97L128 107Q112 126 100 133L120 129Q127 126 129.500 120Q131 130 122 138Q104 143 84 144Q76 150 71 156Q90 150 114 149Q127 145 131 136Q133 150 119 157Q90 160 70 165Q50 172 33 187Q42 170 57 158Q42 162 30 171Q42 150 62 144Q82 138 92 130Q104 114 116 106ZM134 82L149 82Q156 85 152 91Q142 95 134 82ZM186 81L171 81Q164 85 168 91Q179 94 186 81ZM159.500 89L165 99L159.500 104L154 99Z', NAVY)),
      k.layer('Québec', k.p(k.traced(ID, 'quebec'), NAVY)),
      k.layer('Games', k.text('Jeux du Canada', { x: 130, y: 239.5, h: 16.5, w: 249, font: 'arimo-700i', fill: BLACK, stroke: BLACK, strokeWidth: 1 }), k.text('Prince George 2015', { x: 149, y: 264, h: 14, w: 246, font: 'arimo-700i', fill: BLACK, stroke: BLACK, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
