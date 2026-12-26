import { BADGE, badge } from './bc-parks-flag.mjs'
const BLUE = '#1230d2'
const TEAL = '#109fbc'
const WHITE = '#f4f6fb'
const PIN = 'bc-parks-trails-day'

export default {
  id: PIN,
  title: 'BC Parks Trails Day',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['336916439946'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A hiker with a long staff looks out from the hill, and the S of “Trails” turns into the trail.',
  about: ['BC Parks marked Trails Day with a button in two colours, teal and bright blue. A hiker stands on the brow of a hill, staff in hand, with a snowy range behind.', 'The best idea is in the lettering. The last letter of “Trails” is a switchback: it runs down to the edge of the button and up over the hill to the hiker’s feet.'],
  details: [
    { part: 'Trails', label: 'The trail in the S', words: 'The S zigzags like a mountain path, wide at the bottom and thin as a thread where it goes over the hill.' },
    { part: 'Hiker', label: 'The hiker', words: 'One blue figure with a staff taller than its head, standing where the trail reaches the top.' },
    { part: 'Mountains', label: 'The mountains', words: 'White snow and teal shadow, with no outline at all.' },
    { part: 'Badge', label: 'BC Parks', words: 'The parks’ flag badge is reversed out in white on the slope.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: {}, backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Slope', k.p('M22 124L70 118L105 122V198L160 188V170L240 165V190L36 222A132 132 0 0 1 22 124Z', TEAL), k.p(k.traced(PIN, 'teal'), TEAL)),
      k.layer('Mountains', k.p(k.traced(PIN, 'snow'), WHITE)),
      k.layer('Hill', k.p('M30 212Q118 181 190 171Q235 163 286 161L278 200A136.5 136.5 0 0 1 32 219Z', BLUE), k.c(150, 150, 132.5, 'none', BLUE, 8)),
      k.layer('Hiker', k.p(k.traced(PIN, 'hiker'), BLUE)),
      k.layer('Trails', k.p('M6 206L37 219L75 203Q103 190 119 192Q120 199 113 201L93 204Q87 207 86 214L82 246L72 251L78 213L45 230L16 246Z', WHITE),
        k.p('M88 219L97 206Q108 203 122 200Q126 203 122 208Q118 215 106 224L131 236L127 240L117 238L113 244L107 243L111 233L101 226L98 242L90 246L93 219Z M102 210L99 222Q110 216 113 208Z', WHITE),
        k.p('M112 216L121 215L133 191L144 188L142 215L142 233L135 236L134 221L123 221L117 236L112 230L117 221Z M127 214L134 214L135 201Z', WHITE),
        k.p('M147 194L156 190L152 222L146 225Z M160 188L170 185L164 216L180 211L180 218L160 226L155 223Z', WHITE),
        k.p('M170 208Q168 205 172 200L227 166.5L229 167L183 199.5L212 197Q216 198 213 205L165 243L124 283L112 296L84 288L100 274L188 216L200 206Z', WHITE)),
      k.layer('Day', k.rot(-5, 212, 256, k.text('DAY', { x: 212.5, y: 257, h: 27.5, w: 59, font: 'eb-garamond-700', fill: WHITE, stroke: WHITE, strokeWidth: 1.2 }))),
      k.layer('Badge', ...badge(k, { x: 41, y: 128, w: 58.5, ink: WHITE }))
    ]
  }
}
