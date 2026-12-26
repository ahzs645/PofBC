const PIN = 'bc-parks-river-moose'
const INK = '#1c1815'
const TAN = '#e6b083'
const WHITE = '#f8f7f1'

export default {
  id: PIN,
  title: 'BC Parks moose in the river',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['116058593286'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 286], mm: 23, sizeFrom: 'ruler', ground: WHITE, maker: 'Landsharkz Custom Pins and Coins',
  blurb: 'A moose stands knee-deep in a blue river, its antlers too big for the window.',
  about: ['No cartoon this time. A real bull moose stands in a river, looking back over one shoulder, with dark spruces on the bank behind.', 'The scene has a white arched frame like a cabin window, and the antlers break out over the top of it.'],
  details: [
    { part: 'Moose', label: 'The moose', words: 'Russet enamel, with short black strokes for the shaggy coat and the bell under its chin.' },
    { part: 'Antlers', label: 'The antlers', words: 'Pale tan palms and tines cross the frame and make the top edge of the pin.' },
    { part: 'River', label: 'The river', words: 'Bright blue water curls white around the moose’s legs and past a pale rock.' },
    { part: 'Name', label: 'BC Parks', words: 'Black letters on a bar of bright nickel.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'smooth', fitting: 'locking-clutch', text: [{ lines: ['Custom pins and coins', 'www.landsharkz.ca'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M4 286Q0 286 0 281L2 230L3 150Q6 118 14 95Q26 66 44 46L37 28Q33 21 38 15Q46 8 57 7.5L70 6Q76 7 79 13L82 17H88L92 8Q97 4 101 7L104 12Q135 4 167 3L172 0H184L188 5Q203 8 212 13L219 9.5Q226 9 224 17L223 20Q248 34 269 58Q283 78 293 106Q300 130 300 150V280Q300 286 295 286Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(PIN, name), fill)
    const hair = 'M113 85Q110 100 116 112M121 82Q118 95 127 108M114 114L120 109M116 121L123 117M119 129L124 125M120 138L126 132M122 146L130 140M124 150L134 143M132 148Q135 154 138 153Q142 148 148 141M141 94Q146 98 148 104M190 150L197 147M188 156L197 152M188 163L197 159M186 170L195 166M187 178L195 175M186 185L195 181M186 193L194 189M113 165L112 173M116 172L115 180M119 181L118 189M126 194L124 186M132 197L130 188M138 199L136 189M143 200Q142 190 145 183M162 200Q163 188 173 181M165 206L168 200M172 207L176 201M179 207L181 201'
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Forest', t('green', '#2c6a22')),
      k.layer('River', t('water', '#12b0dc'), k.p('M243 168Q252 152 262 152Q272 156 284 170Q262 175 243 168Z', '#cdebc6')),
      k.layer('Lines', k.l('M11.8 226V164L17.3 120Q28 86 48 59M11 225.6L290 231M289 230V158L283 118Q271 84 251 61L226 37', WHITE, 4.4), t('black', INK)),
      k.layer('Moose', t('rust', '#a8442a'),
        k.g('scale(0.955)', k.p('M142 120Q150 112 155 116Q165 122 173 122Q174 132 168 137Q158 141 152 137Q150 128 142 120Z', INK) + k.l(hair, INK, 1.9))),
      k.layer('Antlers',
        k.p('M34 23L40 17L52 13L66 12L72 18L76 34L81 42L84 52L87 50L88 40L91 12L95 10L93 40Q94 55 102 64L106 66L110 46L117 32L120 33L113 52Q112 60 115 62L122 55L129 33L132 34V45L136 42L141 26L143 21L146 31L143 40L136 55L129 68L122 75L95 75L75 66L58 54L40 38Z', TAN, INK, 2.4), k.l('M37 22L45 21L52 29L57 22L64 35L71 37L67 16', INK, 2.4),
        k.p('M120 14L138 18L140 12L145 10L163 9L167 4L171 13L176 4L179 17Q185 21 193 18L196 26L207 22L217 15L208 27L193 37L194 40L204 36L213 29L203 43L187 54L197 52L206 44L212 34L218 35L214 45L205 53L200 58L182 64L168 70L155 74L150 69L170 58L168 47L158 50L145 38L140 25L128 20Z', TAN, INK, 2.4), k.l('M172 59L178 37Q181 28 185 33L183 55', INK, 2.4),
        k.p('M148 68L150 60L161 51L170 47L172 54L170 58L152 68Z', '#a8442a', INK, 2.2), k.p('M156 62L168 52L169 58Z', '#6d2a1c')),
      k.layer('Bar', k.p('M2 232L298 237V280Q298 284 295 284H4Q1 284 1 281Z', k.metal)),
      k.layer('Name', k.text('BC Parks', { x: 150, y: 277, h: 34, w: 202, font: 'arimo-700', fill: INK })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
