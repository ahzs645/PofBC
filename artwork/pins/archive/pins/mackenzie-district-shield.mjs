const [SKY, NAVY, CREAM, GREEN] = ['#3f8fb5', '#1c2650', '#efe9b0', '#2f9a35']

export default {
  id: 'mackenzie-district-shield',
  title: 'District of Mackenzie shield', place: 'Mackenzie', topic: 'north',
  listings: ['384952311177'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [254, 300], mm: 20, sizeFrom: 'ruler', ground: SKY,
  blurb: 'The whole district on one small shield: sun, sawlogs, houses and a moose.',
  about: ['This shield packs in a whole landscape. A sun rises behind the town’s letter m, over waves of navy and cream.', 'Below the sun, four little pictures show hills and a lake full of logs, the mill, the town and a moose at the water. Two tall trees hold it all up.'],
  details: [
    { part: 'Sun', label: 'The sun and the m', words: 'The town’s rounded m sits inside the rising sun.' },
    { part: 'Four pictures', label: 'Four pictures', words: 'Hills and log booms, the forest and mill, homes among trees, and a moose by the water.' },
    { part: 'Trees', label: 'The two trees', words: 'They stand outside the shield like supporters in a coat of arms.' },
    { part: 'Name', label: 'District of Mackenzie', words: 'The name is cut into a gold ribbon across the green.' }
  ],
  links: [{ label: 'Mackenzie identity', to: { view: 'gallery', logos: 'collected-municipality-mackenzie' } }, { label: 'Mackenzie’s m and fir pin', to: { view: 'pins', pin: 'mackenzie-m-and-fir' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M127 0Q104 16 72 19.500Q32 22 4 12Q0 11 0 16V238Q0 243 4 245L127 300L250 245Q254 243 254 238V16Q254 11 250 12Q222 22 182 19.500Q150 16 127 0Z',
  draw(k) {
    const m = k.metal
    const line = (d, w = 2.600) => k.p(d, 'none', m, w)
    const shape = (d, fill, w = 2.600) => k.p(d, fill, m, w)
    const stripe = (y) => k.p(`M46 ${y}Q60 ${y - 9} 75 ${y}Q89 ${y - 9} 103 ${y}Q117 ${y - 9} 131 ${y}Q145 ${y - 9} 160 ${y}Q177 ${y - 9} 208 ${y}V${y + 11}Q177 ${y + 2} 160 ${y + 11}Q145 ${y + 2} 131 ${y + 11}Q117 ${y + 2} 103 ${y + 11}Q89 ${y + 2} 75 ${y + 11}Q60 ${y + 2} 46 ${y + 11}Z`, CREAM, m, 2.400)
    const tree = (x) => k.p(k.rect(6, 112, 0, x - 3, 110), m) +
      shape(`M${x} 53L${x + 6} 64L${x + 3} 66L${x + 11} 78L${x + 5} 79L${x + 14} 93L${x + 6} 94L${x + 16} 108L${x + 7} 109L${x + 14} 122L${x + 4} 119L${x} 128L${x - 4} 119L${x - 14} 122L${x - 7} 109L${x - 16} 108L${x - 6} 94L${x - 14} 93L${x - 5} 79L${x - 11} 78L${x - 3} 66L${x - 6} 64Z`, GREEN, 2.400)
    const rays = k.repeat(13, (i) => k.rot(-84 + 14 * i, 127, 104, k.l('M127 80V62', m, 3)))
    const shield = 'M46 58Q88 60 127 44Q166 60 208 58V120Q208 165 196 188Q176 224 127 234Q78 224 58 188Q46 165 46 120Z'
    const firs = k.repeat(8, (i) => `M${141 + 8.600 * i} ${137 - (i % 2) * 2}L${145 + 8.600 * i} ${123 - 2.200 * i}L${149 + 8.600 * i} ${137 - (i % 2) * 2}`)
    return [
      k.layer('Ground', k.p(this.cut, SKY)),
      k.layer('Foreground', shape('M0 205H254V240L186 254Q160 268 127 268Q94 268 66 254L0 226Z', GREEN), shape('M0 226Q20 240 38 244Q54 254 66 252Q92 268 127 268Q162 268 186 254Q202 252 216 244Q236 238 254 222V252L127 312L0 252Z', NAVY)),
      k.layer('Trees', tree(29), tree(225)),
      k.layer('Shield', shape(shield, SKY)),
      k.layer('Waves', shape('M46 58Q88 60 127 44Q166 60 208 58V104H46Z', NAVY), shape('M121 47L127 44L146 52Q134 56 121 47Z', CREAM, 1.800), stripe(66), stripe(85)),
      k.layer('Sun', shape('M46 104H208L127 128Z', GREEN), k.p('M97 104A30 30 0 0 1 157 104Z', m), rays, shape('M105 108Q102 84 127 83Q152 84 149 108Q150 118 139 115Q133 121 127 116Q120 121 114 115Q104 118 105 108Z', CREAM),
        k.p('M110 91Q114 88 118 91.500Q122 88 126 91.500Q130 88 134 91.500Q139 88 141 94V106Q143 109 146 107Q143 113 138 110Q134 113 131 109Q127 113 123 109Q117 113 114 107V95ZM119.500 95.500V105.500H121.500V95.500ZM128 95.500V105.500H130V95.500ZM136 95.500V105.500H137.500V95.500Z', NAVY)),
      k.layer('Four pictures',
        shape('M46 143Q46 132 48 130L58 125L70 121L82 126L92 129L104 125L116 131L127 127V143Z', GREEN), line('M48 137Q60 128 72 133Q84 141 96 133Q108 128 127 138'), shape('M46.500 143H127V152L104 154L46.500 151Z', NAVY), k.p('M47 151L104 154L127 151V167H50Z', m), k.p('M52 157H124M53 162H124', 'none', k.struck, 1.500),
        shape('M127 128L208 104V130Q207 150 204 167H127Z', GREEN), line(firs, 2.200), k.p('M137 141L150 137V141H200V156H137Z', m), k.p('M153 145H197M153 149H197M153 153H197', 'none', k.struck, 1.500),
        k.p('M63 196V189L70 183H78L88 173L103 178V197Z', m), k.p('M83 189H100V194H83Z', NAVY), shape('M103 201V170H109V201ZM114 201V172H119V201Z', GREEN, 2), line('M58 180Q66 173 78 180Q68 183 58 180M185 183Q194 176 203 180', 2),
        shape('M64 198Q96 201 127 199V234Q84 226 64 198Z', GREEN), shape('M127 198Q160 202 190 198Q168 226 127 234Z', GREEN), shape('M139 206H182Q168 222 148 228Q141 218 139 206Z', NAVY), line('M151 212H156M165 211H171M154 219H160', 2), line('M76 208L81 206M88 214L93 212M100 208L105 206M96 222L101 220M112 216L117 214M133 212L136 210', 2),
        k.p('M137 184Q133 180 137 176L133 172L138 173L139 169L142 173L146 171L146 175L151 170L153 175L149 179Q158 181 166 182Q171 184 171 191L172 201H168L166 194L158 193L157 201H153L152 193L147 191L146 201H142L143 188Z', m),
        line('M127 126V234M46 104L127 128L208 104M50 167H204', 3)),
      k.layer('Shield edge', line(shield, 3.200)),
      k.layer('Name', k.p('M30 208Q78 236 127 237Q176 236 224 208L234 226Q188 256 127 257Q66 256 20 226Z', m), k.pathText('DISTRICT OF MACKENZIE', { along: 'M28 223.500Q78 251.500 127 252Q176 251.500 226 223.500', h: 12, fit: true, font: 'arimo-700', fill: k.struck })),
      k.layer('Rim', k.p(this.cut, 'none', m, 10))
    ]
  }
}
