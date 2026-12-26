const ID = 'fort-nelson-bicentennial-2005'
const [WHITE, BLUE, GREY, GREEN, BLACK] = ['#eef1f3', '#3173d0', '#8d9793', '#1f5b3a', '#16171a']

export default {
  id: ID,
  title: 'Fort Nelson Bicentennial, 1805 to 2005',
  place: 'Fort Nelson',
  topic: 'north',
  listings: ['177229097640'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 226], mm: 28, sizeFrom: 'usual', ground: WHITE, when: '2005',
  blurb: 'Two hundred years of Fort Nelson, seen through a gap in the clouds.',
  about: ['Fort Nelson counts its years from 1805, so in 2005 it struck a pin for its two hundredth birthday.', 'Clouds part around the whole picture. Inside are the snowy Rockies, a line of forest, the river on one side, the highway on the other and a gas derrick standing right in the middle.'],
  details: [
    { part: 'Scene', label: 'Mountains and forest', words: 'Grey peaks tipped with white stand over a ragged line of trees.' },
    { part: 'Road and derrick', label: 'Derrick and highway', words: 'The derrick stands in the middle, and the black road runs off to the right.' },
    { part: 'Clouds', label: 'The clouds', words: 'Scalloped white clouds make a frame all the way round.' },
    { part: 'Lettering', label: 'The two dates', words: 'Black letters edged in metal, with 1805 on the left and 2005 on the right.' }
  ],
  links: [
    { label: 'Northern Rockies identity', to: { view: 'gallery', logos: 'collected-municipality-northern-rockies' } },
    { label: 'Fort Nelson Heritage Museum identity', to: { view: 'gallery', logos: 'collected-fort-nelson-heritage-museum' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 113a150 113 0 1 0 300 0a150 113 0 1 0 -300 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const type = { cx: 150, cy: 111, font: 'archivo-black-400', fill: BLACK, stroke: k.metal, strokeWidth: 2.600 }
    const braces = k.repeat(8, (i) => { const [y, a] = [122 + i * 5, 4.500 + i * 0.55]; return k.l(`M${145 - a} ${y}L${145 + a} ${y + 5}M${145 + a} ${y}L${145 - a} ${y + 5}`, k.metal, 1.300) })
    return [
      k.layer('Ground', k.p(this.cut, WHITE), k.e(149, 110, 119, 88, k.metal, k.struck, 4)),
      k.layer('Clouds', t('cloud', WHITE)),
      k.layer('Scene', t('blue', BLUE), t('grey', GREY), t('snow', WHITE), t('green', GREEN)),
      k.layer('Road and derrick', t('black', BLACK), k.p('M140 119H151L156 163H134Z', GREEN), k.l('M142 113L141 121L134.500 163M150 113L150.500 121L156 163M133 163H157M141 113H151', k.metal, 2.600), braces),
      k.layer('Lettering', k.arcText('FORT NELSON B.C.', { ...type, r: 125, ry: 92, h: 15.500, at: 1, span: 107 }), k.arcText('1805 • BICENTENNIAL • 2005', { ...type, r: 143, ry: 107, h: 15.500, at: 180, inside: true, span: 178 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
