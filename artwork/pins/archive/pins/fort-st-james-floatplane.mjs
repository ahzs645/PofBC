const ID = 'fort-st-james-floatplane'
const [GREY, RED, BLACK] = ['#8b929a', '#b3271f', '#15161a']

export default {
  id: ID,
  title: 'Fort St. James floatplane',
  place: 'Fort St. James',
  topic: 'north',
  listings: ['188178761841'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 245], mm: 32, sizeFrom: 'usual', ground: GREY,
  blurb: 'A bush plane banks over on its floats, with the town’s name painted on the wings.',
  about: ['This pin is cut to the shape of a floatplane seen from above and a little to one side, so the whole machine is there: tail, cabin windows, engine and both floats.', 'Fort St. James has a long bush flying history on Stuart Lake. Here the town gets one wing for FORT and the other for ST. JAMES.'],
  details: [
    { part: 'Aircraft', label: 'The aircraft', words: 'Grey enamel panels divided by gold seams, like the skin of a real airframe.' },
    { part: 'Stripes', label: 'The red stripes', words: 'One band near each wingtip and a chevron round the fuselage.' },
    { part: 'Name', label: 'The wings', words: 'Heavy black letters on gold plates, reading down each wing.' }
  ],
  links: [{ label: 'Fort St. James identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-james' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M1 138L24 109L7 96Q2 84 14 81L30 79Q38 80 42 83L52 72Q58 64 66 64Q78 64 76 72L66 86L98 74Q120 66 150 62L167 9Q170 1 180 0.500L190 0Q201 1 204 10L221 58Q230 56 240 55L246 54Q252 56 250 65L256 67Q280 67 288 76Q290 85 276 91Q258 97 246 99Q240 105 244 112Q272 108 290 112Q303 118 298 128Q284 139 262 142L205 147L177 236Q174 245 166 245H106Q98 244 99 235L119 149L97 151Q90 150 91 142L97 131Q100 127 106 127L128 125V108H58L46 134Q42 140 36 139L28 137L4 140Q-1 141 1 138Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const plate = (words, x, y, turn, w, h) => k.move(x, y, k.rot(turn, 0, 0, k.p(k.rect(w + 7, h + 6, 3, -w / 2 - 3.500, -h / 2 - 3), k.metal) + k.text(words, { x: 0, y: h / 2, h, w, font: 'archivo-narrow-700', fill: BLACK, stroke: BLACK, strokeWidth: 1.700 })))
    return [
      k.layer('Ground', k.p(this.cut, GREY)),
      k.layer('Aircraft', k.l('M130 107L118 150M220 58L213 106L205 148M150 65Q180 62 220 60M52 99Q80 95 104 93M108 89Q160 85 218 78M58 107Q90 107 116 107Q150 101 168 96Q195 90 219 97M136 118Q165 111 190 104.500Q206 102 214 106M20 109Q34 100 46 97L54 99M42 83L52 93L67 86M46 97L47 107M206 134Q240 129 288 122M250 82L284 78M219 97L240 111M213 106L230 122M218 112L236 128M98 134H126M96 140.500H124M224 62Q228 80 219 97', k.metal, 2.600)),
      k.layer('Engine', k.p('M234 57L251 54L254 68L250 98L240 112L232 111L230 94Q232 84 226 76L230 66Z', k.metal), k.p('M247 72L251 72L249 92L245 90Z', GREY), t('black', BLACK)),
      k.layer('Windows', k.p('M180 60H202V73L192 83L177 81L188 73Z', k.metal), k.p(k.rect(11, 7.500, 1.500, 133.500, 85.500) + k.rect(11, 7.500, 1.500, 154.500, 83.500), k.metal), k.p('M183 62L190 62.500V65.500ZM193 62H199V65H193ZM191 67H195V71H191ZM197 67H200V71.500H197ZM187 74L191 77L187 80.500L180 79.500ZM196 74L198 76L193 80.500L191.500 78ZM136.500 87.500H141.500V91H136.500ZM157.500 85.500H162.500V89H157.500Z', BLACK)),
      k.layer('Stripes', k.p('M172 9L200 4L201 7.500L172 13Z', RED, k.metal, 1.600), k.p('M99 80L110 76L107 88L117 106L104 102L95 89Z', RED, k.metal, 2.600), k.p('M108 208Q136 206 162 200L177 203L174 212Q142 210 108 216Z', RED, k.metal, 2.600)),
      k.layer('Name', plate('FORT', 188, 36, 84, 28, 16), plate('ST.', 173, 124, 104, 18, 16), plate('JAMES', 153, 167, 107, 46, 16.500)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 10))
    ]
  }
}
