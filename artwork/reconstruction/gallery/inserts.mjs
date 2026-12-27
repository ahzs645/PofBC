import { contour } from '../contours.mjs'
import { published } from './native.mjs'

// The originals have multiple page clips for neighbouring advertisements.
// All selected paths use page coordinates. Keep the circular clip that
// cuts the mountain off at the rim of the bear roundel.
function cutout(id, count, grid) {
  return (name, first, last, fit, colours = {}) => published(id, name, {
    count, grid, fit, colours,
    adapt(doc, paths) {
      const root = doc.documentElement
      const selected = paths.slice(first, last + 1)
      for (const path of selected) {
        for (let node = path.parentNode; node !== root; node = node.parentNode) {
          if (node.getAttribute('transform') || node.nodeName === 'defs') throw Error('Check PDF page group in ' + id)
        }
      }
      while (root.firstChild) root.removeChild(root.firstChild)
      if (first === 79) {
        const rim = paths[57].parentNode
        const mountains = selected[0].parentNode
        if (rim.getAttribute('id') !== 'clip_58' || mountains.getAttribute('clip-path') !== 'url(#clip_58)') {
          throw Error('Check bear roundel')
        }
        const defs = doc.createElement('defs')
        defs.appendChild(rim)
        root.appendChild(defs)
        const mask = mountains.cloneNode(false)
        mask.appendChild(selected.shift())
        root.appendChild(mask)
      }
      selected.forEach(node => root.appendChild(node))
    },
  })
}

function centre() {
  const part = cutout('visitor-centre-super-natural-oval-pdf', 82)
  return [
    `<defs><linearGradient id="panel" x2="0" y2="1"><stop offset=".31" stop-color="#2079b3"/><stop offset="1" stop-color="#064882"/></linearGradient></defs>
<rect x="1.6" y="1.6" width="126.8" height="176.8" fill="#fff" stroke="#211f20" stroke-width="3"/>
<rect x="1.6" y="1.6" width="126.8" height="115.8" fill="url(#panel)" stroke="#211f20" stroke-width="3"/>`,
    part('information', 77, 81, [31.37, -1.8, 1.47, 1.45], { '#febe0f': '#ffb31a' }),
    part('visitor', 64, 70, [-23.1, 71.4, .97, 1]),
    part('centre', 71, 76, [22.9, 55.9, 1, 1]),
    part('super-natural', 33, 47, [-184.3, 85.7, 1.84, 1.82]),
    part('province', 4, 32, [-199.8, 82.7, 1.96, 1.95]),
  ].join('\n')
}

function community() {
  const green = cutout('visit-terrace-green-bear-2012', 105, [900, 294])
  const white = cutout('visit-terrace-bear-script-2013', 44, [900, 283])
  const recolour = { '#6d6e71': '#ffffff' }
  return [
    green('visit', 74, 78, [-9.185157, -7.741972, .374469, .371482], recolour),
    green('terrace', 67, 73, [-130.318917, 32.593615, .374187, .372995], recolour),
    green('circle', 79, 84, [133.664119, -4.376819, .375899, .372678], recolour),
    green('bear', 85, 95, [133.664119, -4.376819, .375899, .372678], { '#6d6e71': '#444449' }),
    white('british-columbia', 29, 43, [-175.689872, 54.36196, .412149, .392155]),
  ].join('\n')
}

async function terrace({ drawing: { native } }) {
  const line = (id, select) => contour(native,
    (r,g,b,x,y) => select(x,y) ? (Math.min(r,g,b) - 136) / 112 : 0,
    { id, fill: '#ffffff', corner: .83, tolerance: .7, scale: 3, dust: 65 })
  const script = (x,y) => x > 118 && y < 114
  return [
    await line('visit', script),
    await line('terrace', (x,y) => !script(x,y) && x > 46 && y > 78),
  ].join('\n')
}

export const inserts = {
  'queen-charlotte-visitor-centre-ad-2012': {
    notes: 'The information symbol, Visitor Centre lettering and provincial oval come from the horizontal sign in the same collection.',
    fidelityNote: 'This drawing isolates the vertical sign at the left of the advertisement. The single line of type, blue gradient and proportions follow the 2012 printing.',
    body: centre,
  },
  'visit-terrace-community-signature-2015': {
    notes: 'The white signature combines the green bear and script in the 2012 advertisement with the British Columbia line from the 2013 guide.',
    fidelityNote: 'The circle, bear, script and small type have been positioned separately. The 2015 advertisement on the preceding page shows the same arrangement.',
    body: community,
  },
  'visit-terrace-2015': {
    notes: 'The 2015 guide uses white script above a bold Terrace, with the smaller green bear mark in the upper corner of the same advertisement.',
    fidelityNote: 'The final e touches the right edge of the guide crop. The fine script and the end of the line are approximate. The photograph remains in the original.',
    body: terrace,
  },
}
