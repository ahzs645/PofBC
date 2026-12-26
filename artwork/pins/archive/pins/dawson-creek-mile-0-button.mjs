const [BLACK, WHITE] = ['#262325', '#eceae0']

export default {
  id: 'dawson-creek-mile-0-button',
  title: 'Mile 0 of the Alaska Highway',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['124041702153'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: BLACK,
  blurb: 'Dawson Creek’s Mile 0 post in black and white, mileages and all.',
  about: ['The Alaska Highway starts at Dawson Creek, and the Mile 0 post there is the town’s best known landmark.', 'The button gives it the whole face. The board at the top still counts the miles to Fort St. John, Fort Nelson, Whitehorse and Fairbanks.'],
  details: [
    { part: 'Mileage board', label: 'The mileage board', words: 'Fort St. John is 48 miles away, Fort Nelson 300, Whitehorse 918 and Fairbanks 1523.' },
    { part: 'Post', label: 'The Mile 0 post', words: 'The letters of Alaska Hi-Way run down the white post one at a time.' },
    { part: 'Base', label: 'The base', words: 'The post rises from a low stand marked Canada.' },
    { part: 'Name', label: 'Dawson Creek B.C.', words: 'Fat, friendly letters curve along the bottom.' }
  ],
  links: [
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } },
    { label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } },
    { label: 'Flag of the City of Dawson Creek', to: { view: 'flags', flag: 'cha-1370-flag-2' } }
  ],
  draw(k) {
    const small = (words, x, y, h, more) => k.text(words, { x, y, h, font: 'archivo-black-400', fill: BLACK, ...more })
    const towns = [['FT. ST. JOHN', '48'], ['FT. NELSON', '300'], ['WHITEHORSE', '918'], ['FAIRBANKS', '1523']]
    const column = 'ALASKA HI-WAY'.split('')
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), BLACK)),
      k.layer('Post', k.move(3, 0, [k.p('M139 58H160L166 210H168V221H138V210H140Z', WHITE), small('MILE', 150, 81, 4.600, { w: 16 }), small('1', 150, 73.500, 4),
        k.c(150, 90, 4, 'none', BLACK, 1.600), column.map((letter, i) => letter === ' ' ? '' : small(letter, 151, 104 + i * 5.700, letter === '-' ? 5 : 4.400)),
        k.l('M141 176H151M154 176H164', BLACK, 1), k.l('M142 217.500H166', BLACK, 1.200).replace('/>', ' stroke-dasharray="3 1.500" stroke-linecap="butt"/>')].flat().join(''))),
      k.layer('Mileage board', k.p('M130 21H173V29.500H184V61.500H121V29.500H130Z', WHITE), small('DAWSON CREEK', 151.500, 28.300, 4.800, { w: 38 }),
        towns.map(([town, miles], i) => small(town, 125, 36.800 + i * 7, 4.800, { align: 'left', w: [34, 32, 35, 32][i] }) + small(miles, 180, 36.800 + i * 7, 4.800, { align: 'right' }))),
      k.layer('Base', k.p('M107 223H200V243H195V228H193V243H130V228H112V243H107Z', WHITE), k.l('M121 219V243M192 219V243M178 219V225', WHITE, 3.200), k.p('M115 211H126V215H123L122 219H120L119 215H115ZM173 211H183V215H180L179.500 219H177.500L176.500 215H173ZM187 211H197V215H194L193 219H191L190 215H187Z', WHITE),
        k.l('M138 226H166', BLACK, 0.900), k.text('Canada', { x: 157, y: 239, h: 8.500, w: 36, font: 'libre-baskerville-400i', fill: BLACK, stroke: BLACK, strokeWidth: 0.3 })),
      k.layer('Name', k.arcText('DAWSON CREEK B.C.', { cx: 150, cy: 150, r: 138.500, h: 26, at: 179, inside: true, span: 178, font: 'caprasimo-400', fill: WHITE }))
    ]
  }
}
