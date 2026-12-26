export default {
  id: 'kimberley-happy-hans',
  title: 'Happy Hans of Kimberley', place: 'Kimberley', topic: 'towns',
  listings: ['384952312394'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [211, 300], mm: 15, sizeFrom: 'ruler', ground: '#c3c8cc',
  blurb: 'Kimberley’s yodeller lifts his mug and waves.',
  about: [
    'Happy Hans is the little man who pops out of Kimberley’s giant cuckoo clock to yodel. The town took up its Bavarian look in the 1970s and he became its mascot.',
    'This one has no colour at all. He is stamped in silver, with the hollows left dark so his grin shows.'
  ],
  details: [
    { part: 'Hans', label: 'Happy Hans', words: 'Big round eyes and a moustache under a feathered hat, one hand up in a wave.' },
    { part: 'Mug', label: 'The mug', words: 'A full stein in the other hand, foam and all.' },
    { part: 'Clothes', label: 'Leather shorts', words: 'Crossed braces, a belt, turned-up cuffs and thick rolled socks.' },
    { part: 'Name', label: 'The Bavarian City', words: 'Dark sunken capitals on the plinth name the town and its nickname.' }
  ],
  links: [
    { label: 'Kimberley identity', to: { view: 'gallery', logos: 'collected-municipality-kimberley' } },
    { label: 'Flag of the City of Kimberley', to: { view: 'flags', flag: 'cha-925-flag-2' } }
  ],
  backing: { pattern: 'ribbed', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M58 60C54 54 58 48 60 44C52 38 48 32 50 24C46 14 52 6 62 4C70 0 84 -1 98 1C112 2 124 8 130 20C134 30 146 32 152 42L156 52C160 46 168 46 174 48C180 42 190 42 194 50C202 56 202 68 196 74C194 84 186 86 178 86C172 94 168 104 162 116C158 124 152 128 150 136C148 146 148 154 152 164C154 174 152 184 150 194C152 206 148 216 150 226C158 230 162 236 166 240H205Q211 240 211 246V294Q211 300 205 300H6Q0 300 0 294V246Q0 240 6 240H36C42 234 52 230 62 228C58 218 58 208 62 200C58 190 58 176 60 168C64 158 70 148 70 138C70 132 68 126 66 120C62 130 54 128 46 124C32 122 14 122 6 118C2 110 6 102 8 96C2 88 2 76 8 70C14 60 26 62 36 66H50Z',
  draw(k) {
    const cut = (d, w = 3) => k.l(d, k.struck, w)
    const dark = (d) => k.p(d, k.struck)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Mug',
        cut('M12 72Q20 66 26 72Q34 66 46 74M14 78V98M22 80V96M31 80V98M40 80V98M48 76C50 86 50 94 46 102M10 104Q28 98 46 104M10 110Q30 106 44 112', 3),
        dark('M44 106Q56 106 60 114Q62 122 56 124Q50 114 44 112Z'), cut('M54 96C64 98 70 106 72 118', 3.500)),
      k.layer('Hans',
        dark('M56 44C66 36 80 34 94 38C116 44 136 40 152 48L150 54C132 50 118 52 100 48C84 42 70 44 58 54Z'),
        cut('M62 34C76 26 96 26 112 32M56 12L66 26M64 8L72 24M74 5L78 24M84 4C82 14 82 20 84 26M94 10C106 8 118 14 126 20M94 18C104 16 112 18 120 22', 3),
        k.e(88, 64, 11, 13, 'none', k.struck, 3.500), k.e(113, 64, 10, 12, 'none', k.struck, 3.500), k.e(90, 66, 5, 7, k.struck), k.e(112, 66, 4.500, 6.500, k.struck), k.c(92, 64, 2, k.metal), k.c(114, 64, 2, k.metal),
        cut('M74 56Q80 47 90 48M108 48Q118 46 126 54M92 80Q100 86 110 82Q118 84 124 76', 3),
        cut('M70 80C76 92 90 94 98 86C108 96 124 94 132 82M66 62C62 76 66 92 76 100', 3.200), dark('M88 95Q100 92 112 95Q106 104 99 104Q92 103 88 95Z'),
        cut('M136 56C142 64 142 76 136 86M144 54C152 64 152 78 146 88M164 60Q170 54 176 60T180 74M170 66Q174 64 176 70M154 84Q160 90 168 88M146 98Q154 104 162 104', 3.200)),
      k.layer('Clothes',
        cut('M76 104C82 114 92 122 102 126C110 120 116 112 122 106M130 108Q138 120 150 122', 4),
        dark('M77 124L92 138L88 150H76Q74 136 77 124Z'), dark('M127 122L111 138L116 149L129 150Q131 136 127 122Z'),
        cut('M67 153Q84 158 104 156Q124 156 143 152', 5), cut('M64 178Q78 172 92 180M108 180Q124 172 146 176M64 188Q78 194 90 190M106 190Q124 196 146 188', 3.500),
        dark('M94 170H104L107 196L104 214L106 232H92L94 212L88 196Z'),
        cut('M64 200Q76 198 86 208M110 208Q124 198 142 202M64 214Q76 218 88 214M108 216Q124 220 144 214M66 226Q76 222 90 228M110 228Q126 222 144 228', 3.500)),
      k.layer('Name', cut('M6 243H206', 2.500), cut('M40 240Q66 230 92 238M108 238Q136 230 162 240', 2.500),
        k.text('THE BAVARIAN CITY', { x: 104, y: 266, h: 18, w: 182, font: 'archivo-narrow-700', fill: k.struck }),
        k.text('KIMBERLEY B.C.', { x: 104, y: 290, h: 18.500, w: 172, font: 'archivo-narrow-700', fill: k.struck })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
