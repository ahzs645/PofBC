const NAVY = '#101079'
const LIME = '#76b12b'
const PALE = '#cfe0c4'
const SPRUCE = '#1b6e41'
const SKY = '#5c96d2'
const GREY = '#d3d8e2'
const ID = 'fort-nelson-forest-capital-2006'

export default {
  id: ID,
  title: 'Fort Nelson, BC Forest Capital 2006', place: 'Fort Nelson',
  topic: 'north',
  listings: ['296872250891'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 153], mm: 32, sizeFrom: 'ruler', ground: NAVY, when: '2006',
  blurb: 'Fort Nelson’s year as forest capital, with blue peaks breaking out of the top of the oval.',
  about: ['A different community wears the title of Forest Capital each year, and in 2006 it was Fort Nelson’s turn.', 'The oval would be plain but for the mountains. They push up through the edge, and the steel is cut to follow them.'],
  details: [
    { part: 'Trees', label: 'Two kinds of tree', words: 'A dark spruce and a pale leafy tree share the green end of the pin.' },
    { part: 'Mountains', label: 'The mountains', words: 'Light blue faces and dark blue shadows run down the right shoulder.' },
    { part: 'Lettering', label: 'Forest Capital 2006', words: 'Silver, then green, on a deep blue oval.' }
  ],
  links: [
    { label: 'Tourism Northern Rockies identity', to: { view: 'gallery', logos: 'collected-tourism-northern-rockies' } }
  ],
  backing: { pattern: 'brushed' }, backSeen: true,
  cut: 'M0 84C0 50 40 28 82 22Q106 19 122 19C129 15 134 6 143 6Q148 6 151 10L163 2Q170 -1 178 2L197 12Q206 6 213 9L234 22Q243 20 248 26L262 37C286 51 300 68 300 86C297 126 238 153 180 153C108 152 0 134 0 84Z',
  draw(k) {
    const letters = { font: 'jost-500', fill: LIME, stroke: LIME, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Field', k.p('M-2 84C0 50 42 28 90 24Q180 20 236 42L290 100Q270 160 150 156Q0 146 -2 84Z', LIME)),
      k.layer('Trees', k.p(k.traced(ID, 'spruce'), SPRUCE), k.p(k.traced(ID, 'birch'), PALE)),
      k.layer('Mountains', k.p('M122 27L143 10L170 3L236 24L262 53L235 42Q180 24 122 27Z', NAVY),
        k.p('M136.4 19.4L141.7 13L151 20L157 26.600L141.700 25.800ZM151.800 19L168 7.400L171 11.600L178 19.400L188 21L184 29.500L166 27.400ZM184 30L206.700 15.800L209.600 26.400H215.500L230 34.800L235 41.600L200.800 32.700L198 25.500L191 31.600ZM232 32L236.700 29.600L243 34.800L262 52.400L247 44.300L240 38Z', SKY)),
      k.layer('Oval', k.p(k.ellipse(184, 89, 110.500, 50.500), NAVY)),
      k.layer('Lettering',
        k.text('Fort Nelson', { x: 181.500, y: 70, h: 17, w: 124, font: 'arimo-700i', fill: GREY, stroke: GREY, strokeWidth: 0.7 }),
        ...[['BC', 82, 26.500, 14.500], ['F', 118.500, 9, 14.500], ['OREST', 130, 58, 13], ['C', 198.500, 13, 14.500], ['APITAL', 213, 66, 13]].map(([words, x, w, h]) => k.text(words, { x, y: 97, h, w, align: 'left', ...letters })),
        k.text('2006', { x: 182, y: 123, h: 15.500, w: 58, font: 'nunito-900', fill: LIME, stroke: LIME, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 12))
    ]
  }
}
