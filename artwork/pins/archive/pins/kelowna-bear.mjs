const ID = 'kelowna-bear'
const SNOW = '#e9ebe6'
const BROWN = '#8c2f12'
const LIGHT = '#c4672a'
const BLACK = '#1c110b'

export default {
  id: ID,
  title: 'The Kelowna bear', place: 'Kelowna', topic: 'towns',
  listings: ['325231720669'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 267], mm: 22, sizeFrom: 'ruler', ground: SNOW, maker: 'Juniper, Lacombe, Alberta',
  blurb: 'A grizzly rests its paws on the city’s name.',
  about: [
    'Kelowna takes its name from a Syilx word for a grizzly bear, and here the animal is, big as a hill, leaning over a white plaque.',
    'Translucent brown enamel lets the metal show through the fur. Gold wires pick out the eye, the elbow and the haunch.'
  ],
  details: [
    { part: 'Bear', label: 'The grizzly', words: 'The head hangs low and swings to the left, with small eyes and a heavy hump of shoulder behind.' },
    { part: 'Claws', label: 'The claws', words: 'Both front paws reach over the edge of the plaque, claws out.' },
    { part: 'Name', label: 'City of Kelowna', words: 'Thin round capitals run straight along the foot of the pin.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'smooth', text: [{ lines: ['JUNIPER', 'LACOMBE', 'ALTA.CAN.'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M10 186C22 180 30 178 36 172C40 160 42 154 48 146C46 136 45 126 46 116C36 112 31 104 31 98C32 90 40 86 48 88C54 72 62 58 72 44C80 30 88 18 102 10C118 2 130 -1 142 0C158 2 168 6 176 14C190 24 200 26 214 30C232 34 246 44 256 60C262 72 264 86 265 104C266 124 266 142 267 158C270 168 276 176 278 188H289Q300 188 300 199V256Q300 267 289 267H11Q0 267 0 256V196Q0 189 10 186Z',
  draw(k) {
    const t = (name) => k.traced(ID, name)
    const paw = 'M8 198C10 188 22 186 34 184C36 172 40 164 46 156C54 160 56 168 58 178C66 180 68 186 66 194C58 202 44 206 30 206C18 206 10 204 8 198Z'
    const paw2 = 'M146 182C156 168 164 158 172 154L198 172C190 184 184 194 184 206C176 214 164 218 150 214C138 212 128 206 126 200C132 192 140 192 146 182Z'
    return [
      k.layer('Ground', k.p(this.cut, BROWN)),
      k.layer('Plaque', k.p('M-4 180H20C24 186 30 194 40 196C70 196 84 184 108 182C126 180 140 182 150 188H186C200 186 220 188 238 190C256 191 268 191 274 188L276 180H304V271H-4Z', SNOW, k.metal, 3),
        k.l('M84 204C98 198 108 196 124 197M56 215C70 215 78 210 92 210C102 210 108 212 118 213M190 206C212 206 230 208 246 216M240 191C248 195 254 198 260 202', BLACK, 2)),
      k.layer('Bear',
        k.p(paw, BROWN, k.metal, 2.5), k.p(paw2, BROWN, k.metal, 2.5),
        k.p(t('light'), LIGHT), k.p(t('dark'), BLACK),
        k.l('M88 104C88 94 98 88 110 90C118 92 122 96 120 104M125 114C132 118 138 124 141 131M204 120C216 124 224 134 223 146C222 160 212 166 202 172C196 176 192 178 190 184M176 154C166 156 156 166 152 178M165 140L168 156', k.metal, 3),
        k.p('M96 100C102 94 112 94 117 101C112 107 102 107 96 104Z', '#b5400f', BLACK, 2.5), k.p('M78 148C82 142 92 142 95 146C92 151 84 153 78 148Z', '#b5400f', BLACK, 2.5)),
      k.layer('Claws', k.l('M12 200L10 208M20 204L18 212M30 206L28 211M42 205L41 210M54 201V206M130 203L126 209M137 208L132 215M146 212L142 219M158 214L157 218M172 211L175 215M182 205L186 208', BLACK, 3.4),
        k.l('M12 197L20 200L30 202L42 201L54 197M130 199L137 204L146 208L158 210L172 207L182 201', k.metal, 2)),
      k.layer('Name', k.text('CITY OF KELOWNA', { x: 149, y: 252, h: 20.500, w: 270, font: 'jost-500', fill: BLACK })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
