const TEAL = '#2c6a74'
const GREEN = '#489267'
const LIME = '#8dbb68'
const FOREST = '#26421f'
const LEAF = '#3f6a2e'
const SHORE = '#e0ac38'
const SEA = '#3d9a80'
const CREAM = '#efcc78'
const BROWN = '#33231a'
const SHADE = '#7d5f3b'
const NAME = 'artwork/bc-ferries/legacy-wordmark-reconstruction.svg'
const FLAG = 'artwork/bc-ferries/legacy-lockup-reconstruction.svg'

export default {
  id: 'bc-ferries-spirit-of-vancouver-island',
  title: 'Spirit of Vancouver Island', place: 'British Columbia',
  topic: 'transit',
  listings: ['134451301292'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: TEAL,
  blurb: 'One of the big ferries in evening gold, in a round frame with her name above.',
  about: [
    'The Spirit of Vancouver Island gets a portrait of her own on this pin, sailing past a wooded shore in warm late light.',
    'Everything is painted in a handful of colours: teal sky and sea, dark green hills, and a ship the colour of butter. A polished gold ring frames it like a porthole.'
  ],
  details: [
    { part: 'Ferry', label: 'The ship', words: 'The tall funnel, the glassed-in bridge and the open bow are all there, with a double dark line along the hull.' },
    { part: 'Ship’s name', label: 'SPIRIT OF VANCOUVER ISLAND', words: 'Her name is in plump letters edged in dark brown.' },
    { part: 'Company', label: 'BC FERRIES', words: 'The dogwood flag and rounded wordmark float on the water below.' }
  ],
  uses: [NAME, FLAG],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const title = { font: 'caprasimo-400', fill: CREAM, stroke: BROWN, strokeWidth: 5 }
    const name = (ink, width) => k.reuse(NAME, { x: 118, y: 245, w: 96, h: 14, all: ink }).replaceAll('stroke="none"', `stroke="${ink}" stroke-width="${width}"`)
    const streaks = 'M40 222Q70 216 96 222Q70 226 40 222ZM84 231Q120 226 150 235Q115 238 84 231ZM52 240Q90 234 128 241Q90 246 52 240ZM140 240Q180 236 214 242Q180 246 140 240ZM206 236Q236 232 262 234Q236 241 206 236Z'
    return [
      k.layer('Ground', k.p('M-5 -5H305V305H-5Z', TEAL)),
      k.layer('Shore', k.p('M0 86Q80 52 160 60Q240 66 300 100V160H0Z', GREEN), k.p('M0 126Q80 96 150 104Q190 110 210 128V160H0Z', LIME),
        k.p('M0 130Q40 126 70 134Q100 142 126 144Q146 122 170 121Q210 112 240 124Q270 112 300 116V160H0Z', FOREST), k.p('M0 152Q60 146 120 152Q190 148 300 150V162H0Z', LEAF), k.p('M0 156Q140 162 300 158V171H0Z', SHORE), k.p('M0 168H300V200H0Z', SEA), k.p('M0 208Q40 196 90 204L236 220Q270 214 300 220V244H0Z', CREAM), k.p('M0 236Q60 244 130 242Q220 246 300 232V300H0Z', SEA), k.p('M0 262Q150 252 300 262V300H0Z', TEAL), k.p(streaks, SEA)),
      k.layer('Ferry',
        k.p('M36 172L46 166H60L70 163L72 146L61 142L74 141L79 139L85 140L95 168L113 170L110 164L128 163L146 162L144 152L136 150L146 148L144 137L148 138L153 151L157 162H206L200 175L207 186L230 188L231 196L245 204L243 212L234 212L235 222Q246 222 246 228Q240 233 206 233Q150 230 112 217L58 203L37 192Z', CREAM),
        k.p('M74 142L85 141L96 168V171L78 169Z', BROWN), k.p('M61 174H66L78 196L73 197Z', BROWN),
        k.p('M37 191L54 197L96 208L132 218L172 226L210 228L238 225L235 232H204Q150 229 110 216L58 202Z', BROWN), k.p('M88 199Q130 209 162 213L212 216L236 211L234 219L206 219Q150 217 88 199Z', BROWN), k.p('M112 208Q140 214 164 216.500L212 218V215L180 212Q200 214 210 213Q150 212 112 208Z', CREAM),
        k.l('M40 176L132 189', BROWN, 2.2), k.l('M72 184L80 186M94 189L102 191M126 195L144 198', BROWN, 2.4), k.repeat(12, (i) => k.l(`M${44 + i * 8} ${(175.3 + i * 1.13).toFixed(1)}v3`, CREAM, 1.4)),
        k.p('M112 162H206L204 167H114Z', BROWN), k.p('M118 170L203 169L200 177H124Z', SHADE), k.l('M116 168.500H204M126 178H200', CREAM, 1.8), k.repeat(14, (i) => k.l(`M${122 + i * 6} 170.500V176`, i % 3 ? BROWN : CREAM, 2)), k.p('M150 180H200L205 186L152 185Z', SHADE), k.repeat(6, (i) => k.p(k.polygon([146 + i * 9, 186], [152 + i * 9, 186], [154 + i * 9, 190], [148 + i * 9, 190]), BROWN)),
        k.l('M113 160V155M119 160V154M126 160V156M133 160V156M175 161V155M198 161V155M138 150H154M148 138L153 152', CREAM, 2.2),
        k.p('M182 188L190 190V200L184 198Z', SHADE), k.p('M192 198L222 194L224 203L200 202Z', BROWN), k.p('M226 198L246 204L243 212H226Z', SHADE), k.p('M214 211H236L235 220L212 218Z', BROWN), k.l('M192 208L222 210', SHADE, 1.8),
        k.p('M102 176L108 172L122 173V180H106Z', '#a8482a'), k.l('M66 172H88', '#a8703a', 2.4),
        k.text('FERRIES', { x: 54, y: 194, h: 6.500, w: 24, font: 'arimo-700', turn: 13, fill: SHADE })),
      k.layer('Ship’s name', k.text('SPIRIT OF', { x: 136, y: 105, h: 14.500, w: 103, ...title }), k.text('VANCOUVER', { x: 97, y: 125, h: 15, w: 130, ...title }), k.text('ISLAND', { x: 211, y: 125, h: 15, w: 80, ...title })),
      k.layer('Company', k.p(k.rect(35, 21, 2, 75, 241), BROWN), k.reuse(FLAG, { crop: [1.763, 6.172, 200, 135.777], x: 77, y: 243, w: 31, h: 17, colours: { '#00977a': TEAL, '#ffffff': CREAM, '#f8c400': CREAM } }),
        name(BROWN, 44), name(CREAM, 8)),
      k.layer('Rim', k.c(150, 150, 140, 'none', k.metal, 20), k.c(150, 150, 140, 'none', k.struck, 2.5))
    ]
  }
}
