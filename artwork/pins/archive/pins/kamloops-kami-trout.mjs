const BROWN = '#99591c'
const GREEN = '#2a6148'
const GREY = '#cbc9d3'
const PINK = '#d99c80'
const INK = '#1c1a1f'

export default {
  id: 'kamloops-kami-trout',
  title: 'Kami the Trout, in gold and green',
  place: 'Kamloops',
  topic: 'towns',
  listings: ['117217257602'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [248, 300], mm: 24, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'Kamloops’s cowboy fish, cut out to its own shape.',
  about: [
    'Kami is the Kamloops trout who dresses for the range. Here he is all by himself, cut to the outline of his big brown hat, his wide grin and his tail.',
    'His name is on the crown of the hat, in case anyone could mistake him for another fish in a gun belt.'
  ],
  details: [
    { part: 'Hat', label: 'The hat', words: 'A broad brown cowboy hat, rolled at both sides, with Kami written across the front.' },
    { part: 'Trout', label: 'The trout', words: 'Deep green enamel, gold spots and a grin that takes up half his face.' },
    { part: 'Belt', label: 'The gun belt', words: 'The belt is slung low, just above the tail, with a holster on the hip.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M38 41C18 43 0 72 0 97C0 122 30 145 62 143C57 160 58 180 64 200C72 220 88 229 100 239C88 241 78 254 80 266C84 276 94 277 102 273C104 279 112 281 125 279C138 279 148 283 158 281C162 275 152 264 146 257C150 251 158 250 163 253C167 266 168 280 176 291C184 300 191 302 196 292C200 280 206 272 222 263C236 256 244 250 248 243C244 232 234 223 222 224C208 227 190 229 176 226C164 220 154 206 152 194C152 186 156 181 166 181C180 183 192 176 198 165C200 158 200 154 197 152C189 156 180 158 170 158C182 142 193 128 194 108C194 94 192 86 188 82C176 82 164 79 153 79C160 64 163 50 161 38C158 20 148 4 138 0C132 0 130 6 131 14L132 28C126 24 120 22 112 23C98 24 80 34 66 40L65 52C58 45 48 40 38 41Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 3.600) => k.p(d, fill, g, width)
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Hat',
        at('M38 44.500C22 46 4 74 4 97C4 118 32 140 64 139C70 126 76 118 84 110C80 96 86 84 104 84C116 84 128 80 149 79C156 64 159 50 157 38C154 22 146 8 138 4C135 6 135 12 136 20L139 60L130 45C125 32 120 27 112 27C98 28 84 36 70 42L73 78L58 52C52 46 46 44 38 44.500Z', BROWN),
        k.text('KAMI', { x: 104, y: 67, h: 17, w: 40, font: 'jost-500', turn: -18, fill: g, stroke: g, strokeWidth: 1.8 })),
      k.layer('Trout',
        at('M118 97C130 86 156 82 184 86C176 100 150 118 105 125C116 134 150 130 170 116C180 108 186 100 188 96C192 118 184 130 172 148C162 162 148 170 148 190C148 204 154 212 158 217L142 243C112 240 88 226 76 212C62 194 60 166 65 144C68 130 76 118 86 110C96 122 118 116 118 97Z', GREEN),
        at('M108 125C140 122 162 112 186 96C180 112 160 126 140 129C126 131 114 129 108 125Z', PINK, 2.800), k.p('M168 111L187 96C187 104 184 112 178 119Z', INK),
        k.p(k.ellipse(99.500, 101, 18.500, 15.500), GREY, g, 4), k.c(94.500, 100.500, 6, g),
        k.l('M76 140C74 160 84 176 100 175C118 174 130 164 137 150', g, 3.600),
        k.p([[76, 169], [71, 177], [84, 176], [76, 185], [88, 184], [77, 197], [88, 193], [98, 193], [92, 201], [84, 209], [96, 212], [103, 205]].map(([x, y]) => k.ellipse(x, y, 3.900)).join(''), g),
        at('M117 181L110 222C124 224 134 214 136 200C138 192 136 186 134 182', GREEN, 3.200), k.l('M117 190V212M126 184Q132 196 124 210', g, 3),
        at('M156 170C166 164 184 162 196 156C196 166 184 178 168 178C160 178 156 174 156 170Z', GREEN, 3), k.l('M164 166L178 173M172 163L186 169', g, 2.600)),
      k.layer('Tail',
        at('M166 226C184 232 206 231 222 227C232 227 240 234 244 243C236 250 214 260 204 270C198 278 194 290 190 296C180 292 174 274 170 258C168 250 162 246 158 243Z', GREEN),
        k.l('M198 237L238 247M192 240L222 257M186 243L208 264M182 246L202 274M180 252L194 284M178 262L188 290', g, 3)),
      k.layer('Belt', at('M148 246L166 222L160 217L141 244Z', PINK, 2.600), at('M84 266C84 254 92 247 108 248L112 252C102 256 100 262 96 270C90 274 86 270 84 266Z', INK, 3),
        at('M112 254H124L120 276H108Q104 268 112 254Z', BROWN, 2.800), at('M130 255C140 260 148 268 153 277C142 278 134 276 124 276Z', BROWN, 2.800)),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
