const GREY = '#8d9497'

export default {
  id: 'bc-hydro-power-pioneers-2010',
  title: 'BC Hydro Power Pioneers, 20 years',
  place: 'British Columbia',
  topic: 'public',
  listings: ['325671921023'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 100], mm: 17, sizeFrom: 'ruler', ground: GREY, when: '2010',
  blurb: 'Twenty years of BC Hydro’s retirees, on a slim silver bar.',
  about: ['The BC Hydro Power Pioneers, the utility’s retirees, turned twenty in 2010 and marked it with a quiet silver bar.', 'There is no colour at all, only dark letters on soft grey.'],
  details: [
    { part: 'Name', label: 'Power Pioneers', words: 'Power is drawn in outline and Pioneers is solid, so the two words part without a space.' },
    { part: 'Date', label: '20 years in 2010', words: 'The anniversary is spelled out in small letters along the bottom.' }
  ],
  links: [{ label: 'BC Hydro identity', to: { view: 'gallery', logos: 'bc-hydro' } }],
  backing: { boxes: [{ x: 0, y: -0.26, w: 0.6, h: 0.26 }], text: [{ lines: ['MADE IN CANADA'], style: 'raised' }] }, backSeen: true,
  cut: 'M4 0H296Q300 0 300 4V96Q300 100 296 100H4Q0 100 0 96V4Q0 0 4 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, GREY)),
      k.layer('Name',
        k.text('BC HYDRO', { x: 12, y: 33, h: 18, w: 109, align: 'left', font: 'libre-franklin-500', fill: k.struck, stroke: k.struck, strokeWidth: 0.6 }),
        k.text('POWER', { x: 13, y: 68.500, h: 26, w: 108, align: 'left', font: 'libre-franklin-500', fill: GREY, stroke: k.struck, strokeWidth: 3.4 }),
        k.text('PIONEERS', { x: 130, y: 69, h: 27, w: 157, align: 'left', font: 'libre-franklin-500', fill: k.struck, stroke: k.struck, strokeWidth: 1.8 })),
      k.layer('Date', k.text('20 YEARS IN 2010', { x: 149, y: 89.500, h: 12, w: 138, font: 'libre-franklin-500', fill: k.struck, stroke: k.struck, strokeWidth: 0.7 })),
      k.layer('Rim', k.p(k.rect(290, 90, 2, 5, 5), 'none', k.struck, 2), k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
