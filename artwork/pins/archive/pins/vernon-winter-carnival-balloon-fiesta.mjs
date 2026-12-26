const GREEN = '#97c871'
const NAVY = '#0c2145'
const YELLOW = '#fbbd12'
const RED = '#d8151a'
const ID = 'vernon-winter-carnival-balloon-fiesta'

export default {
  id: ID,
  title: 'Vernon Winter Carnival Balloon Fiesta',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['236759018667'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [264, 300], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'A hot air balloon in navy, yellow and red, drawn panel by panel.',
  about: [
    'Hot air balloons over a February valley are one of the sights of the Vernon Winter Carnival. The Balloon Fiesta has a pin of its own, with a single balloon filling the frame.',
    'Every panel of the balloon is its own little pool of enamel between gold lines, and there are people in the basket if you look closely.'
  ],
  details: [
    { part: 'Balloon', label: 'The balloon', words: 'A navy crown, two rows of yellow and three rows of red, narrowing to the burner.' },
    { part: 'Basket', label: 'The basket', words: 'The passengers stand among the ropes with their heads together.' },
    { part: 'Lettering', label: 'Winter Carnival, Balloon Fiesta', words: 'The carnival curves over the top and the fiesta splits around the basket below.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M132 0C212 0 264 62 264 148C264 238 206 300 132 300C58 300 0 238 0 148C0 62 52 0 132 0Z',
  draw(k) {
    const m = k.metal
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const word = { font: 'jost-500', fill: m, stroke: m, strokeWidth: 1.500, h: 16 }
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Balloon',
        k.p('M137 41C186 41 230 76 230 120C230 158 178 196 153 226H118C100 196 51 158 51 118C51 76 90 41 137 41Z', m),
        t('navy', NAVY), t('yellow', YELLOW), t('red', RED), k.p('M151 198L170 201L149 223H140Z', RED)),
      k.layer('Basket',
        k.l('M119 224V262M151 224V262', m, 3), k.p('M118 258H152L149.500 279H120.500Z', m),
        k.p('M121 262V252Q121 240 127 236Q132 240 131 248Q134 238 139 240Q142 244 141 250Q144 240 148 246Q150 252 149 262Z', m),
        k.p(k.ellipse(127, 243, 2.600) + k.ellipse(135.500, 246, 2.600) + k.ellipse(144, 250, 2.600), GREEN), k.p(Array.from({ length: 5 }, (_, i) => k.ellipse(123.500 + i * 5.800, 264, 1.700, 2.600)).join(''), GREEN)),
      k.layer('Lettering',
        k.pathText('VERNON WINTER CARNIVAL', { along: 'M36 160C34 88 74 35 133 35C192 35 232 88 230 164', fit: true, ...word }),
        k.pathText('BALLOON', { along: 'M26 187C31 232 62 274 112 280', fit: true, ...word }), k.pathText('FIESTA', { along: 'M168 278C204 268 232 238 240 199', fit: true, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', m, 23))
    ]
  }
}
