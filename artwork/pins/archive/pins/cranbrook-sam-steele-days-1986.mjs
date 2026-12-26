const GOLD = '#c79d3a'
const BROWN = '#4b2c12'
const RED = '#c5301a'
const GREEN = '#2f6d1b'

export default {
  id: 'cranbrook-sam-steele-days-1986',
  title: 'Sam Steele Days salutes the Summer Games',
  place: 'Cranbrook',
  topic: 'festivals',
  listings: ['330934443685'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: GOLD, when: '1986', maker: 'Claybar Inc., Edmonton',
  blurb: 'A Mountie and a laughing evergreen hold up one torch together.',
  about: ['In 1986 Cranbrook had two things to celebrate: Sam Steele Days, its own yearly festival, and the Summer Games. This button puts them side by side.', 'The festival’s Mounted Police officer, with a fine moustache, a white helmet and a sword, shares a torch with a grinning green tree. A red maple leaf stands open behind them.'],
  details: [
    { part: 'Officer and tree', label: 'The officer and the tree', words: 'Festival and Games grip the same torch, standing on a pair of wooden steps.' },
    { part: 'Maple leaf', label: 'Maple leaf', words: 'The leaf is only an outline, broken by the figures in front of it.' },
    { part: 'Name', label: 'Sam Steele Days salutes', words: 'The festival’s name breaks through a brown ring at the top.' },
    { part: 'Place', label: 'Cranbrook, B.C. Summer Games', words: 'The town and the Games close the circle underneath.' }
  ],
  links: [{ label: 'Cranbrook identity', to: { view: 'gallery', logos: 'collected-municipality-cranbrook' } }],
  backSeen: true,
  draw(k) {
    const t = (name) => k.traced(this.id, name)
    const at = (a, r) => `${(150 + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(150 - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`
    const arc = (a, b, r) => `M${at(a, r)}A${r} ${r} 0 0 1 ${at(b, r)}`
    const brown = { fill: BROWN, stroke: BROWN }
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), GOLD)),
      k.layer('Ring', k.c(150, 150, 136, 'none', BROWN, 2.2),
        `<g stroke-linecap="butt">${k.l([[-46, -80], [-98, -119], [47, 81], [97, 119]].map(([a, b]) => a < b ? arc(a, b, 120.5) : arc(b, a, 120.5)).join(''), BROWN, 10)}</g>`),
      k.layer('Maple leaf', k.p(t('red'), RED)),
      k.layer('Officer and tree', k.p(t('green'), GREEN), k.p('M102.5 134.5L112 131.5Q113 141 108 144Q103.5 143 102.5 134.5Z', RED), k.p('M102.5 134.5L112 131.5Q113 141 108 144Q103.5 143 102.5 134.5Z', RED), k.p(t('ink1') + t('ink2') + t('ink3') + t('ink4') + t('ink5'), BROWN)),
      k.layer('Name', k.arcText('SAM STEELE DAYS', { cx: 150, cy: 150, r: 113, h: 17, at: 0, span: 95, font: 'poppins-500', ...brown, strokeWidth: 0.5 }),
        k.text('SALUTES', { x: 144, y: 57, h: 11.5, w: 72, font: 'arimo-400', ...brown, strokeWidth: 0.8 }),
        k.text('19', { x: 42, y: 161, h: 27, w: 33, font: 'poppins-700', ...brown, strokeWidth: 1.4 }),
        k.text('86', { x: 254, y: 161, h: 27, w: 42, font: 'poppins-700', ...brown, strokeWidth: 1.4 })),
      k.layer('Place', k.text('CRANBROOK, B.C.', { x: 149, y: 243, h: 12.5, w: 121, font: 'arimo-400', ...brown, strokeWidth: 0.9 }),
        k.arcText('SUMMER', { cx: 150, cy: 150, r: 130, h: 17, at: 207, inside: true, span: 40, font: 'poppins-500', ...brown, strokeWidth: 0.5 }),
        k.arcText('GAMES', { cx: 150, cy: 150, r: 130, h: 17, at: 155, inside: true, span: 31, font: 'poppins-500', ...brown, strokeWidth: 0.5 }),
        k.text('MEGA ’85 TM', { x: 61, y: 218, h: 4.6, w: 34, font: 'patrick-hand-400', fill: RED }))
    ]
  }
}
