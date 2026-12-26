const ID = 'bulkley-nechako-regional-district'
const [BLUE, ORANGE, GREEN, SALMON, WHITE] = ['#0d4685', '#e0500f', '#2c8a1c', '#dc7038', '#eef0f2']

/** Rings round the sun, kept inside the seal and above the mountains, wider the further out they are. */
function rays() {
  const [sx, sy] = [122, 102]
  const inside = (x, y) => {
    if (Math.hypot(x - 150, y - 150) > 112) return false
    return x < 122 ? y < 134 : y < (x < 185 ? 126 + (x - 165) * 1.2 : 150 + Math.max(0, x - 215) * 0.33)
  }
  let r = 53
  let out = []
  for (let i = 0; i < 13; i++) {
    const wide = [2.6, 2.6, 2.8, 3, 3.4, 3.8, 4.6, 5.6, 7, 8.4, 9.6, 9.6, 9][i]
    r += wide / 2
    const at = (a) => [sx + r * Math.sin(a), sy - r * Math.cos(a)]
    let from = null
    for (let n = -180; n <= 181; n++) {
      const a = n * Math.PI / 180
      const ok = n < 181 && inside(...at(a))
      if (ok && from === null) from = a
      if (!ok && from !== null) {
        const end = a - Math.PI / 180
        if (end - from > 0.12) out.push({ d: `M${at(from).map((v) => v.toFixed(1)).join(' ')}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${at(end).map((v) => v.toFixed(1)).join(' ')}`, wide })
        from = null
      }
    }
    r += wide / 2 + 2.6
  }
  return out
}

export default {
  id: ID,
  title: 'Regional District of Bulkley-Nechako seal',
  place: 'Bulkley-Nechako',
  topic: 'north',
  listings: ['157299341607'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 19, sizeFrom: 'ruler', ground: '#c3c8cc',
  blurb: 'The regional district’s seal in colour: geese, a sun, blue mountains and a leaping fish.',
  about: ['The Regional District of Bulkley-Nechako put its whole landscape on one small round pin.', 'Geese cross an orange sun whose rings spread over the sky. Below them stand a blue mountain and a green shore, and a fish leaps right out of the picture so that its tail breaks into the lettering.'],
  details: [
    { part: 'Sun and geese', label: 'Sun and geese', words: 'White geese fly across the sun, their necks picked out in bright metal.' },
    { part: 'Rays', label: 'The sky', words: 'The sky is made of rings that widen as they leave the sun.' },
    { part: 'Mountains', label: 'The mountains', words: 'The slope falls away in a cliff, with a second blue ridge behind it.' },
    { part: 'Fish', label: 'The fish', words: 'The fish curls up from between the two names around the edge.' }
  ],
  links: [
    { label: 'Regional District of Bulkley-Nechako identity', to: { view: 'gallery', logos: 'collected-regional-district-bulkley-nechako' } },
    { label: 'Visit Bulkley-Nechako identity', to: { view: 'gallery', logos: 'collected-visit-bulkley-nechako' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const part = (name, colour, ...line) => k.p(k.traced(ID, name), colour, ...line)
    const words = { cx: 150, cy: 150, font: 'young-serif-400', fill: BLUE, stroke: BLUE, strokeWidth: 1 }
    return [
      k.layer('Ground', k.c(150, 150, 150, k.metal)),
      k.layer('Rays', rays().map(({ d, wide }) => `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="${wide}" stroke-linecap="butt"/>`)),
      k.layer('Sun and geese', k.c(122, 102, 48.5, ORANGE),
        part('birds', WHITE, k.metal, 3), part('necks', k.metal, k.metal, 1)),
      k.layer('Mountains', part('mountain', BLUE, k.metal, 5), part('mountain', BLUE), part('snow', k.metal), part('islands', BLUE)),
      k.layer('Shore', part('green', GREEN)),
      k.layer('Fish', part('fish', SALMON, k.metal, 5), part('fish', SALMON), part('scales', k.metal), k.c(94, 210, 1.8, k.metal)),
      k.layer('Name', k.arcText('REGIONAL', { ...words, r: 118, h: 20, at: -33, span: 78 }), k.arcText('DISTRICT', { ...words, r: 118, h: 20, at: 53, span: 65 }),
        k.arcText('of', { ...words, r: 136, h: 19, at: 263, inside: true }), k.arcText('Bulkley', { ...words, r: 136, h: 19, at: 218, inside: true, span: 54 }),
        k.arcText('Nechako', { ...words, r: 136, h: 19, at: 134, inside: true, span: 61 })),
      k.layer('Rim', k.c(150, 150, 150, 'none', k.metal, 7))
    ]
  }
}
