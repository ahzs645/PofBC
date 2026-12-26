const WOOD = '#d0ad70'
const BURN = '#3a2614'
const SHADE = '#80603a'
const HYDRO = 'public/identity-collected/northern-bc-travel-guides/bc-hydro-for-generations-2012.svg'
const ID = 'bc-hydro-safety-rodeo-2008'

export default {
  id: ID,
  title: 'BC Hydro Safety Rodeo 2008',
  place: 'British Columbia',
  topic: 'public',
  listings: ['325671921010'], lot: true,
  kind: 'plaque',
  size: [246, 300], mm: 22, sizeFrom: 'ruler', ground: WOOD, when: '2008',
  blurb: 'A bucket truck and four traffic cones, burned into a chip of real wood.',
  about: [
    'BC Hydro’s 2008 Safety Rodeo put a line truck among the cones, and so does its pin.',
    'It is a thin piece of wood with the picture burned in, down to the grille and the lights on the roof of the cab.'
  ],
  details: [
    { part: 'Truck', label: 'The bucket truck', words: 'The boom lies folded forward over the cab, with the crew’s bucket at the back.' },
    { part: 'Safety Rodeo', label: '2008 Safety Rodeo', words: 'The tallest cone stands right in the middle of the words.' },
    { part: 'BC Hydro', label: 'BC Hydro, for generations', words: 'The company’s name, mark and slogan fill the foot of the pin.' }
  ],
  uses: [HYDRO],
  links: [],
  backColor: WOOD, backSeen: true,
  cut: 'M0 0H246V300H0Z',
  draw(k) {
    const grain = Array.from({ length: 22 }, (_, i) => `M${6 + i * 11.2 + 3 * Math.sin(i * 2.3)} 0Q${8 + i * 11.2 - 3 * Math.cos(i)} 150 ${6 + i * 11.2 + 4 * Math.sin(i)} 300`).map((d) => d.replace(/\d+\.\d+/g, (n) => (+n).toFixed(1)))
    const word = { font: 'arimo-700', fill: BURN }
    return [
      k.layer('Ground', k.p(k.rect(246, 300), WOOD)),
      k.layer('Grain', k.l(grain.filter((_, i) => i % 2).join(''), '#c39c5c', 1.600), k.l(grain.filter((_, i) => i % 2 === 0).join(''), '#dabb82', 2.400)),
      k.layer('Truck', k.p(k.traced(ID, 'shade'), SHADE), k.p(k.traced(ID, 'burn'), BURN)),
      k.layer('Safety Rodeo', k.text('2008 SAFETY', { x: 9, y: 198, h: 14.500, w: 118, align: 'left', ...word }), k.text('RODEO', { x: 169, y: 198, h: 14.500, w: 62, align: 'left', ...word })),
      k.layer('BC Hydro',
        k.reuse(HYDRO, { crop: [22.579, 40.925, 78.019, 14.2], x: 13, y: 222, w: 205, h: 38, all: BURN }),
        k.text('FOR GENERATIONS', { x: 120, y: 284, h: 16.500, w: 208, ...word }))
    ]
  }
}
