const [BLUE, PALE, BLACK] = ['#2a62a8', '#3f8cc4', '#15130f']

/** Half a sun standing on a line: points at `outer`, valleys at `inner`, one every `step` degrees. */
const halfSun = (cx, y, outer, inner, step) => {
  const at = (deg, r) => `${(cx + r * Math.sin(deg * Math.PI / 180)).toFixed(1)} ${(y - r * Math.cos(deg * Math.PI / 180)).toFixed(1)}`
  const points = []
  for (let deg = -90; deg <= 90; deg += step) points.push(at(deg, inner), ...(deg < 90 ? [at(deg + step / 2, outer)] : []))
  return `M${points.join('L')}Z`
}

export default {
  id: 'dawson-creek-district-hospital',
  title: 'Dawson Creek and District Hospital',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['296872248387'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [186, 300], mm: 18, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A golden sunrise over the name of Dawson Creek’s hospital.',
  about: ['This arched pin belonged to the Dawson Creek and District Health Care Society, which ran the hospital.', 'The sun comes up behind the name, and the lowest band is left as plain polished metal with one word on it: Hospital.'],
  details: [
    { part: 'Sunrise', label: 'The sunrise', words: 'Pointed gold rays spread from a pale blue half circle, under a blue sky that fills the arch.' },
    { part: 'Name', label: 'Dawson Creek and District', words: 'The name stands in broad gold letters on black.' },
    { part: 'Society', label: 'Health Care Society', words: 'The society has its own blue band, in lighter lettering.' },
    { part: 'Hospital', label: 'Hospital', words: 'The last word is black on bare gold.' }
  ],
  links: [
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } },
    { label: 'Northern Health identity', to: { view: 'gallery', logos: 'collected-northern-health' } }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 93A93 93 0 0 1 186 93V300H0Z',
  draw(k) {
    const broad = (words, y, h, x, w) => k.text(words, { x, y, h, w, font: 'nunito-900', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Sky', k.p('M0 90A93 93 0 0 1 186 90Z', BLUE)),
      k.layer('Sunrise', k.p(halfSun(95.500, 86.500, 67, 45, 15), k.metal), k.p(halfSun(95.500, 86.500, 32, 23, 12), PALE), k.p(k.rect(186, 4, 0, 0, 85.500), k.metal)),
      k.layer('Name', broad('DAWSON', 114, 20, 95, 158), broad('CREEK', 140, 20, 95, 102), broad('AN', 162, 14, 83, 36), broad('d', 162, 17.500, 112, 13), broad('DISTRICT', 187, 20, 94, 158)),
      k.layer('Society', k.p(k.rect(186, 39, 0, 0, 191), k.metal), k.p(k.rect(186, 35.500, 0, 0, 193.500), BLUE),
        ...[['HEALTH CARE', 210, 94, 144], ['SOCIETY', 227, 92, 85]].map(([words, y, x, w]) => k.text(words, { x, y, h: 13.500, w, font: 'poppins-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 }))),
      k.layer('Hospital', k.p(k.rect(186, 71, 0, 0, 229), k.metal), k.text('HOSPITAL', { x: 93, y: 255, h: 14.500, w: 101, font: 'nunito-900', fill: BLACK, stroke: BLACK, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
