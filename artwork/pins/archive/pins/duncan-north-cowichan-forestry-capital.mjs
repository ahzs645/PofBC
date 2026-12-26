const [CREAM, GREEN] = ['#efe7d8', '#1d5238']

export default {
  id: 'duncan-north-cowichan-forestry-capital',
  title: 'Forestry Capital of British Columbia, Duncan and North Cowichan', place: 'Duncan',
  topic: 'towns',
  listings: ['336927658361'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [205.500, 300], mm: 16, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Duncan and North Cowichan share the title of Forestry Capital of British Columbia.',
  about: [
    'Neighbours Duncan and North Cowichan held the title of Forestry Capital of British Columbia together, and this small pin puts both names on one line.',
    'A single green band draws the emblem. It loops round a map of the province, climbs to a tall point like the top of an evergreen, and comes down to a little plate at the corner. The metal follows it up into the same sharp peak.'
  ],
  details: [
    { part: 'Emblem', label: 'The green band', words: 'One wide line runs all the way from the foot of the map to the peak and down the other side.' },
    { part: 'Map', label: 'The map', words: 'British Columbia is in green, with Vancouver Island lying off the coast.' },
    { part: 'Lettering', label: 'Forestry Capital', words: 'Three lines of small gold letters, with the two communities side by side at the bottom.' }
  ],
  links: [
    { label: 'Duncan identity', to: { view: 'gallery', logos: 'collected-municipality-duncan' } },
    { label: 'North Cowichan identity', to: { view: 'gallery', logos: 'collected-municipality-north-cowichan' } },
    { label: 'Fort Nelson, BC Forest Capital 2006', to: { view: 'pins', pin: 'fort-nelson-forest-capital-2006' } }
  ],
  cut: 'M2 81.6L73.5 81.6L109.2 5.1Q114.9 -5.1 121 5.1L161.3 82.1L203.7 82.1Q205.5 82.1 205.5 84.7L205.5 296.9Q205.5 300 202.1 300L3.1 300Q0 300 0 296.9L0 83.6Q0 81.6 2 81.6Z',
  draw(k) {
    const m = k.metal
    const at = (d, fill, w = 4.400) => k.p(d, fill, m, w)
    const words = [['FORESTRY', 20.4, 256.1, 86.8, 15.8], ['CAPITAL', 117.4, 256.1, 66.9, 15.8], ['of', 32.7, 275, 15.3, 12.8], ['British', 53.1, 275, 47.5, 12.8], ['Columbia', 106.2, 275, 67.9, 12.8], ['Duncan', 13.3, 291.8, 53.1, 13.3], ['North', 77.6, 291.8, 39.8, 13.3], ['Cowichan', 123.5, 291.8, 69.4, 13.3]]
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Emblem', at('M106.2 234.7L37.8 234.7Q19.4 233.7 19.4 214.3L19.4 118.3Q20.4 98.9 39.8 98.4L85.8 98.4L116.4 33.1L149.1 98.4L166.4 98.4Q183.8 98.9 183.8 117.3L184.8 169.4L201.1 197.9L187.8 200L187.3 216.3Q186.8 233.7 169.5 234.2L126.1 234.7L126.1 207.6L106.2 207.6Z', GREEN), at('M117.4 63.2L178.7 185.2L126.1 185.2L123.5 199L100 170.4L94.9 168.3L94.4 125.5L87.3 122.9Z', CREAM), at('M158.2 110.2L169.5 110.2Q173.6 110.2 173.6 114.3L173.6 142.8L169.5 142.8Z', CREAM, 6), at('M143.9 198.4L166.4 198.4Q173 198.4 173 205.1L173 217.3Q173 224 166.4 224L143.9 224Q138.3 224 138.3 217.3L138.3 205.1Q138.3 198.4 143.9 198.4Z', GREEN, 5), k.p('M147 204.6Q152.1 202.5 153.6 207.1Q157.7 211.2 156.7 216.3Q155.2 221.4 151.6 220.9Q147.5 219.9 148 213.8Q143.4 212.7 143.9 208.1Q144.5 205.1 147 204.6ZM160.3 203.5Q164.9 203 164.9 208.7Q168.4 212.2 167.4 217.3Q165.9 221.4 161.8 220.9Q157.7 219.4 158.7 213.2Q156.7 210.2 157.2 206.6Q157.7 204.1 160.3 203.5Z', m)),
      k.layer('Map', at('M79.6 109.7L40.8 109.7Q33.2 110.2 33.2 118.3L33.2 212.2Q33.2 220.9 41.9 220.9L93.9 220.9L93.9 207.6L78.6 207.6Q74.5 194.9 65.3 184.2Q59.2 177.5 52.1 175Q47 168.3 49.5 161.2Q53.1 146.9 48.5 134.7L43.4 123.9L75.5 123.9Z', CREAM), at('M52.1 181.6Q57.2 179.1 63.3 185.7Q72.5 196.9 77.1 207.1Q75.5 213.2 69.9 209.2Q58.2 201 52.1 181.6Z', GREEN, 3), at('M38.3 168.3Q41.9 163.7 43.4 169.4L44.9 177.5Q41.9 180.6 39.3 175.5Z', GREEN, 2.600), k.l('M79.1 189.8L80.7 204.1M80.1 191.8Q85.8 188.2 87.8 193.9L88.8 202M97.5 193.3Q96.5 189.3 93.4 190.3Q90.3 192.8 91.4 198.4Q93.4 204.1 98 201.5M102.6 189.8L103.1 203M106.7 189.3L106.7 195.4M108.7 203.5L114.3 187.7L120.5 203M111.3 198.4L117.9 198.4', m, 3.400)),
      k.layer('Lettering', words.map(([line, x, y, w, h]) => k.text(line, { x, y, w, h, align: 'left', font: 'varela-round-400', fill: m, stroke: m, strokeWidth: 1.100 })).join('')),
      k.layer('Rim', k.p(this.cut, 'none', m, 11))
    ]
  }
}
