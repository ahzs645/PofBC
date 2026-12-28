import { contour } from '../contours.mjs'
import { published } from './native.mjs'

async function wave({ drawing: { native } }) {
  const top = '#5191ce', lower = '#004781'
  const line = (id, a, b, ink, divisor) => contour(native,
    (r, g, blue, x, y) => x > 149 && y > a && y < b ? (255 - r) / divisor : 0,
    { id, scale: 7, corner: .83, fill: ink, tolerance: .62 })
  return [
    `<path id="sky" fill="${top}" d="M0 78.6V43Q0 36.3 7 36.3H137Q144 36.3 144 43V97C144 109 121 112 104 103C78 89 58 73.4 29 73.4Q12 73.4 0 78.6Z"/>`,
    `<path id="water" fill="${lower}" d="M0 115C9 99 23 90.5 41 90.5C79 90.5 100 119.5 144 120V135Q144 142.6 136 142.6H7Q0 142.6 0 135Z"/>`,
    await line('tourism', 31, 69, top, 170),
    await line('vancouver', 69, 108, lower, 245),
    await line('island', 108, 148, lower, 245),
  ].join('\n')
}

async function initials({ drawing: { native } }) {
  const ink = '#042c36'
  const waves = Array.from({ length: 4 }, (_, i) => {
    const y = +(4.2 + i * 8.36).toFixed(2)
    return `<path d="M0 ${y}q8.3 4.2 16.6 0${'q8.3 4.2 16.6 0'.repeat(3)}q${1.65 + 1.15 * i} 1 ${3.4 + 2.25 * i} 1.6"/>`
  })
  const stems = Array.from({ length: 4 }, (_, i) => {
    const a = +(29.15 + 8.29 * i).toFixed(2), b = +(182.04 + 8.27 * i).toFixed(2)
    return `<path d="M${a} 30V120M${b} 2V120"/>`
  })
  const arms = [
    'M69.2 2.1L93.4 99.7C100.1 126.2 139.1 126.2 146.1 99.7L170.5 2.1',
    'M77.45 2.1L100.9 96.9C105.75 118 133.8 118 138.9 96.9L162.1 2.1',
    'M85.8 2.1L108.8 95.3C112 106.8 127.5 106.8 130.7 95.3L153.8 2.1',
    'M94.3 2.1L116.95 93.4Q119.65 98 122.3 93.4L145.45 2.1',
  ]
  const type = await contour(native, (r,g,b,x,y,a) => x >= 228 ? a / 255 : 0,
    { id: 'island-name', scale: 7, corner: .8, tolerance: .67, fill: ink })
  return `<g fill="none" stroke="${ink}" stroke-width="4.12" id="tvi">
${waves.join('\n')}
${stems.join('\n')}
${arms.map(d => '<path d="' + d + '"/>').join('\n')}
</g>\n${type}`
}

function compass() {
  // The two signatures share the compass. The letterforms around it differ.
  const needle = published('destination-vancouver-wordmark', 'compass', {
    count: 9, select: i => [0, 1, 5].includes(i),
    colours: { '#079ea5': '#e5d003' },
    adapt(doc, paths) {
      const root = doc.documentElement
      const letters = Array.from(doc.getElementsByTagName('polygon'))
      if (letters.length !== 12) throw Error('Check Vancouver wordmark')
      letters.forEach(p => p.parentNode.removeChild(p))
      root.appendChild(paths[0])
      root.appendChild(paths[1])
      root.appendChild(paths[5])
      root.removeChild(root.getElementsByTagName('g')[0])
      for (const [i, x, y, sx, sy] of [
        [0, -1295.028617, 1.021918, 2.285739, 2.30269],
        [1, -1361.709276, 25.79752, 2.382426, 2.377901],
        [5, -1295.558899, 63.616886, 2.286551, 2.303875],
      ]) {
        paths[i].removeAttribute('id')
        paths[i].setAttribute('transform', `translate(${x} ${y}) scale(${sx} ${sy}) translate(.162162 0) scale(7.89189189)`)
      }
    },
  })
  return `${needle}
<g id="van-cou-ver" fill="#030303">
<path id="v" d="M0 1.3H40L94.8 138L149.5 1.3H189.8L113.4 190.5C106.7 206.8 82.7 206.8 76 190.5Z"/>
<path id="n" d="M440.8 202.2V1.3H467.4L574.3 132V1.3H612.9V185C612.9 201.8 593 208.7 581.4 196.6L479.8 71.4V202.2Z"/>
<path id="c" d="M164.7 280.2L144.2 310.3C102 283.5 38.6 302.8 38.6 366.7C38.6 424.6 103.4 457.4 153.7 418.3L175.2 447.2C104.4 501.6 0 454.7 0 366.7C0 281 94 237.8 164.7 280.2Z"/>
<path id="u" d="M440.8 266.3H480V383.1C480 453.5 574.3 453.5 574.3 383.1V266.3H612.9V384.4C612.9 498.1 440.8 498.1 440.8 384.4Z"/>
<path id="e" d="M441.9 531H579.7V565.9H480.9V612.5H568.7V647.3H480.9V697.5H579.7V732.1H441.9Z"/>
<path id="r" d="M643.9 732.1V531H711C762 531 784.6 552.8 784.6 585.8Q784.6 625 749.1 638L800 732.1H754.5L710 647.3H683.1V732.1ZM683.1 566V612.5H710Q745.3 612.5 745.3 589Q745.3 566 710 566Z"/>
</g>`
}

export const island = {
  'tvi-wave-2017': {
    notes: 'A white channel separates the two blue fields. The upper wave sits behind the lighter first line of type.',
    fidelityNote: 'The two curves and rounded corners follow the printed wave. The three lines of lettering retain their separate baselines.', body: wave,
  },
  'tourism-vancouver-island-signature': {
    notes: 'Four parallel strokes form each of the TVI initials. The wavy crossbar joins the outside stroke of the V.',
    fidelityNote: 'The repeating curves and line weight are fitted to the published image. The name has a lighter first line.', body: initials,
  },
  'tourism-vancouver-compass': {
    notes: 'The two chevrons and ring use Destination Vancouver’s published compass paths, spaced and coloured for this nine-letter square.',
    fidelityNote: 'The broad V, rounded N and shorter middle arm of the E follow the printed Tourism Vancouver mark. The two names have different lettering.', body: compass,
  },
}
