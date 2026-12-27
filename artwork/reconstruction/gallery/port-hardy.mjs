import { anniversary } from './hardy-anniversary.mjs'
import svgpath from 'svgpath'
import { contour } from '../contours.mjs'
import { published } from './native.mjs'

// The district's website uses one 36-part monochrome path. Keep counters
// with their outlines. The wave and the four coloured marks on the fish
// need different transforms from the bear, lettering and tree.
const source = 'source-recovered-municipal-port-hardy-website-monochrome-logo'
const pieces = {
  salmon: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 20, 21, 22],
  markings: [15, 16, 18, 19],
  bear: [14], tree: [24], wave: [10], sun: [35],
  port: [30, 31, 32, 33, 34], hardy: [23, 25, 26, 27, 28, 29, 17],
}
if (new Set(Object.values(pieces).flat()).size !== 36) throw Error('Check the district signature')

function piece(id, fit, fill, name = id) {
  return published(source, name, {
    grid: [861, 602], count: 1, fit,
    adapt(doc, [path]) {
      const paths = svgpath(path.getAttribute('d')).abs().unshort().unarc().round(5).toString().split(/(?=M)/)
      if (paths.length !== 36) throw Error('Check Port Hardy parts')
      path.setAttribute('d', (pieces[id] ?? id).map(i => paths[i]).join(''))
      path.setAttribute('fill', fill)
      path.setAttribute('fill-rule', 'evenodd')
    },
  })
}

async function adventure(native) {
  const ink = '#231f20', teal = '#63908e', gold = '#ffcb06'
  const motto = await contour(native, (r, g, b, x, y) => y > 552 ? (253 - g) / 240 : 0,
    { id: 'live-the-adventure', fill: '#100d0d', scale: 3, dust: 18, corner: .75, tolerance: .47 })
  return [
    piece('tree', [4.329335, 1.504083, .907669, .907684], teal),
    piece('bear', [1.294508, 1.700501, .907394, .905156], ink),
    piece('sun', [3.638103, 1.594202, .910238, .913978], gold),
    piece('wave', [-2.169615, 198.448343, .908669, .567833], '#303192'),
    piece('salmon', [-6.014999, -5.301076, .923408, .921149, .001132, -.000024], ink),
    '<circle id="eye-ring" cx="340.18" cy="400.66" r="3.38" fill="none" stroke="#fff" stroke-width="1.96"/>',
    piece('markings', [-5.715378, -2.476008, .924324, .914725], teal),
    piece('port', [5.78, 11.57, .897387, .899053, -.001453, -.000662], ink, 'port-offset'),
    piece('hardy', [5.63, 3.72, .89825, .909579, -.002055, .005874], ink, 'hardy-offset'),
    piece('port', [14.366758, 2.986735, .897387, .899053, -.001453, -.000662], gold),
    piece('hardy', [14.212985, -4.860277, .89825, .909579, -.002055, .005874], gold),
    motto,
  ].join('\n')
}

export const portHardy = {
  'municipal-port-hardy-60th-anniversary-2026': {
    notes: 'The diamond anniversary version shortens the bear and changes the tree, lettering, fish and wave. The eye and markings come from the district’s one-colour artwork, fitted separately to the printed salmon.',
    fidelityNote: 'Preliminary. Check the diamond facets, reflected light in the figures, wave tips, fin cuts and small stars against the anniversary image. The colour transitions are estimates.',
    body: ({ drawing: { native } }) => anniversary(native, piece),
  },
  'municipal-port-hardy-live-the-adventure-2016': {
    notes: 'The district’s one-colour signature contains the tree, bear, salmon, script, sun and two crests of the wave. The 2016 print uses a shallower wave and a dark offset behind the lettering.',
    fidelityNote: 'The fish, the four coloured shapes on its back and each word are registered separately. Small fin lines, the dark offset and the motto remain approximate.',
    body: ({ drawing: { native } }) => adventure(native),
  },
}
