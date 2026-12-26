const TEAL = '#0f5a75'
const SKY = '#c2c451'
const YELLOW = '#f3cf45'
const SUN = '#f3ac1c'
const LIGHT = '#3f9f2c'
const DARK = '#2c5a14'
const WOOD = '#80400f'
const BLACK = '#17130f'

export default {
  id: 'alberni-clayoquot-whale-tail',
  title: 'Alberni-Clayoquot Regional District',
  place: 'Port Alberni',
  topic: 'towns',
  listings: ['257582940018'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: TEAL,
  blurb: 'A black whale’s tail breaks out of a golden sunset in the regional district’s emblem.',
  about: ['The regional district’s emblem fits the whole country between Port Alberni and the open Pacific into one circle: mountains, inlet, forest, a wharf on its pilings, and a whale’s tail lifting out over the edge.', 'The district still uses the same arrangement. Here it glows in sunset yellow inside a teal ring.'],
  details: [
    { part: 'Whale', label: 'The whale’s tail', words: 'The flukes cross the ring at the left, and the whale’s back becomes the shore along the bottom.' },
    { part: 'Trees', label: 'Two trees', words: 'A pale tree stands behind a dark one, both cut in the same angular steps.' },
    { part: 'Sun', label: 'Low sun', words: 'The sun sits in the notch of the mountains, with its lower edge cut to a point by the slopes.' },
    { part: 'Name', label: 'The name', words: 'Alberni and Clayoquot share the top of the ring with a dot between them, and Regional District runs below.' }
  ],
  links: [{ label: 'Regional District of Alberni-Clayoquot identity', to: { view: 'gallery', logos: 'collected-regional-district-alberni-clayoquot' } }],
  backing: { pattern: 'waffle' }, backSeen: true,
  draw(k) {
    const M = k.metal
    const inner = k.ellipse(149, 155, 96, 96)
    const name = { cx: 150, cy: 150, font: 'jost-500', fill: M, stroke: M, strokeWidth: 0.7 }
    return [
      k.layer('Ground', k.c(150, 150, 150, TEAL)),
      k.layer('Sky', k.p(inner, SKY)),
      k.layer('Mountains', k.p('M54.6 167.4L137.3 106.5L147.3 97.1L163.1 112.2L198.2 76.3L221 95.4L237.7 123.9L243.7 154L241.1 187.5L53.6 187.5Z', YELLOW), k.l('M54.6 167.4L111.2 132.9L137.9 105.8L147.3 97.1L163.1 112.2L198.2 76.3', M, 3)),
      k.layer('Sun', k.p('M111.200 132.900L99.500 118.500A20 20 0 1 1 138 105.800Z', SUN, M, 3)),
      k.layer('Water', k.p('M100.4 167.4L154 167.4L154 197.5L100.4 197.5Z', '#eec23c'), k.l('M102.1 167.4L154 167.4', M, 3), k.l('M104.5 181.1L152.3 181.1', M, 3)),
      k.layer('Land', k.p('M97.1 194.9L241.7 193.2L242.7 204.2L214.3 234.4L187.5 234.4L97.1 221Z', DARK), k.p('M97.1 210.9L180.8 210.9L180.8 234.4L97.1 227.7Z', LIGHT), k.p('M207.6 193.2L241.7 193.2L234.4 209.3L209.3 209.3Z', LIGHT), k.p('M207.6 209.3L234.4 209.3L214.3 232.7L207.6 231Z', DARK),
        k.l('M100.4 210.9L180.8 210.9', M, 3), k.l('M209.3 209.6L233.4 209.6', M, 3), k.l('M100.4 194.9L167.4 194.9', M, 3)),
      k.layer('Pilings', k.p('M179.1 193.2L209.9 193.2L209.9 228.3L195.9 237.1L179.1 221.7Z', WOOD, M, 3), k.l('M193.5 193.2L193.5 235', M, 3)),
      k.layer('Trees', k.p('M177.5 121.2L189.2 127.2L185.2 147.3L174.1 174.1L166.4 194.9L149 182.5L156.4 170.8L151.7 166.4L169.8 145.3L164.1 142L172.8 131.2L170.1 126.6Z', LIGHT, M, 3),
        k.p('M192.2 121.9L205.6 124.6L212.3 138.3L206.6 139.6L223.7 162.4L220 164.4L242.1 192.9L166.4 192.9L160.7 182.5L171.8 164.4L167.4 160.7L185.8 135.6L181.8 133.6Z', DARK, M, 3)),
      k.layer('Inner ring', k.p(inner, 'none', M, 3.4)),
      k.layer('Whale', k.p('M14.4 208.9C18 205.4 25.3 198.4 30.1 194.2C35 190 38.4 185.4 43.5 183.5C48.7 181.5 56.8 182.2 60.9 182.5C65.4 180 74.2 175 78.7 171.4C83 168 86.9 162.3 87.7 161C88.6 159.8 85.3 162.4 83.7 163.7C84.4 161.6 85.7 157.4 87.7 155.4C89.7 153.3 93.5 152.6 95.8 151.3C98 150.1 100.3 148.5 101.5 147.7C102.5 148.7 104.5 150.7 104.8 153.3C105.1 156.6 104.2 161.8 103.5 167.4C102.7 173.1 101 181.4 100.4 187.5C99.9 193.6 99.1 199.5 100.1 204.2C101.1 209 103.2 213.4 106.5 216C109.8 218.5 114.3 219.4 119.9 219.6C126.1 219.9 134.4 216.6 144 217.3C153.6 218 168.3 220.3 177.5 223.7C186.6 227 194.8 233.9 198.9 237.4C193.5 240 182.7 245.1 174.1 247.4C165.5 249.7 155.1 251.2 147.3 251.1C139.5 251.1 133.4 249.1 127.2 247.1C121.1 245.1 116.7 242.5 110.5 239.1C104.2 235.6 96.4 229.8 89.7 226.3C83 222.9 76.9 220 70.3 218.3C63.7 216.6 56.5 216.1 50.2 216.3C44 216.5 37.8 219.3 32.8 219.6C27.8 220 22.7 218.9 20.1 218.3L14.4 208.9Z', BLACK, M, 3.4)),
      k.layer('Name', k.arcText('ALBERNI', { ...name, r: 106, h: 24, at: -60, span: 66 }), k.c(119.5, 37, 3.6, M), k.arcText('CLAYOQUOT', { ...name, r: 106, h: 24, at: 46, span: 95 }),
        k.arcText('REGIONAL', { ...name, r: 133, h: 21, inside: true, at: 204, span: 52 }), k.arcText('DISTRICT', { ...name, r: 133, h: 21, inside: true, at: 142, span: 47 })),
      k.layer('Rim', k.c(150, 150, 148.5, 'none', M, 7))
    ]
  }
}
