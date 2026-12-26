const ID = 'surrey-city-of-parks'
const CREAM = '#f7eedb'
const DARK = '#2f2a1e'
const GREEN = '#1c7a52'
const YELLOW = '#edb91b'
const BLUE = '#4b9ac4'

export default {
  id: ID,
  title: 'Surrey, City of Parks', place: 'Surrey', topic: 'towns',
  listings: ['357513180658'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [215, 300], mm: 18.500, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Surrey’s coat of arms above the name it gave itself, the City of Parks.',
  about: [
    'Surrey calls itself the City of Parks, and this small upright pin puts the phrase right under the city’s name in green Roman capitals.',
    'The full coat of arms stands above. A beaver crosses the middle of a green shield between two wavy white bands, a golden animal rears up on either side, and the ribbon reads “Progressio per diversitatem”, progress through diversity.'
  ],
  details: [
    { part: 'Shield', label: 'The shield', words: 'Five small stars line the top of the shield, with the beaver below them and the Peace Arch in the point.' },
    { part: 'Motto', label: 'The motto', words: 'The three Latin words are split over three folds of a yellow ribbon.' },
    { part: 'Name', label: 'Surrey, City of Parks', words: 'Two thin green rules hold the slogan in place.' }
  ],
  links: [{ label: 'Surrey identity', to: { view: 'gallery', logos: 'collected-municipality-surrey' } }, { label: 'Flag of Surrey', to: { view: 'flags', flag: 'commons-flag-of-surrey-canada' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M5 0H210Q215 0 215 5V295Q215 300 210 300H5Q0 300 0 295V5Q0 0 5 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const motto = { font: 'arimo-700', fill: DARK }
    const roman = { font: 'eb-garamond-400', fill: GREEN, stroke: GREEN, strokeWidth: 0.9 }
    const star = (x) => k.p(k.star(x, 97, 3.800, 1.500, 6), DARK)
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Arms', t('lines', DARK), t('green', GREEN), k.p('M80 143H140L134 157L140 168L123 170.500L118.500 181H103L100 171L78 168.500L84 157Z', BLUE, DARK, 1.300), k.l('M110 168V181', DARK, 1.300), k.e(108.800, 176.500, 2, 2.800, CREAM), t('yellow', YELLOW),
        k.p('M86 56L96 52L115 49.500L122 52L120 64L119.500 81L117 88L107 92.500L102.500 90L103.500 82L98 72L91 66L84 62.500Z', BLUE, DARK, 1.500), k.l('M85 63Q104 64 114 50M120 53Q112 57 109 63Q113 62 117 58M97 71Q110 70 119 65M104 83Q113 82 119.500 76M106 90Q112 83 119 82', DARK, 1.200),
        k.c(56, 93, 7.500, YELLOW, DARK, 1.500), k.l('M52 88Q56 92 52 99M60 88Q56 92 60 99M56 89V98', DARK, 1.200), k.c(163, 94, 7.500, YELLOW, DARK, 1.500), k.c(163, 94, 4, 'none', DARK, 1.300)),
      k.layer('Shield', k.p('M79 89.500H141.500V138C140 153 125 164 110 169.500C95 164 81 153 79.500 138Z', GREEN, DARK, 1.800), [83.500, 96.500, 109, 121.500, 134.500].map(star),
        [109, 138].map((y) => k.p(`M80 ${y - 2.500}q5-1.500 10 0t10 0t10 0t10 0t10 0t11 0v5.500q-5 1.500-11 0t-10 0t-10 0t-10 0t-10 0t-10 0Z`, CREAM, DARK, 1.100)),
        k.p('M90 121Q92 116.500 97 118Q105 115.500 113 117.500Q119 119 120 124Q126 122.500 131 126Q133 129 129 129.500L120 128.500L117 130H93.500Q91 129 95 126.500Q89 125 90 121Z', YELLOW, DARK, 1.100), k.l('M103 129L104 125M109 129.500L110 125.500M119.500 124L118 128', DARK, 1),
        k.p('M101 162V159L104 157L105 147L109 143.500L113 147L114 157L117 159V162H111.500V153Q109 150 106.500 153V162Z', DARK)),
      k.layer('Motto', k.pathText('PROGRESSIO', { along: 'M49 187Q66 176 91 177', h: 5.600, w: 43, ...motto }), k.text('PER', { x: 110.500, y: 189.500, h: 5.600, w: 18, ...motto }), k.pathText('DIVERSITATEM', { along: 'M124 177Q152 177 174 187', h: 5.600, w: 50, ...motto })),
      k.layer('Name', k.text('SURREY', { x: 108.500, y: 245, h: 34.500, w: 173, ...roman }), k.text('CITY OF PARKS', { x: 109, y: 272.500, h: 16, w: 173, ...roman }), k.l('M21.500 250.500H195.500M21.500 276.700H195.500', GREEN, 2.300)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
