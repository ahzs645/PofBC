const WHITE = '#eceeec'
const INK = '#1c1b18'
const GREEN = '#2b8238'
const BROWN = '#4a3022'
const RED = '#8c1f38'
const ID = 'merritt-nic-cowboy-fish'

export default {
  id: ID,
  title: 'Nic, the cowboy fish of Merritt', place: 'Merritt', topic: 'towns',
  listings: ['296872249425'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'ruler', ground: WHITE, maker: 'Gold Leaf Imprinters, Vernon',
  blurb: 'A toothy green fish in a cowboy hat leans on the rail and makes himself at home.',
  about: ['Meet Nic, a very green fish with a brown hat, a red neckerchief and a grin with a few gaps in it. Merritt sits in the Nicola Valley, which is ranching country with good fishing, so he fits both sides of town.', 'He props an elbow over his hitching rail with two tufts of grass at its feet.'],
  details: [
    { part: 'Nic', label: 'Nic', words: 'His scales are scribbled in black down one side, from under the hat to the tip of the tail.' },
    { part: 'Name', label: '“Nic”', words: 'His name tilts upwards in quotation marks, as a nickname should.' },
    { part: 'Words', label: 'City of Merritt, B.C.', words: 'The town’s name is stacked in dark red letters on the right.' }
  ],
  links: [
    { label: 'Merritt identity', to: { view: 'gallery', logos: 'collected-municipality-merritt' } }
  ],
  draw(k) {
    const letters = { font: 'arimo-700', fill: RED, stroke: RED, strokeWidth: 0.600 }
    const trace = (name) => k.traced(ID, name)
    return [
      k.layer('Ground', k.p(k.rect(340, 340, 0, -20, -20), WHITE)),
      k.layer('Nic', k.p(trace('ink'), INK), k.p(trace('green'), GREEN), k.p(trace('brown'), BROWN), k.p(trace('red'), RED)),
      k.layer('Name', k.text('“NIC”', { x: 42, y: 158, h: 19, w: 66, turn: -7, slant: 6, ...letters })),
      k.layer('Words', k.text('CITY', { x: 230, y: 83, h: 20, w: 64, turn: 1.500, ...letters }), k.text('OF', { x: 229, y: 111, h: 19, w: 36, turn: 1.500, ...letters }), k.text('MERRITT', { x: 232, y: 139, h: 19, w: 121, turn: 1.500, ...letters }), k.text('B.C.', { x: 236, y: 168, h: 19, w: 52, turn: 1.500, ...letters }))
    ]
  }
}
