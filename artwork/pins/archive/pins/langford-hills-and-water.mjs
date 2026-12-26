const BLACK = '#151518'
const BLUE = '#1f6fc0'
const DEEP = '#1c4a9c'
const GREEN = '#17603a'

export default {
  id: 'langford-hills-and-water',
  title: 'Langford, hills and water', place: 'Langford', topic: 'towns',
  listings: ['296872248320'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 113], mm: 18, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A long name bar that ends in a round window on the hills.',
  about: [
    'Langford’s pin is built like a door plate. The name runs along a black bar and the city’s older emblem fills a circle at the end of it.',
    'Inside the circle are a cloud, green hills and a blue sweep that widens as it comes toward you.'
  ],
  details: [
    { part: 'Emblem', label: 'The round emblem', words: 'Raised lines divide sky, hills and water into five simple shapes.' },
    { part: 'Name', label: 'Langford', words: 'Wide spaced capitals with small feet, over British Columbia in plain rounded ones.' }
  ],
  links: [
    { label: 'Langford identity', to: { view: 'gallery', logos: 'collected-municipality-langford' } },
    { label: 'Flag of the City of Langford', to: { view: 'flags', flag: 'cha-474-flag-2' } }
  ],
  backing: { pattern: 'smooth', text: [{ lines: ['seiu'], x: -0.3, y: -0.12, style: 'raised' }] }, backSeen: true,
  cut: 'M46 11H209.500A56.500 56.500 0 1 1 209.500 102H46A45.500 45.500 0 0 1 46 11Z',
  draw(k) {
    const x = 243, y = 56.500
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Name',
        k.text('LANGFORD', { x: 97, y: 57.500, h: 17, w: 160, track: 0.2, font: 'rokkitt-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.5 }),
        k.text('BRITISH COLUMBIA', { x: 98, y: 80, h: 14.500, w: 169, font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })),
      k.layer('Emblem', k.c(x, y, 56, k.metal), k.c(x, y, 49, GREEN),
        k.p('M194.600 64C212 48 226 50 242 57C258 45 278 50 291 60A49 49 0 1 0 194.600 64Z', BLUE),
        k.p('M218 98.500C222 82 250 70 291.500 68L291 72C262 78 244 88 242 105.500Q229 104 218 98.500Z', DEEP),
        k.l('M194 63C212 48 226 50 242 57C258 45 278 50 292 60M242 57C232 68 220 74 209 73.500M217 98C221 82 250 70 291.500 67.500M291 72C262 78 244 88 242 106', k.metal, 3.400),
        k.l('M212 46C214 39 219 41 223 36C228 37 231 28 240 28.500C246 29 248 33 253 36M247 33C252 26 264 26 271 38M245 42H265', k.metal, 3.400)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
