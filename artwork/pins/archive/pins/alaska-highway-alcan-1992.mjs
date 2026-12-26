const PAPER = '#e3e2ec'
const GREY = '#a9a8bd'
const DARK = '#3a3850'
const BLUE = '#2a2aa8'
const YELLOW = '#efe01c'
const ID = 'alaska-highway-alcan-1992'

export default {
  id: ID,
  title: 'The Alcan, We Made It!', place: 'Alaska Highway',
  topic: 'transit', when: '1992',
  listings: ['336898325528'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: PAPER,
  blurb: 'A badge of honour for driving the Alaska Highway in its fiftieth year.',
  about: [
    'The Alcan is the old nickname of the Alaska Highway, built in 1942. For the fiftieth anniversary in 1992, travellers who had driven it could say so on their coats: “We Made It!”',
    'The picture goes back to the beginning, with a lone truck on a rough track between black spruce and a bare mountain. The button carries its own number, 584.'
  ],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'A bare, streaked slope fills the sky behind the trees.' },
    { part: 'Forest', label: 'Spruce and road', words: 'Thin northern spruce stand over the track, where a small truck climbs through the brush.' },
    { part: 'Slogan', label: '“We Made It!”', words: 'The traveller’s boast in bright yellow, curved along the bottom.' },
    { part: 'Number', label: 'Number 584', words: 'A small white panel gives this button a number of its own.' }
  ],
  links: [{ label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } }, { label: 'Alaska Highway House identity', to: { view: 'gallery', logos: 'collected-alaska-highway-house' } }],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  draw(k) {
    // The picture runs off the edge all round.
    const bleed = (name) => k.shift(k.traced(ID, name), { scale: 1.045, about: [150, 150] })
    const font = 'arimo-700'
    return [
      k.layer('Ground', k.p('M-10 -10H310V310H-10Z', PAPER)),
      k.layer('Mountain', k.p(bleed('mid'), GREY)),
      k.layer('Forest', k.p(bleed('dark'), DARK),
        // The truck: a boxy cab and canvas back on the road.
        k.p('M157 203L160 199L171 197L184 194L186 212L180 216L160 221L156 216Z', DARK), k.p('M161 204L168 202.500V208L161 210ZM172 201L181 198.500L182 205L173 207Z', PAPER), k.c(163, 220, 3.4, DARK), k.c(180, 216, 3.4, DARK)),
      k.layer('Years', k.arcText('1942-The Alcan-1992', { cx: 150, cy: 150, r: 119, h: 20, at: 0, span: 144, font, fill: BLUE, stroke: BLUE, strokeWidth: 1 })),
      k.layer('Slogan', k.arcText('“We Made It!”', { cx: 150, cy: 150, r: 137, h: 20, inside: true, at: 174, span: 100, font, fill: YELLOW, stroke: YELLOW, strokeWidth: 1 })),
      k.layer('Number', k.p('M142 240L187 235L189 253L144 258Z', '#f7f7fa'), k.text('584', { x: 166, y: 252, h: 11, w: 25, font: 'arimo-400', track: 0.2, turn: -5, fill: BLUE }))
    ]
  }
}
