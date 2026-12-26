const ID = 'richmond-fantasy-gardens'
const SKY = '#12b2d6'
const WHITE = '#fbf3e6'
const BLACK = '#17130f'
const RED = '#dd4634'
const PURPLE = '#46187c'
const GREEN = '#1c9484'
const TAN = '#bf9238'
const YELLOW = '#eec326'

export default {
  id: ID,
  title: 'I visited Fantasy Gardens', place: 'Richmond', topic: 'towns',
  listings: ['307347067695'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: SKY,
  blurb: 'The bell tower, the little red train and a rose from a Richmond theme garden.',
  about: [
    'Fantasy Gardens was a flower garden and theme park in Richmond, and this button packs three of its pictures together: a white bell tower, a miniature steam train and a very large rose.',
    'The bottom line says Vancouver, the bigger city next door.'
  ],
  details: [
    { part: 'Tower', label: 'The tower', words: 'A green tiled roof tops a white tower with flower boxes, brick arches and a garden path running through.' },
    { part: 'Train', label: 'The train', words: 'The red engine has a wide smokestack, a yellow headlamp and passengers in the car behind.' },
    { part: 'Rose', label: 'The rose', words: 'One open red rose floats on the blue.' },
    { part: 'Name', label: 'Fantasy Gardens', words: 'Tall purple letters with a white edge run straight across the tower.' }
  ],
  links: [{ label: 'Richmond identity', to: { view: 'gallery', logos: 'collected-municipality-richmond' } }],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  draw(k) {
    const colours = { white: WHITE, green: GREEN, tan: TAN, red: RED, yellow: YELLOW, black: BLACK, fine: BLACK }
    const part = (name, ...list) => list.map((trace) => k.p(k.traced(ID, `${name}-${trace}`), colours[trace]))
    const tall = { h: 28.500, font: 'anton-400', fill: PURPLE }
    const edge = { ...tall, fill: WHITE, stroke: WHITE, strokeWidth: 4 }
    const name = (o) => k.text('FANTASY', { x: 111.500, y: 167, w: 102, ...o }) + k.text('GARDENS', { x: 229.500, y: 166, w: 113, ...o })
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), SKY)),
      k.layer('Tower', k.p('M45 130H110V172H46Z', WHITE), k.p('M44 125H52V175H46Z', BLACK), part('tower', 'white', 'green', 'tan', 'red', 'black', 'fine')),
      k.layer('Train', part('train', 'white', 'green', 'tan', 'red', 'yellow', 'black', 'fine')),
      k.layer('Rose', part('rose', 'white', 'green', 'red', 'black', 'fine')),
      k.layer('Name', name(edge), name(tall)),
      k.layer('Greeting', k.arcText('I VISITED', { cx: 150, cy: 150, r: 122, h: 19, at: 0.5, span: 47, font: 'arimo-700', fill: WHITE })),
      k.layer('Place', k.arcText('VANCOUVER, B.C., CANADA', { cx: 150, cy: 150, r: 143.500, h: 9.500, inside: true, at: 180, span: 75, font: 'arimo-700', fill: WHITE }))
    ]
  }
}
