const SKY = '#8fb7d6'
const HILL = '#8f8b41'
const BLACK = '#17161a'
const WHITE = '#ece7e3'
const PINK = '#dba6a4'

export default {
  id: 'vancouver-aquarium-penguin',
  title: 'Vancouver Aquarium penguin', place: 'Vancouver',
  topic: 'towns',
  listings: ['257823498367'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'usual', ground: SKY,
  blurb: 'A spotted penguin strides over a green hill under the aquarium’s name.',
  about: ['An African penguin sets off across the button, flippers out and chin up, with its freckles and black chest band just as they are in life.', 'The Vancouver Aquarium’s name bends round the sky in soft lower-case letters.'],
  details: [
    { part: 'Head', label: 'The pink eyebrow', words: 'A patch of bare pink skin over each eye helps these penguins lose heat on a warm beach.' },
    { part: 'Belly', label: 'The spots', words: 'Every African penguin has its own pattern of spots, as good as a fingerprint.' },
    { part: 'Name', label: 'vancouver aquarium', words: 'All in small letters, right down to the tiny trademark.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backSeen: true, backStory: 'Bright tin with a deep stepped ring, and a safety pin across it.',
  draw(k) {
    const spots = [[126, 159, 1.9, 3.2, 25], [150, 153.5, 1.2, 2.2, 0], [165, 157, 2, 3.6, -30], [181.5, 162, 2.2, 4.4, 0], [129.5, 172, 2.8, 5.4, 30], [147, 180, 2.9, 7.2, -10], [162, 172, 2.9, 5.2, -10], [136.500, 194.500, 1.8, 3.4, 0], [160, 192.500, 1.6, 2.8, 0], [176, 187, 1.6, 2.6, 0], [189, 190, 1.3, 2, 0], [152.5, 200.5, 1.7, 3.4, -20], [174, 208, 1.7, 3.2, -15], [185, 215, 1.1, 1.8, 0], [168.500, 219.500, 1.1, 2, 0]]
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), SKY)),
      k.layer('Hill', k.p('M30 283Q140 230 240 197Q275 189 320 184V320H0V300Z', HILL)),
      k.layer('Penguin',
        k.p('M172 246L192.500 244C194.500 255 191 265 185.500 268Q181 268 182.500 260L184 254C180 262 175 268 171 268.500Q168 266 172 259L175 251C170 258 166 262 163 261.500Q161 259 165 252ZM207 239L222 231C228 239 232.500 250 233 254Q228 257 222 249L218.500 243.500C219 255 216.500 262 213 263Q209 261 209.500 247C206 255 203 259 200 258Q199 254 203 246Z', BLACK),
        k.p('M117 176C112 190 100 205 91 216C86 222 83 228 83 231.500Q87 236 95 232C108 225 115 212 118 200Z', BLACK),
        k.p('M121 89L103 88C97 86.500 90 82 87 75.500C90 66 96 62 102 62.500L130 64.500C140 58 150 56.500 157 57C172 57 184 64 190 76C196 88 197 105 198 122C200 138 205 148 213 155C225 163 240 166 250 170C262 174 275 182 283 187Q280 193.500 272 193.500C258 192.500 240 188 228 182L222 176C235 195 250 212 268 219.500C255 221 235 225 224 231L150 232L118 200L120 150L123 138L128 117C127 105 124 97 121 89Z', BLACK)),
      k.layer('Belly',
        k.p('M137 67C148 60 162 59 173 63C186 70 193 84 194 100L195 125C198 140 203 152 208.500 165C203 158 195 145 187 135.500C182 131 176 130 171 130L127.500 131Q125.500 131 126.500 127L130 117Z', WHITE),
        k.p('M128 142.500C145 141 165 141 180 143C188 150 200 168 215 185C226 198 230 210 227 222C220 240 196 248 172 248C145 246 125 225 119 195C115 175 118 155 121 147Q123 143 128 142.500Z', WHITE),
        spots.map(([x, y, a, b, turn]) => k.rot(turn, x, y, k.e(x, y, a, b, BLACK)))),
      k.layer('Head',
        k.p('M118 66L134 66C138 74 150 68 172 68C182 73 186 84 185.500 95C185 106 181 115.500 176 117L128.500 117C127 105 124 97 121 89Z', BLACK),
        k.p('M136 74.500C134 66 146 59.500 160 60C169 60.500 176 65 176 70L160 69C150 69 145 72 142 75Q138 76 136 74.500Z', PINK),
        k.e(159, 78.5, 17.4, 11.4, WHITE), k.e(159.5, 79, 8.6, 7.6, BLACK), k.l('M90 78.500H132', '#b9b3b6', 1.6)),
      k.layer('Name',
        k.arcText('vancouver aquarium', { cx: 150, cy: 150, r: 124, h: 22, at: -18.3, span: 124, font: 'comfortaa-700', fill: BLACK, stroke: BLACK, strokeWidth: 1.6 }),
        k.arcText('TM', { cx: 150, cy: 150, r: 128, h: 7.6, at: 49, span: 8.6, font: 'arimo-700', fill: BLACK }))
    ]
  }
}
