const [CREAM, PURPLE, GREY] = ['#efe9d2', '#33205f', '#c3bdc9']

export default {
  id: 'prince-george-rotary-conference-1990',
  title: 'Put Wildlife into Rotarians, 1990',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['115301176260'],
  kind: 'round',
  size: [300, 300], mm: 51, sizeFrom: 'ruler', ground: CREAM, when: '1990',
  blurb: 'A faint grey moose stands behind a very cheerful conference slogan.',
  about: ['Rotary clubs of District 504 met in Prince George from May 5 to 7, 1990, and this was the theme they wore.', 'The whole button is printed in purple on cream, with a bull moose in pale grey behind the words.'],
  details: [
    { part: 'Slogan', label: 'Put wildlife into Rotarians', words: 'Two heavy slanted words carry the joke, with two thin little ones between them.' },
    { part: 'Moose', label: 'The moose', words: 'He is printed so lightly that you notice his broad antlers a moment after the words.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backSeen: true,
  draw(k) {
    const f = PURPLE
    const line = (d, w) => k.p(d, 'none', GREY, w)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), CREAM)),
      k.layer('Moose',
        k.p('M106 58Q104 47 112 48L117 53L121 41L126 51L132 52L138 45L141 54Q150 55 153 66L163 70L167 69L170 52L174 64L182 60L179 74Q200 72 214 82L230 79L226 68L234 74L242 71L236 83Q224 90 212 88Q194 82 184 88Q200 92 206 108Q212 126 205 145Q198 144 193 128Q180 108 172 98Q150 96 134 110Q118 118 104 116Q82 118 70 128Q64 140 66 156Q58 158 57 146Q60 124 74 118Q96 108 118 110Q138 96 168 90L172 84Q160 89 148 84Q132 86 122 77Q108 71 106 58Z', GREY),
        line('M182 73Q184 60 190 52L193 62Q202 52 206 58L204 66Q214 56 220 60L216 70M232 64Q240 48 251 50Q256 56 252 66L246 76', 2.4),
        k.p('M150 148Q162 130 178 134Q189 152 182 180L176 184L172 216L176 236H158L160 188Q150 170 150 148ZM88 158Q108 172 126 174L152 166L150 182L122 187Q100 176 88 158Z', GREY),
        k.p('M64 150Q74 170 68 186L64 200L68 232H58L56 196Q52 172 58 152ZM72 188L82 176L78 204L82 236H72Z', GREY),
        line('M138 140Q136 160 143 182L148 206L145 230M96 122Q88 140 92 158M60 238Q100 228 140 238T196 240M96 246Q130 252 170 247', 2.2)),
      k.layer('Conference', k.arcText('DISTRICT 504 CONFERENCE', { cx: 150, cy: 150, r: 124, h: 16, at: 2, span: 142, font: 'arimo-400', fill: f, stroke: f, strokeWidth: 0.3 })),
      k.layer('Slogan',
        k.text('PUT', { x: 151, y: 84, h: 17, w: 46, font: 'arimo-400i', fill: f, stroke: f, strokeWidth: 0.3 }), k.text('WILDLIFE', { x: 152, y: 121, h: 26, w: 192, font: 'arimo-700i', fill: f, stroke: f, strokeWidth: 0.8 }),
        k.text('INTO', { x: 150, y: 146, h: 18, w: 55, font: 'arimo-400i', fill: f, stroke: f, strokeWidth: 0.3 }), k.text('ROTARIANS', { x: 151, y: 183, h: 28, w: 252, font: 'arimo-700i', fill: f, stroke: f, strokeWidth: 0.8 })),
      k.layer('Prince George', k.text('Prince George', { x: 146, y: 225, h: 18, w: 156, font: 'arimo-400', fill: f, stroke: f, strokeWidth: 0.3 }), k.text('May 5-7, 1990', { x: 146, y: 254, h: 18, w: 156, font: 'arimo-400', fill: f, stroke: f, strokeWidth: 0.3 }))
    ]
  }
}
