import { gamesCrest, CUT } from './world-police-fire-games-1989-decathlon.mjs'

export default {
  id: 'world-police-fire-games-1989-dogs',
  title: 'World Police and Fire Games, Police Service Dogs',
  place: 'Vancouver',
  topic: 'games',
  listings: ['287785560265'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [268, 300], mm: 28, sizeFrom: 'usual', ground: '#d6aa51', when: '1989', maker: 'Foggy Notions Inc.',
  blurb: 'A handler and an eager dog get their own shield.',
  about: [
    'The World Police and Fire Games in Vancouver had an event that few other games can offer. In this one the athlete with the most legs was a police service dog.',
    'The pin has the same globe, torch and laurel as the others in the 1989 series. Only the figures on the blue shield change.'
  ],
  details: [
    { part: 'Sport', label: 'Handler and dog', words: 'The dog pulls ahead on a tight leash, one stride in front of its partner.' },
    { part: 'Globe', label: 'The globe', words: 'White seas crossed by gold lines, stretched wide behind the badge.' },
    { part: 'Torch', label: 'Police and Fire', words: 'The two services share a blue oval, with a red flame between them.' },
    { part: 'Banners', label: 'World Games', words: 'Two red banners frame the oval, one arched and one hanging.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'waffle', text: [{ lines: ['© FOGGY', 'NOTIONS INC.', 'A. I. USA'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: CUT,
  draw(k) {
    const g = k.metal
    const word = { cx: 134, inside: true, at: 180, font: 'jost-500', fill: g, stroke: g, strokeWidth: 1.2 }
    return gamesCrest(k, { cut: this.cut, sport: [k.layer('Sport',
      k.move(0, -2.5, k.c(121, 191, 4.200, g) + k.p('M112 199Q121 195 129 200L127 217H114Z', g) + k.p('M113 219L120 220L108 253L101 250ZM121 220L127 219L133 250L127 252Z', g) + k.l('M128 201L139 215L160 232', g, 3) +
      k.p('M136 239Q146 236 156 236L160 230L163 232L172 234L170 238L164 239L162 246L166 255L162 256L156 246Q150 244 144 245L142 255H138L139 245L133 250L131 248Z', g)),
      k.arcText('POLICE SERVICE', { ...word, cy: 126, r: 141, h: 10.5, span: 52 }), k.arcText('DOGS', { ...word, cy: 126, r: 153, h: 9.5, span: 14 }))] })
  }
}
