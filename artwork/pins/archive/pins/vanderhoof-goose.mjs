const ID = 'vanderhoof-goose'
const [GOLD, BLACK] = ['#d6aa51', '#16181a']

export default {
  id: ID,
  title: 'Vanderhoof goose', place: 'Vanderhoof', topic: 'north',
  listings: ['266211215395'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 198], mm: 25, sizeFrom: 'usual', ground: GOLD,
  blurb: 'A Canada goose flies low over the town’s name, all in black on gold metal.',
  about: ['Vanderhoof sits on the Nechako River, where flocks of geese come down to rest on their way north and south. The town’s pin is simply one of them in flight.', 'There is no colour beyond black line on bare metal, and the edge follows the wings, the tail and the letters.'],
  details: [
    { part: 'Goose', label: 'The goose', words: 'A black neck, a pale cheek and long ragged wing feathers.' },
    { part: 'Name', label: 'Vanderhoof', words: 'A tall V leads the name, and the rest of the letters follow the curve of the bird’s belly.' }
  ],
  links: [{ label: 'Vanderhoof identity', to: { view: 'gallery', logos: 'collected-municipality-vanderhoof' } }, { label: 'Geographical Center of B.C., Vanderhoof', to: { view: 'pins', pin: 'vanderhoof-geographical-centre' } }],
  backSeen: false,
  cut: 'M0 9Q2 4 12 2Q30 -1 46 3L70 9L92 18Q105 28 113 38L125 48L150 63Q155 73 160 72Q175 52 205 37Q225 29 245 26Q262 19 272 10Q280 1 288 0Q293 2 296 14Q302 28 299 42Q294 55 288 62Q285 72 268 80L245 88Q232 94 231 101Q240 108 247 115Q252 122 252 131Q258 137 257 147Q253 152 254 161Q252 167 243 168L241 184Q238 189 232 188L210 183Q200 182 192 188Q184 194 178 193Q172 192 168 188L150 184Q120 180 82 181L74 192Q70 198 62 198Q54 198 50 190L42 135Q41 130 36 128Q20 126 6 121Q1 118 0 110Q1 106 10 104Q20 103 25 97Q40 88 60 90Q75 93 82 88Q90 80 80 72L45 57Q22 45 16 28Q8 14 0 9Z',
  draw(k) {
    const line = (d, w = 3) => k.l(d, BLACK, w)
    return [
      k.layer('Ground', k.p(this.cut, GOLD)),
      k.layer('Goose',
        k.p('M11 9L26 11L37 17L55 15L74 21L84 23L95 31L103 39L107 48L122 59L140 70L148 80L161 88L159 91L146 82L138 72L120 61L105 50L101 41L92 34L83 27L76 28L72 23L61 19L57 22L52 17L41 14L38 20L30 13L26 16Z', BLACK),
        line('M13 11Q20 24 22 35Q30 48 48 55Q75 64 90 79L116 107'),
        k.p('M7 113Q20 109 30 101Q45 95 62 99Q85 105 104 104L108 99L120 109Q106 108 101 111Q97 118 100 127L104 133Q92 126 84 120Q74 114 60 117Q45 123 34 118Q20 117 10 117Z', BLACK),
        k.p('M52 101Q45 104 44 109L38 113Q42 118 48 115Q50 110 49 106Z', GOLD), k.c(37, 103, 1.200, GOLD),
        line('M101 127Q110 136 125 139Q145 148 160 149Q180 150 191 143L221 141'),
        k.p('M181 131Q189 135 192 142L186 145Q187 137 181 131Z', BLACK),
        line('M160 89L166 102Q172 109 186 111L230 113'), k.p('M226 111H234L243 120L236 124L228 130L219 134L212 139L213 134L206 135L217 130L228 126L238 119Z', BLACK),
        line('M161 88Q175 68 205 48Q225 40 258 33Q272 23 282 10'),
        line('M196 108L206 107L210 100L222 93L232 86L234 79L250 72L258 64L272 56L278 48L290 37', 3.200),
        k.p('M283 8L281 20L275 27L268 29L276 17ZM292 20L286 29L289 35L278 40L284 30L276 34Z', BLACK)),
      k.layer('Name', k.p('M46 126Q51 121 57 124L65.500 164L76 127L84 129L72 187Q70 194 62 194Q54 194 52 188Z', BLACK), k.p(k.traced(ID, 'name'), BLACK)),
    ]
  }
}
