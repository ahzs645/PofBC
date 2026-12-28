import { reconstructed, published } from './native.mjs'

// The retail header uses the same bottle profile but the openings and
// terminals of the B and C differ from both 2019 official-mark notices.
function bottle() {
  const neck = published('source-expanded-sub-bcliquor-website-logo', 'bottle', {
    count: 9, select: i => i === 0, colours: { '#ea0029': '#303030', '#ffffff': '#303030' },
    grid: [4968, 1080], fit: [-167.82945, -176.08566, 1.012054, 1.001253, -.0094, .011397],
    adapt(doc, paths) {
      const root = doc.documentElement, group = paths[0].parentNode
      const l = group.getElementsByTagName('polygon')[0]
      if (!l) throw Error('Check the L beside the bottle')
      const view = doc.createElement('g')
      view.appendChild(paths[0])
      const initial = doc.createElement('path')
      initial.setAttribute('d', 'M' + l.getAttribute('points') + 'Z')
      initial.setAttribute('fill', '#303030')
      view.appendChild(initial)
      while (root.lastChild) root.removeChild(root.lastChild)
      root.appendChild(view)
    },
  })
  return neck + `
<g id="bc" fill="#303030" transform="matrix(1 .009 -.006 1 3 -1)">
<path d="M27 456H111C187 456 203 531 166 565C230 588 223 714 115 714H27ZM83 502V554H102C141 554 138 502 102 502ZM83 600V668H110C160 668 161 600 107 600Z"/>
<path d="M440 467L429 520C356 488 294 523 294 587C294 652 344 680 431 654L425 708C304 748 230 681 230 589C230 486 319 428 440 467Z"/>
</g>`
}

const society = (name, from, end, fit, ink) => reconstructed('nechako-kitamaat-website-rebuilt', name, {
  count: 44, select: i => i >= from && i < end, grid: [900, 388], fit,
  colours: { '#fff7db': '#fff7da', '#fce587': '#fbd849' },
  adapt(doc, paths) {
    for (const id of ['initials', 'society-name']) doc.getElementById(id).setAttribute('fill', ink)
    const details = doc.getElementById('gold-details')
    if (from) details.parentNode.removeChild(details)
    else details.setAttribute('fill', '#fbe079')
    for (const p of paths) p.removeAttribute('aria-label')
  },
})

function nkdf() {
  return [
    society('sun-and-initials', 0, 6, [-.7585, -.2107, .504535, .501948], '#09897f'),
    society('nechako-kitamaat', 6, 22, [-3.945, -36.805, .659713, .617977], '#1c8177'),
    society('development-fund-society', 22, 44, [-253.473, -9.263, .659155, .637487], '#1c8177'),
  ].join('\n')
}

export const fundAndStores = {
  'liquor-bcl-bottle-2019': {
    notes: 'The bottle and L follow the BC Liquor Stores header. The B and C follow the black official-mark notice.',
    fidelityNote: 'The 2019 notice has a smaller upper counter in the B and nearly upright ends on the C. The slight slant follows the filed image.',
    body: bottle,
  },
  'nkdf-1999-stacked-colour': {
    notes: 'The graduated sunrise, initials, three dots and lettering share the website reconstruction’s paths.',
    fidelityNote: 'The annual report places the name on two lines in teal. The precise tint of the rays and the small italic strokes remain approximate.',
    body: nkdf,
  },
}
