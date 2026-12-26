import { spruce, waving } from '../shared/mr-pg.mjs'

const GREEN = '#12705f'

export default {
  id: 'prince-george-northern-capital',
  title: 'Mr. PG, B.C.’s Northern Capital',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['296872238190'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [227, 300], mm: 20.5, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'Mr. PG waves from a map of British Columbia, one boot on a stump and his axe at his side.',
  about: ['Mr. PG is Prince George’s own man of logs: a round face, a hard hat, and arms and legs of squared timber.', 'On this pin he fills a map of British Columbia, waving over the title the city gives itself, “B.C.’s Northern Capital”.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'He wears his initials down his front. Red enamel fills the shaded side of every log, so he stands out like a carving.' },
    { part: 'British Columbia', label: 'The province', words: 'The green enamel is the map of British Columbia, with Haida Gwaii and Vancouver Island off to the left.' },
    { part: 'Slogan', label: 'Northern Capital', words: 'The city’s name and its slogan curve along the foot of the map in raised gold.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M89 0C108 0 118 14 121 34Q126 45 122 54L117.500 58.500Q114 67 109 72.500L129.500 68L146 36L147.500 13.500L157 12L167 8Q178 7.500 183 20.500L175 38.500L165 45.500L145 82L115 94L114 143L133 146.500L143.500 157.500L154.500 158.500L164.500 224Q189 235 205 250L214 261L227 288Q226.500 291 219 292Q160 300 118 300Q88 299 63 292.500L54 292L32 281L24 264L10 245.500L12.500 239.500L22 240L24 217Q8 208 0 191.500L2 188L14.500 189.500L16.500 166L11 166.500L8.500 148L13 144L42 149L48.500 143.500L28 115.500L61 83.500L78 77Q65 71 59.500 60.500Q53 59.500 52.500 51Q53 44 55.500 41C56 17 70 0 89 0Z',
  draw(k) {
    const line = [k.metal, 2.6]
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('British Columbia',
        k.p('M13.500 148L44 153H141L151.500 162.500L161.500 226Q187 237 202 252L211.500 263L223 286.500Q150 299 68 289.500L38 243L30 222L22 196L18.500 190L22 159.500L15.500 162Z', GREEN),
        k.p('M4.500 192L14.500 195L21.500 215.500Q11 207 4.500 192Z', GREEN), k.p('M17.500 247L27 259L49 281.500L53 288L37 280L29 265Z', GREEN)),
      k.layer('Trees', spruce(k, 102, 170, 46, k.metal), spruce(k, 134.500, 182, 24, k.metal)),
      k.layer('Mr. PG', waving(k)),
      k.layer('Slogan',
        k.pathText('PRINCE GEORGE, B.C.', { along: 'M52 250.500Q118 275 190 258', h: 10.6, w: 134, font: 'arimo-700', fill: k.metal }),
        k.pathText('“B.C.’S NORTHERN CAPITAL”', { along: 'M62 273.500Q124 291 204 268', h: 9.2, w: 136, font: 'arimo-700', fill: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', ...[line[0], 7]))
    ]
  }
}
