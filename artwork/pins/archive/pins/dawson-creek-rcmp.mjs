const ID = 'dawson-creek-rcmp'
const [BLUE, BLACK, RED, WHITE, SKIN] = ['#1c2f9c', '#141416', '#c4161c', '#eef0f4', '#e3b09c']

export default {
  id: ID,
  title: 'RCMP Dawson Creek, mounted officer',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['820502848967'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [238, 300], mm: 25, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'An officer in red serge on a black horse, carrying the Canadian flag.',
  about: ['The Dawson Creek detachment of the RCMP put its rider on a pedestal, like a statue on a town square.', 'The horse is jet black, with every strap of the harness drawn in raised gold. The flag flies from a tall staff at the very top of the pin.'],
  details: [
    { part: 'Rider', label: 'The rider', words: 'Red serge, a broad brimmed hat and one hand on the staff.' },
    { part: 'Horse', label: 'The horse', words: 'Bridle, breast strap and saddle are all picked out in fine gold lines.' },
    { part: 'Flag', label: 'The flag', words: 'A tiny Canadian flag in red and white, with its leaf outlined in metal.' },
    { part: 'Name', label: 'RCMP Dawson Creek', words: 'Big gold letters on two blue steps.' }
  ],
  links: [
    { label: 'Royal Canadian Mounted Police, British Columbia identity', to: { view: 'gallery', logos: 'collected-bc-rcmp' } },
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M2.9 299.9C1.9 299.7 0.9 298.9 0.4 297.8L0.1 297.1L0.1 277.6L0.1 258.2L0.4 257.5C0.8 256.6 1.5 255.9 2.4 255.5L3.1 255.2L20.3 255.1C34.3 255.1 37.6 255.0 37.8 254.9C37.9 254.8 37.9 250.9 38.0 234.6C38.1 211.8 38.0 213.9 39.1 213.0C40.0 212.3 40.1 212.3 47.9 212.2C55.9 212.2 55.4 212.3 55.1 211.2C54.9 210.0 56.7 203.2 60.6 190.6C64.1 179.0 64.9 174.9 65.6 165.2C65.8 163.3 65.9 161.6 65.9 161.2C66.0 160.9 65.8 159.3 65.6 157.6C64.4 147.3 63.9 140.9 63.6 133.2C63.2 121.6 63.1 119.9 62.8 117.1C62.5 114.2 61.8 110.3 61.5 109.7C61.3 109.4 60.9 109.3 56.4 108.6C51.6 107.9 52.3 107.7 49.6 110.3C47.2 112.7 48.0 112.4 41.8 113.1C34.4 114.0 35.1 114.5 32.1 105.6C29.6 98.1 29.7 98.8 30.7 96.2C32.4 91.6 34.2 88.8 38.0 85.3C44.1 79.8 44.3 79.5 46.7 75.4C48.2 73.0 49.9 68.5 51.1 64.3C52.8 58.3 53.9 57.7 57.7 59.9C59.7 61.0 59.4 61.1 61.6 59.0C63.9 56.7 64.5 56.5 65.9 56.9C67.5 57.5 67.6 57.8 69.2 64.1C70.7 70.4 70.4 69.7 72.8 71.2C73.9 71.9 75.4 72.9 76.2 73.5C77.0 74.1 78.0 74.8 78.4 75.1C80.7 76.7 85.0 81.5 88.8 86.7C91.2 90.1 91.0 90.2 91.6 84.9L92.0 80.9L91.0 73.9C89.7 65.3 89.7 65.9 92.1 64.2C94.0 63.0 93.7 64.7 95.1 50.3C95.8 43.5 97.2 30.0 98.2 20.3C100.3 -0.2 100.0 1.4 101.4 0.4C103.4 -1.0 105.9 0.6 105.9 3.3C105.9 5.0 106.0 5.0 107.6 5.0C113.7 5.0 171.8 5.9 172.2 6.0C173.1 6.3 173.1 4.4 172.0 27.9C170.9 50.6 171.0 49.5 170.3 49.8C170.0 49.9 165.9 49.7 155.6 49.1C137.5 48.0 139.4 48.0 140.0 49.4C140.5 50.4 142.4 57.0 142.4 57.8C142.4 59.0 142.0 59.2 138.4 59.9C134.8 60.7 135.0 60.6 135.0 61.7C135.0 62.4 134.7 62.9 134.3 62.9C133.5 62.9 133.6 63.3 135.0 65.0C142.0 74.3 142.1 81.8 135.3 91.0C134.2 92.6 134.2 92.4 134.6 95.1C135.1 97.7 135.1 98.3 134.6 99.2C134.2 100.0 134.2 100.0 136.5 102.3C139.0 104.8 138.7 104.6 141.7 104.6C149.4 104.6 154.1 105.2 160.9 106.9C172.7 109.8 180.0 116.0 184.1 126.3C188.3 137.2 188.8 161.0 185.0 178.5C182.5 189.9 182.6 189.8 176.7 188.9C172.4 188.2 172.0 188.0 171.3 186.7C170.5 185.2 169.7 186.2 169.0 189.2C168.1 193.6 168.1 193.8 168.1 198.6C168.1 203.2 168.1 204.3 168.8 209.1C168.9 210.1 169.0 211.1 169.0 211.4C169.0 212.3 167.9 212.2 182.8 212.2C197.5 212.2 197.0 212.2 197.9 213.0C199.0 213.9 198.9 211.8 199.0 234.6C199.1 250.9 199.1 254.8 199.2 254.9C199.4 255.0 202.8 255.1 217.2 255.1L234.9 255.2L235.6 255.5C236.5 255.9 237.2 256.6 237.6 257.5L237.9 258.2L237.9 277.6L237.9 297.1L237.6 297.8C237.2 298.6 236.6 299.3 235.8 299.7C235.3 299.9 4.6 300.2 2.9 299.9Z',
  // Daylight between the staff and the rider, between the forelegs, and under the belly.
  openings: (k) => ['polehole', 'foreleghole', 'bellyhole'].map((name) => k.traced(ID, name)),
  draw(k) {
    const part = (name, colour, width = 0) => k.p(k.traced(ID, name), colour, width ? k.metal : undefined, width)
    const lines = (name, width = 2.200) => k.l(k.traced(ID, name), k.metal, width)
    const name = (words, y, h, w, x) => k.text(words, { x, y, h, w, font: 'arimo-700', fill: k.metal })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Horse', part('horse', BLACK, 5), part('horse', BLACK), part('hind', k.metal), lines('bridle', 2.600), k.l('M58 205L72 206M92 206H105M134 206H147M154 206H166', k.metal, 3)),
      k.layer('Rider', part('trousers', BLACK, 3), part('roll', BLACK, 3), lines('saddle', 2.600), part('sleeve', k.metal), k.l('M100 85L111 82M101 91L112 89', k.struck, 1.800), part('tunic', RED, 3.500), lines('tuniclines', 3), part('face', SKIN, 2), part('hat', k.metal), k.l('M112 53L137 52', k.struck, 1.800)),
      k.layer('Flag', part('flag', k.metal), part('hoist', RED), part('field', WHITE), part('fly', RED), k.move(122.500, 13.500, k.p(k.leaf, RED, k.metal, 22) + k.p(k.leaf, RED), 0.240), k.l('M103 2.500L93.500 99', k.metal, 5.500), part('hand', k.metal), k.l('M99 67L101 76', k.struck, 1.800)),
      k.layer('Name', k.p('M44 215H195Q196 215 196 216V258H233Q235 258 235 260V295Q235 297 233 297H5Q3 297 3 295V260Q3 258 5 258H41V218Q41 215 44 215Z', BLUE), name('RCMP', 254, 32, 134, 119), name('DAWSON CREEK', 288, 25, 218, 119)),
      k.layer('Rim', this.openings(k).map((d) => k.p(d, 'none', k.metal, 5)), k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
