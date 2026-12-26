const WHITE = '#f4f2ec'
const NAVY = '#1b2275'
const DEEP = '#0d49ad'
const MID = '#0c66bd'
const LIGHT = '#2a93cc'
const ID = 'expo-86-ontario-pavilion'

export default {
  id: ID,
  title: 'Ontario Pavilion, Expo 86', place: 'Vancouver', topic: 'expo-pne',
  listings: ['375466847075'],
  kind: 'square', size: [300, 300], mm: 51, sizeFrom: 'usual', ground: WHITE, when: '1986',
  cut: 'M10 0H290Q300 0 300 10V290Q300 300 290 300H10Q0 300 0 290V10Q0 0 10 0Z',
  blurb: 'A ribbon in three blues folds into a triangle round Ontario’s trillium.',
  about: [
    'Ontario came to Expo 86 with one of the fair’s provincial pavilions, and this square button carried its sign.',
    'A striped ribbon folds back on itself to make a triangle. In the opening sits a trillium, the province’s flower, cut down to three bold petals.'
  ],
  details: [
    { part: 'Ribbon', label: 'The folded ribbon', words: 'Three stripes of blue run through every fold, light on the inside of one turn and dark on the inside of the next.' },
    { part: 'Trillium', label: 'The trillium', words: 'Three white petals swirl in a navy triangle at the centre.' },
    { part: 'Name', label: 'Ontario Pavilion, Expo 86', words: 'Tall, fine-serifed capitals stand above and below the emblem.' }
  ],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  draw(k) {
    const t = (name) => k.p(k.traced(ID, name), NAVY)
    const edge = (d, fill) => k.p(d, fill, NAVY, 0.8)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Ribbon',
        // The left arm, then the right arm across its foot, then the top bar.
        edge('M75 113L48.500 159Q44.500 167 48 175L87 241Q92.500 249.500 101 249.500H112L131 209L97 141Z', LIGHT),
        edge('M75 113L56 146Q56 157 60 164L108.500 246L131 209L97 141Z', MID),
        edge('M76 112L67 128Q66 138 71 146L119.500 227L131 209L88 134L77 114Z', DEEP),
        edge('M101 249.500H164Q172 249.500 176 242L214 178Q219 165 226 159.500L162 160Q155 160 151 167L108.500 246Q105 249.500 101 249.500Z', DEEP),
        edge('M101 249.500H141Q149 249.500 154 242L190 180Q196 164 202 160H162Q155 160 151 167L108.500 246Z', MID),
        edge('M101 249.500H123Q129 249.500 133 242L170 179Q177 163 183 160H162Q155 160 151 167L108.500 246Z', LIGHT),
        edge('M92 100Q82 100 78 110Q76 116 79 121L100 155H218Q226 155 230 148L258.500 95.500L250 99.500Z', DEEP),
        edge('M79 119.500L100 155H218Q226 155 230 148L247 117.500Q244 118.500 238 118.500H79Z', MID),
        edge('M88.500 137.200L100 155H218Q226 155 230 148L236 136Q234 137 228 137.200Z', LIGHT)),
      k.layer('Trillium', t('trillium')),
      k.layer('Name', t('ontario'), t('pavilion'), t('expo'))
    ]
  }
}
