import { reconstructed } from './native.mjs'

// The printing dots are a distinct layer, so the unshaded monogram remains
// editable underneath. Positions are on the 442 × 455 newsletter crop.
// A pair of dots per tile covers 39% of the open paper, matching the lower crescent.
const shade = `<defs>
  <pattern id="screen" patternUnits="userSpaceOnUse" width="7.7" height="7.7">
    <circle cx="1.925" cy="1.925" r="1.92" fill="#171515"/>
    <circle cx="5.775" cy="5.775" r="1.92" fill="#171515"/>
  </pattern>
</defs>
<path id="shading" fill="url(#screen)" d="M192 92 216 70 239 93Q217 86 192 92ZM82 208 61 230 83 252Q80 230 82 208ZM357 204 380 228 358 252Q360 226 357 204ZM197 365 219 385 240 365Q220 369 197 365Z
 M143 148Q217 86 294 147L267 143Q215 126 166 146Z
 M104 232Q104 209 118 185L122 278Q105 255 104 232Z
 M173 211Q172 200 178 191Q188 220 173 236Z
 M193 161 211 154 211 176Z
 M184 269Q200 266 213 253L215 299Q195 295 184 269Z
 M144 311Q218 339 292 310Q221 377 144 311Z
 M253 166L263 166 278 187 289 187 286 166 309 169Q358 235 307 291L280 293 283 246 289 246 291 253 312 250 310 208 293 208 287 215 254 216Z"/>`

// Positions taken from the three baselines of the Cariboo masthead.
// The letters themselves are the gallery's BC Railway dogwood outlines.
const lines = [
  [10.7, .453, [201, 263, 325, 344, 406, 425, 485], [.477, .478, .477, .501, .48, .474, .465]],
  [70.3, .45, [201, 262, 327, 376, 440, 524, 587, 605], [.456, .46, .464, .454, .477, .46, .46, .452]],
  [129.6, .457, [201, 261, 335, 355, 390, 472, 520], [.475, .46, .456, .46, .467, .463, .458]],
]

function masthead() {
  return reconstructed('bcr-dogwood-white', 'dogwood', {
    count: 47,
    adapt(doc, paths) {
      const get = id => doc.getElementById(id)
      get('dogwood-emblem').setAttribute('transform', 'translate(13 11.3) scale(.165 .164)')
      get('gold-disc').setAttribute('fill', '#151515')
      get('leaves').setAttribute('fill', '#fff')
      get('leaves').setAttribute('stroke-width', '18')
      get('white-petals').setAttribute('stroke', '#fff')
      get('white-petals').setAttribute('stroke-width', '38')
      get('gold-stamens').setAttribute('stroke', '#262626')
      get('gold-stamens').setAttribute('stroke-width', '2')
      get('flower-center').setAttribute('fill', '#141414')
      get('wordmark').setAttribute('transform', 'translate(0 0)')
      get('wordmark').setAttribute('fill', '#141414')
      let index = 25
      for (const [y, sy, left, width] of lines) {
        paths[index].parentNode.removeAttribute('transform')
        for (const [i, x] of left.entries()) {
          paths[index++].setAttribute('transform', `translate(${x} ${y}) scale(${width[i]} ${sy})`)
        }
      }
    },
  })
}

export const cariboo = {
  'cariboo-pge-square-diamond-shaded-1935': {
    notes: 'The diamond, four corners, circle and initials use the gallery’s unshaded PGE monogram. A separate halftone follows the shaded regions in Cariboo, issue 3, page 6.',
    fidelityNote: 'The printing screen and narrow white gaps are approximate. This reconstruction records the black printing. The reported paint colours cannot be read from this scan.',
    body: () => reconstructed('pge-square-diamond-unshaded-c1934-rebuilt', 'pge', {
      grid: [540, 541], count: 3, fit: [8.434, 22.453, .774896, .770133, .005744, -.007119],
    }) + shade,
  },
  'cariboo-bcr-dogwood-stacked-wordmark-masthead-1991': {
    notes: 'The gallery’s five-petal dogwood and 22 drawn letters are used here with the spacing of the Cariboo masthead. The one-ink printing has open leaves, a dark centre and a black disc.',
    fidelityNote: 'The petal tips, leaf veins and fine lines around the centre are uncertain in this newsletter impression. The colour reconstruction is kept separately.',
    body: masthead,
  },
}
