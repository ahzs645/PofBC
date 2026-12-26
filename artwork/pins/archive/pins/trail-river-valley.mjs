const ID = 'trail-river-valley'
const CREAM = '#f3e4c8'
const NAVY = '#25235c'
const GREEN = '#5f8c4c'
const ORANGE = '#ec9430'
const WINE = '#6d1f35'

export default {
  id: ID,
  title: 'Trail and the Columbia River', place: 'Trail', topic: 'towns',
  listings: ['277471085437'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: CREAM,
  blurb: 'The whole valley on one round pin: hills, smokestacks, houses and river.',
  about: [
    'Trail sits on the Columbia River with its smelter on the bench above, and the pin stacks it all up from the water to the clouds.',
    'Dark blue does double duty. It is the evening sky showing between pale clouds at the top and the river winding past the town at the bottom.'
  ],
  details: [
    { part: 'Sky', label: 'The sky', words: 'Cream clouds leave ragged gaps of deep blue.' },
    { part: 'Smelter', label: 'The smelter', words: 'Three tall stacks rise over the long roofs and in front of layered green hills.' },
    { part: 'Town', label: 'The town', words: 'Boxy buildings with wine-red windows crowd the left bank, beside a bright orange slope.' },
    { part: 'River', label: 'The river', words: 'Gold ripples curl through the blue and run off into the cream below.' }
  ],
  links: [{ label: 'Trail identity', to: { view: 'gallery', logos: 'collected-municipality-trail' } }],
  backing: {}, backSeen: false,
  draw(k) {
    const M = k.metal
    const cell = (d, fill, w = 2.600) => k.p(d, fill, M, w)
    const l = (d, w = 2.400) => k.l(d, M, w)
    const type = { cx: 150, cy: 150, font: 'arimo-400', fill: M, stroke: k.struck, strokeWidth: 0.9 }
    const etch = (d, w) => k.l(d, k.struck, w)
    const heavy = { ...type, fill: k.struck, strokeWidth: 1.200 }
    const box = (x, y, w, h, fill = NAVY) => cell(`M${x} ${y}h${w}v${h}h${-w}Z`, fill, 2)
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), CREAM)),
      k.layer('Sky',
        cell('M28 73C45 72 58 69 73 64C72 70 64 71 62 77C64 83 70 86 71 93L56 88L38 94C36 86 27 84 23 81Z', NAVY),
        cell('M80 66C94 58 104 55 119 54C128 52 132 49 142 49C160 49 172 46 186 47C198 50 220 50 250 52C234 55 222 55 214 59C214 65 219 64 214 69C208 73 196 73 195 77C198 80 205 78 205 82C202 86 196 91 187 92C188 86 184 85 178 84C168 80 160 82 154 78C146 76 138 77 133 73C142 68 160 71 172 69C186 69 198 68 200 63C194 57 186 55 182 58C174 64 156 62 146 61C146 56 138 55 130 56C124 58 117 60 118 63C120 68 128 67 127 71C120 74 108 73 100 77C94 71 86 71 80 66Z', NAVY)),
      k.layer('Hills', cell('M-5 118C10 108 26 103 36 98C44 93 52 90 58 89C64 91 68 93 74 94C84 90 92 93 100 95C116 93 128 95 140 94C146 98 150 100 156 99C174 98 188 92 202 91C216 86 226 92 238 95C256 97 274 96 305 98V156V170L250 180L112 200L60 214L12 218Z', GREEN),
        l('M5 138C16 134 24 126 34 127C40 130 44 134 48 134M56 138C76 138 96 128 120 117C132 114 142 115 150 111C162 118 176 124 196 136C214 138 226 136 236 137C244 130 252 138 262 133C272 134 284 132 296 133M6 147C22 143 34 150 48 149M58 149C72 144 84 147 104 147C112 148 120 152 126 151C132 146 138 148 146 147M148 143C158 140 168 141 176 143L184 150M228 136L248 150M250 138L258 146M224 118L232 121'),
        l('M10 192L16 171L23 192L30 170L36 194L41 170M41 170L46 200M47 172L56 188L62 170L70 190L74 172L80 168L88 190L93 172L100 180L104 172', 2.200)),
      k.layer('Slope', cell('M106 187C130 182 150 184 180 180C206 172 232 164 296 156L298 196C280 204 262 204 240 206L196 214C170 218 156 226 130 231C100 238 70 244 36 250L26 238C60 232 84 228 108 222Z', ORANGE),
        etch('M216 170L222 184M226 168L238 181M236 166L246 177M248 163L257 174M258 162L268 172M270 160L278 170M281 158L288 168M184 182L198 189M246 176H254M128 184L134 190', 2.200),
        etch('M108 194L118 200H180M142 190L176 189M118 206H170M112 214L120 208M126 222L150 211M136 198V206M146 198V206M158 198V206M150 194H174M122 214L136 208M160 214L176 206M180 188V212M192 194V206', 2.200),
        etch('M182 190C200 187 214 188 228 193C244 182 270 180 294 190M184 197C216 198 260 196 296 194M196 189V197M206 189V197M216 191V197M244 187V196M252 185V196M260 184V196M268 185V196M276 187V195', 2)),
      k.layer('Smelter', cell('M45 118H54L60 163H51Z', GREEN), l('M34 172L46 166H70V178M80 158A4 4 0 1 0 90 158M84 146V158M92 160L98 164', 2.200),
        cell('M139 126H145L149 158H142Z', M, 1), cell('M196 102H204L210 168H202Z', M, 1), k.l('M200 106L206 164M142 130L145 156', k.struck, 1.200),
        cell('M134 164L182 156H198L204 172L134 182Z', M, 1), k.l('M137 168L176 162M137 173L176 167M137 178L176 172', NAVY, 2), k.p('M171 175L175 167L179 173L178 176ZM182 170L200 167V173L182 176Z', WINE), k.l('M182 163L198 160', NAVY, 2),
        cell('M108 172H132V184H108Z', M, 1), k.l('M111 175H129M111 180H129', NAVY, 2), l('M106 166L112 162L118 168M120 164A4 4 0 1 1 126 166', 2),
        cell('M210 156L232 148L238 158V163L210 168Z', M, 1), k.l('M214 158L230 152M214 163L234 157', GREEN, 2)),
      k.layer('Town', k.p('M20 211L46 206L92 202L104 194L108 222L60 232L36 238Z', M),
        box(28, 207, 15, 6), box(48, 210, 12, 5), box(64, 207, 26, 4.500), box(94, 204, 10, 5, WINE), box(24, 217, 13, 5), box(42, 216, 14, 6), box(60, 214, 22, 4.500), box(86, 213, 18, 5), box(31, 225, 7, 6), box(42, 224, 19, 6, WINE), box(65, 222, 10, 6, WINE), box(80, 221, 24, 4)),
      k.layer('River', cell('M42 246C70 242 98 238 116 232C140 228 160 220 178 212C200 206 234 206 262 202C264 196 270 204 292 206V216L278 238C250 236 230 232 204 236C190 240 182 246 176 243C160 240 140 240 120 242C100 244 86 244 78 247C72 252 62 253 50 256Z', NAVY),
        l('M104 234C108 240 114 239 122 238C136 238 146 235 160 233C172 232 176 228 170 226C160 224 156 226 160 222C172 220 180 220 188 224C200 230 220 230 286 230M122 228L136 236M282 221C250 222 226 222 208 218C196 216 196 212 206 210C220 206 236 208 240 210M284 226C250 226 230 226 216 225M230 217C240 214 252 212 262 211C250 207 240 207 234 206M286 217H230M282 236C250 234 220 236 196 238C176 240 172 236 180 234C190 234 186 242 190 246', 3),
        etch('M72 260C88 258 92 252 108 251C124 251 136 246 150 249L172 249M94 263C108 258 118 258 132 257M130 260C132 266 146 266 152 264C160 260 162 260 168 258M130 260C142 258 150 260 158 259M184 254L198 250L207 254M196 243L218 241C232 244 240 250 256 249', 3)),
      k.layer('Name', k.arcText('TRAIL · B.C.', { r: 122, h: 14.500, at: -7, span: 75, ...type, ...heavy }), k.arcText('CANADA', { r: 139, h: 14.500, inside: true, at: 175, span: 54, ...heavy })),
      k.layer('Rim', k.c(150, 150, 147, 'none', M, 8))
    ]
  }
}
