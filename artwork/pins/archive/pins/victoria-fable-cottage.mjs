const INK = '#1a1712'
const TIGHTS = '#5c98b8'
const TUNIC = '#2f6580'
const SKIN = '#c98a66'
const WHITE = '#f1ede2'

export default {
  id: 'victoria-fable-cottage',
  title: 'Fable Cottage', place: 'Victoria',
  topic: 'public',
  listings: ['287789812966'],
  kind: 'round', size: [300, 300], mm: 63, sizeFrom: 'ruler', ground: '#6d8a2f',
  blurb: 'Thatched roofs, a garden of flowers and a gnome fast asleep.',
  about: ['“Paradise is Fable Cottage”, says this button from a storybook house and garden that once welcomed visitors in Victoria.', 'The roofs swoop and sag like something from a fairy tale. Down in the flower beds, a gnome naps beside a giant horn of plenty.'],
  details: [
    { part: 'Cottage', label: 'The cottage', words: 'Steep thatched gables, pebbled white walls and a chimney among the firs.' },
    { part: 'Name', label: 'The name', words: 'Storybook letters in deep red, wrapped in yellow.' },
    { part: 'Horn', label: 'The horn of plenty', words: 'A ribbed horn curls up from the garden and pours out flowers.' },
    { part: 'Gnome', label: 'The gnome', words: 'He has a white beard and a striped cap, and he is sound asleep.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'safety-pin' }, backSeen: true,
  draw(k) {
    const t = (name, fill, ...rest) => k.p(k.traced('victoria-fable-cottage', name), fill, ...rest)
    const plain = (s, o) => k.text(s, { font: 'arimo-400', fill: INK, ...o })
    return [
      k.layer('Ground', k.p('M0 0H300V150H0Z', '#4a7ba8'), k.p('M0 60Q150 20 300 60V150H0Z', '#5f90b8'), k.p('M0 92Q150 60 300 92V150H0Z', '#86adc6'), k.p('M0 134Q60 128 150 138T300 138V300H0Z', '#6d8a2f'), k.p('M0 150Q60 140 130 146T300 150V156Q200 146 130 153T0 162ZM0 200Q50 188 90 194L60 204Q30 202 0 214ZM205 206Q250 196 300 190V212Q250 206 205 212Z', '#8aa63c')),
      k.layer('Cottage', t('c-roof', '#c98f3a'), t('c-light', '#e3bf6a'), t('c-dark', '#8a4a1c'), t('c-sky', '#5f90b8'), t('c-white', '#e6e2d6'), t('c-tree', '#2f4a26'), t('c-grass', '#7f9a35'), t('c-shade', '#77706a'), t('c-black', INK)),
      k.layer('Garden', t('g-leaf', '#5d7a2b'), t('g-dark', '#1b2415'), t('g-horn', '#8d9a84'), t('g-pale', '#dfe0cf'), t('g-blue', '#4f8ab2'), t('g-rose', '#d99a86'), t('g-red', '#c2411f'), t('g-yellow', '#e5c23a')),
      k.layer('Horn',
        k.p('M92 262C78 246 78 218 86 202C92 188 102 185 110 187C113 183 121 183 124 187C130 191 130 201 125 206Q118 212 112 209C111 214 114 221 118 224Q124 223 128 226Q134 225 138 224Q144 222 148 223C156 216 168 219 172 230L175 241Q160 250 154 276Q130 280 112 268Z', '#a9b59b', INK, 1.8),
        k.p('M151 272C147 240 154 226 164 229Q170 232 171 240Q160 250 154 276Z', INK), k.p('M147 224C140 232 137 252 140 273H146C144 248 147 230 160 225Q170 226 173 238C171 222 158 214 147 224Z', '#e2e3d6'),
        k.l('M93 196Q104 194 111 199M86 206Q100 200 112 207M83 217Q100 207 114 215M81 231Q96 210 116 221M83 245Q96 218 118 224M88 256Q98 226 122 225M97 256Q104 232 128 226', '#5f6f57', 2.4), k.l('M112 268Q110 242 130 227M122 272Q120 244 138 225M132 274Q130 244 146 224', '#5f6f57', 4.5),
        k.l('M101 189Q109 190 110 197M112 187Q111 194 116 196M120 192Q119 186 124 187M120 194Q125 192 129 195', INK, 1.4), k.c(118, 201, 5.4, '#cfd2b8', INK, 1.4)),
      k.layer('Blooms', k.p('M88 270Q86 262 94 260Q96 253 103 254Q109 254 110 262Q114 270 112 276Q106 282 100 278Q90 280 88 270ZM158 270Q152 266 158 260Q154 252 162 250Q160 243 168 241Q176 236 186 240L188 254Q184 262 176 262L172 272Q164 276 158 270Z', '#efe3d2'),
        [[92, 268], [98, 266], [103, 262], [105, 269], [99, 274], [107, 275], [171, 243], [180, 243], [160, 266], [166, 268]].map(([x, y]) => k.c(x, y, 2.4, '#bb3a1f')), [[95, 261], [107, 263], [110, 271], [167, 248], [174, 249], [181, 249], [178, 254]].map(([x, y]) => k.c(x, y, 2.5, '#4f8ab2')), [[162, 254], [168, 257], [174, 258], [181, 260], [165, 262]].map(([x, y]) => k.c(x, y, 2.5, '#e5b53a'))),
      k.layer('Gnome', k.p('M186 240Q196 236 208 240L230 250L220 268Q200 274 190 292Q180 298 164 290L166 262Z', '#1b2415'), k.p('M203 232Q208 224 220 226L216 234Q208 238 203 232Z', '#d2701f', INK, 1),
        k.p('M190 243Q198 236 206 238L212 243Q200 247 190 243Z', TUNIC), k.p('M217 228Q224 224 230 230L246 240Q252 234 257 238Q252 250 234 252Q230 262 220 264Q208 258 208 244Z', TUNIC, INK, 1.4),
        k.p('M167 262Q171 260 173 264L175 273Q180 271 179 275L172 281Q166 276 167 262Z', TIGHTS, INK, 1), k.p('M209 251Q198 246 190 254Q185 268 181 282L168 287Q166 291 172 290L185 287Q190 270 196 260Z', TIGHTS, INK, 1.2), k.p('M220 262Q220 250 212 252Q198 258 189 274Q190 278 194 274Q200 268 214 267Q220 266 220 262Z', TIGHTS, INK, 1.2),
        k.p('M206 236Q210 230 215 233Q222 240 229 243Q234 244 233 250Q229 252 226 247Q214 246 206 236Z', SKIN, INK, 1.2), k.p('M250 236Q254 226 256 224Q261 230 258 238Q254 242 250 236Z', SKIN, INK, 1.2),
        k.p('M227 216Q224 226 226 233Q232 244 239 245Q248 242 250 231Q240 218 227 216Z', WHITE, INK, 1), k.p('M230 216Q240 210 250 219Q254 227 248 231Q240 228 231 226Q228 222 230 216Z', SKIN),
        k.p('M231 227Q238 225 241 228Q247 230 250 230Q247 235 241 232Q236 232 231 227Z', WHITE), k.p('M234.500 231Q239 230 241.500 234Q237 236 234.500 231Z', '#8f3b2c'), k.l('M232 220.500Q235 223 238 221.500M243 224Q246 226 249 224', INK, 1.2), k.c(240, 224.5, 2, '#d99c7c'),
        k.p('M228 214Q229 206 235 200Q246 197 253 202Q257 210 257 217Q262 222 264 219Q267 218 267 222Q264 226 258 223Q254 226 251 224Q244 212 228 214Z', TUNIC, INK, 1.4), k.p('M235 204Q236 200 242 200Q251 200 254 206L256 214Q249 205 235 204Z', WHITE), k.l('M238 202L240 203.500L242 201.500L244 204L246.500 202.500L248 205.500L251 204.500L252 208.500L254.500 208', '#b0402c', 0.9)),
      k.layer('Name', t('gold', '#e8c531', INK, 2.4), t('red', '#9c1f14'), k.p('M15.500 149.500H38.500L38 160L34.500 160.500Q33 154.500 27 154.500V163Q32 163 34.500 160.800L36 162L33 173Q31 168.500 27 168.500V174Q26 181 14.500 186Q19.500 178 19.500 170V158Q19.500 152 15.500 149.500Z', '#9c1f14')),
      k.layer('Words', k.pathText('PARADISE IS', { along: 'M62 61Q150 -4 241 73', h: 19, w: 197, font: 'arimo-700', fill: INK, stroke: INK, strokeWidth: 1.6 }),
        k.rot(1, 55, 195, plain('VICTORIA', { x: 55, y: 199.500, h: 9.6, w: 70 })), k.rot(1, 178, 200, plain('B.C., CANADA', { x: 179, y: 205, h: 9.6, w: 97 })))
    ]
  }
}
