const [WHITE, GREEN, RED] = ['#f3f1ea', '#2b6a43', '#9c2030']

export default {
  id: 'prince-george-winter-games-1981',
  title: 'B.C. Winter Games, Prince George 1981',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['296872238998'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 24, sizeFrom: 'ruler', ground: WHITE, when: '1981',
  blurb: 'A torch burns in front of a green dogwood flag for the 1981 Winter Games.',
  about: ['Prince George hosted the B.C. Winter Games in 1981, and this round white pin carries the badge of the Games: a torch and British Columbia’s dogwood on a green flag.', 'Other host cities got the same badge with their own name and year, so a set of these pins maps the Games around the province.'],
  details: [
    { part: 'Torch', label: 'The torch', words: 'The torch stands inside the flag, with only its deep red flame above the edge.' },
    { part: 'Flag', label: 'The dogwood flag', words: 'A white flower with five pointed petals sits a little right of centre to balance the torch.' },
    { part: 'Lettering', label: 'Games, year and city', words: 'Tall, plain capitals follow the edge all the way round.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }
  ],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const turn = (d, i) => k.shift(d, { x: 167, y: 162, turn: 72 * i })
    const petals = k.repeat(5, (i) => turn('M0 0L-8 -11Q-14 -20 -11 -27Q-5 -31 0 -40Q5 -31 11 -27Q14 -20 8 -11Z', i))
    const word = { font: 'archivo-narrow-400', fill: g, stroke: g, strokeWidth: 1.200 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Flag', k.p(k.rect(172, 111, 0, 61, 109), GREEN, g, 4), k.p(petals, WHITE, g, 5), k.p(petals, WHITE), k.l(k.repeat(5, (i) => turn('M-3.500 -14V-23M3.500 -14V-23', i)), g, 2.600), k.p(k.repeat(6, (i) => k.ellipse(167 + 6 * Math.sin(i * 1.0472), 162 - 6 * Math.cos(i * 1.0472), 1.800)) + k.ellipse(167, 162, 1.800), g)),
      k.layer('Torch', k.p('M78 111H114L112 122H109V130L102 137V219H90V137L82 130V122H80Z', g), k.p('M84 109Q72 88 78 75L83 70L87 78Q88 64 97 55Q104 64 105 76L109 73Q119 90 109 109Z', RED, g, 3.200), k.l('M88 78Q85 92 90 100M105 76Q107 88 100 98V106', g, 2.600), k.l('M82 124H110', k.struck, 1.800)),
      k.layer('Lettering', k.arcText('B.C. WINTER GAMES', { cx: 150, cy: 150, r: 114, h: 25, span: 167, at: 1, ...word }), k.text('1981', { x: 168, y: 102, h: 33, w: 74, ...word }), k.arcText('PRINCE GEORGE', { cx: 150, cy: 150, r: 138, h: 25, span: 138, at: 184, inside: true, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
