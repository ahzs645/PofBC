import { gamesLeaf, gamesLink } from './canada-games-2015-canfor-goalie.mjs'
const ID = 'canada-games-2015-team-pei'
const [DARK, GREEN, BLUE, WHITE, RED] = ['#25262c', '#0f5a33', '#2350a0', '#f4f5f7', '#b3161f']

export default {
  id: ID,
  title: 'Team PEI, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['404126089342'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 228], mm: 32, sizeFrom: 'usual', ground: DARK, when: '2015',
  blurb: 'Prince Edward Island, its long bridge and one enormous snowflake.',
  about: ['The smallest province brought one of the busiest pins to the 2015 Canada Winter Games in Prince George.', 'The green island lies along the bottom with the Confederation Bridge arching over it. A snowflake bigger than the island climbs out of the corner, with the red Games leaf at its foot.'],
  details: [
    { part: 'Island', label: 'The Island', words: 'Its bays and long eastern point are easy to pick out, and 2015 is stamped into the green.' },
    { part: 'Bridge', label: 'The bridge', words: 'One long silver curve on thin piers. The city’s name rides along the top of it.' },
    { part: 'Snowflake', label: 'The snowflake', words: 'The arms on the right are complete, and on the left only their tips show past the lettering.' },
    { part: 'Team PEI', label: 'Team PEI', words: 'Green and silver letters lean forward, next to the oak trees of the Island’s flag.' }
  ],
  uses: ['public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'],
  links: [gamesLink],
  cut: 'M224.8 227.8C224.4 227.7 223.7 227.3 223.1 227.1C222.5 226.8 221.4 226.3 220.7 226.0C219.9 225.7 218.7 225.0 217.9 224.2C215.4 222.0 213.8 221.7 210.4 222.4C205.6 223.6 201.2 220.6 201.2 216.2C201.2 214.6 201.4 214.0 202.6 211.9C206.2 206.0 202.1 201.3 194.5 202.5C190.7 203.1 189.2 204.6 188.2 208.6C187.0 214.0 183.8 217.3 177.5 219.7C172.8 221.6 173.0 221.6 166.8 220.2C164.3 219.6 161.6 219.8 160.2 220.5C156.9 222.3 157.8 222.2 149.0 222.3C140.8 222.5 140.5 222.5 138.1 223.6C135.4 224.8 134.4 224.9 130.5 224.5C123.5 223.6 122.2 223.5 119.2 223.5C115.7 223.5 114.2 223.2 110.9 222.0C109.6 221.5 107.5 220.8 106.1 220.4C103.1 219.7 101.7 219.1 99.5 217.4C98.7 216.8 97.4 216.0 96.8 215.7C95.0 214.8 93.7 213.5 92.8 211.7C90.3 206.9 84.7 206.6 79.7 211.0C75.6 214.6 70.4 216.0 66.3 214.5C63.4 213.5 61.9 213.1 59.7 213.1C53.6 213.1 50.4 210.2 49.4 203.8C49.2 202.5 48.8 201.3 47.7 199.3C46.4 196.7 45.3 193.8 44.3 190.0C43.2 185.7 36.3 184.0 29.8 186.2C28.8 186.6 27.2 187.0 26.4 187.2C24.4 187.7 23.7 188.1 22.1 189.5C16.6 194.2 7.5 193.8 2.1 188.5C-0.1 186.4 0.0 187.0 0.0 172.3C0.0 158.3 0.1 156.7 1.9 151.7C2.2 150.6 2.7 148.5 2.9 146.7C3.3 142.9 3.9 139.3 4.4 136.9C4.6 136.0 4.8 133.7 5.0 131.8C5.3 126.2 6.9 122.2 10.2 119.0C11.3 117.8 12.4 116.5 12.9 115.5C13.3 114.6 14.3 112.9 15.0 111.7C15.8 110.3 16.4 108.7 16.8 107.2C18.0 102.8 19.0 101.3 22.3 98.8C26.5 95.6 26.6 95.0 24.3 87.0C20.2 73.0 19.2 58.8 21.5 45.4C22.5 39.3 21.6 39.9 36.8 35.8C52.7 31.5 52.1 31.5 53.5 36.2C54.6 40.2 57.9 40.8 63.5 38.2C71.8 34.3 70.7 34.1 82.6 41.6C91.7 47.3 92.5 48.0 92.8 49.5C93.6 54.4 95.7 55.5 102.1 54.7C104.3 54.4 104.7 54.5 106.5 55.0C109.6 55.8 110.1 55.7 113.0 54.0C114.4 53.2 115.1 53.0 117.2 52.6C119.9 52.2 119.6 52.2 123.8 53.1C125.5 53.5 126.5 53.2 128.5 52.0C129.7 51.3 131.0 50.8 132.2 50.5C135.5 49.7 136.6 48.9 137.7 46.2C140.1 40.2 142.6 37.6 146.5 36.8C148.9 36.3 150.0 35.7 151.1 34.1C155.3 28.5 160.4 28.5 161.3 34.0C162.0 38.1 164.0 39.9 167.2 39.6C169.8 39.3 171.2 38.2 173.6 35.0C174.8 33.4 175.6 32.9 178.0 32.4C185.0 31.0 186.2 25.3 180.4 21.4C175.9 18.5 177.2 12.9 182.5 12.0C185.9 11.4 187.1 10.7 188.7 8.0C189.8 6.1 190.5 5.6 192.7 4.7C194.1 4.2 194.9 3.5 196.7 1.5C198.7 -0.6 202.7 -0.6 205.0 1.5C206.4 2.7 207.2 3.1 209.3 3.6C212.3 4.3 213.0 4.8 215.7 7.9C217.0 9.3 217.8 9.7 220.2 9.9C226.4 10.6 228.8 15.2 225.0 19.0C222.2 21.7 221.9 24.6 224.3 26.7C225.2 27.5 225.7 27.7 228.7 28.4C231.4 29.0 232.9 29.9 234.4 31.9C238.5 37.3 244.0 35.4 244.5 28.3C244.7 24.2 246.2 22.9 249.8 23.5C252.2 23.9 253.7 24.7 254.7 26.1C256.2 28.0 257.4 28.5 260.4 28.8C263.4 29.0 264.4 29.3 266.5 30.8C267.6 31.5 268.7 32.0 269.8 32.3C273.2 33.1 274.3 34.8 274.3 39.4C274.4 41.6 274.5 42.6 274.9 43.7C275.8 46.2 275.8 47.4 275.1 49.6C274.2 52.2 274.2 53.5 275.3 55.9C278.1 62.0 275.6 65.8 269.7 64.3C263.1 62.7 259.6 66.2 262.3 71.4C263.1 73.0 263.1 73.0 263.1 77.1C263.2 84.2 265.3 86.4 270.5 84.8C275.5 83.2 278.3 87.2 276.3 92.9C275.5 95.1 275.7 96.8 276.7 98.7C277.2 99.6 277.8 101.1 278.0 102.0C279.2 107.3 282.5 108.6 288.1 106.0C300.3 100.2 304.2 109.8 294.6 122.1C291.1 126.5 289.5 129.1 285.1 136.8C283.5 139.8 281.2 141.2 276.7 142.0C271.0 143.1 270.4 143.9 270.3 151.3C270.2 156.8 270.0 158.0 268.7 160.7C267.9 162.1 267.9 162.4 267.8 165.2C267.8 167.9 267.7 168.3 267.0 170.0C265.3 174.3 266.0 176.3 270.0 178.6C273.4 180.6 277.0 189.5 276.5 194.9C276.1 199.1 276.2 200.1 277.4 203.0C279.9 208.9 278.8 212.2 273.4 215.7C270.0 218.0 269.0 218.4 265.2 219.3C260.5 220.4 255.8 222.7 253.0 225.1C249.8 228.0 250.8 227.9 237.2 227.9C230.7 228.0 225.1 227.9 224.8 227.8Z',
  draw(k) {
    const m = k.metal
    const island = k.traced(ID, 'island')
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('Snowflake', k.p(k.traced(ID, 'flake'), WHITE, WHITE, 1.5), k.repeat(4, (i) => k.l(`M${(180 - 9 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(112 - 9 * Math.sin(i * Math.PI / 4)).toFixed(1)}L${(180 + 9 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(112 + 9 * Math.sin(i * Math.PI / 4)).toFixed(1)}`, WHITE, 2.600)), k.repeat(8, (i) => k.c(180 + 10 * Math.cos(i * Math.PI / 4), 112 + 10 * Math.sin(i * Math.PI / 4), 2, WHITE)), k.c(180, 112, 4, WHITE)),
      k.layer('Leaf', gamesLeaf(k, { x: 191, y: 82, s: 0.258, red: RED })),
      k.layer('Sails', k.p('M24 41L50 34Q33 46 32 70L33 98H30Q18 68 24 41ZM40 86Q42 46 71 37L90 49Q66 42 52 57Q43 69 40 86Z', BLUE, m, 3)),
      k.layer('Team PEI',
        k.text('TEAM', { x: 109, y: 78, h: 22, w: 88, font: 'arimo-700i', slant: 9, turn: -8, fill: GREEN, stroke: m, strokeWidth: 3 }),
        k.text('PEI', { x: 106, y: 107, h: 24, w: 96, font: 'michroma-400', slant: 24, turn: -7, fill: DARK, stroke: m, strokeWidth: 5 }), k.l('M66 88L60 90L41 140', m, 3),
        k.p(k.traced(ID, 'oak'), GREEN, m, 2.500), k.p(k.traced(ID, 'oak'), GREEN), k.l('M151 106Q168 100 192 96', m, 2.500)),
      k.layer('Bridge', k.l('M58 144V168M72 140V170M86 137V172M103 133V166M120 131V166M136 132V166M152 134V166M168 138V166', m, 2.500), k.l('M34 145Q62 146 84 135Q120 122 156 134Q182 144 208 148', m, 3.500),
        k.pathText('PRINCE GEORGE', { along: 'M66 137Q122 110 166 131Q188 142 207 145', h: 12, w: 146, font: 'saira-500', fill: '#86a5e0', stroke: BLUE, strokeWidth: 2 })),
      k.layer('Island', k.p(island, GREEN, m, 7), k.p(island, GREEN), k.text('2015', { x: 218, y: 172, h: 17, w: 54, font: 'poppins-500', turn: -7, fill: m, stroke: m, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
