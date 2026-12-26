const GREEN = '#0d6a45'

export default {
  id: 'chilliwack-green-heart',
  title: 'Chilliwack’s green heart',
  place: 'Chilliwack',
  topic: 'towns',
  listings: ['296872246580'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 238], mm: 13, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A plain green heart with the city’s name across it.',
  about: ['Chilliwack called itself “The Green Heart of B.C.”, and this little pin turns the slogan into its shape.', 'One deep green enamel fills the heart, with nothing on it but the name in gold.'],
  details: [
    { part: 'Name', label: 'Chilliwack', words: 'The name is in small rounded capitals, set wide apart across the middle of the heart.' }
  ],
  links: [{ label: 'Chilliwack identity', to: { view: 'gallery', logos: 'collected-municipality-chilliwack' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M150 42C138 18 110 0 80 0C34 0 0 38 0 86C0 122 12 146 36 163C62 182 96 193 118 209C134 220 144 230 150 238C156 230 166 220 182 209C204 193 238 182 264 163C288 146 300 122 300 86C300 38 266 0 220 0C190 0 162 18 150 42Z',
  draw(k) {
    const cut = this.cut
    return [
      k.layer('Ground', k.p(cut, GREEN)),
      k.layer('Name', k.text('CHILLIWACK', { x: 150, y: 114, h: 25, w: 236, track: 0.22, font: 'nunito-900', fill: k.metal })),
      k.layer('Rim', k.p(cut, 'none', k.metal, 15))
    ]
  }
}
