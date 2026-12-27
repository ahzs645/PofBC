import { part, page } from './guide-components.mjs'
import { place } from './layers.mjs'
import { published, reconstructed } from './native.mjs'

function signature(rings, initials, colour) {
  // Both components come from the existing page 4 drawing. The PDF
  // rasterizations use different sampling grids for the two shapes.
  const use = (name, fit, select) => reconstructed('itac-annual-report-name-left-reconstruction', name, {
    grid: [900, 450], count: 54, fit, select, colours: { '#1b3c77': colour },
  })
  return use('bands', rings, i => i >= 43 && i < 49) + '\n' + use('initials', initials, i => i >= 49)
}

const notes = 'The commission name uses the four lines of lettering embedded in the 2000/01 annual report. The six elliptical bands and joined initials come from the reconstruction of the same emblem on PDF page 4.'
export const reportComponents = {
  'itac-annual-report-cover-2000-01': {
    notes,
    fidelityNote: 'The cover on PDF page 2 has a smaller blue emblem above the name. The spacing within the bands and the corners of itac are approximate.',
    body: () => [
      page({ id: 'lettering', left: 42, top: 521, body: part('itac-cover') }),
      signature([-222.529344, .281306, .556943, .555405], [-223.74172, -5.326298, .561625, .576401], '#1b3c77'),
    ].join('\n'),
  },
  'itac-annual-report-name-right-2000-01': {
    notes,
    fidelityNote: 'PDF page 19 sets the name to the right. The warm grey lettering is original. The size, spacing and colour of the emblem are fitted to the printed impression.',
    body: () => [
      page({ id: 'lettering', left: 123, top: 91, body: part('itac-right') }),
      signature([-298.913814, .154945, .557678, .558707], [-299.228402, -2.724388, .560758, .572192], '#988a77'),
    ].join('\n'),
  },
  'mfabc-current-ribbon-raster': {
    notes: 'The 2025 annual report supplies twenty-nine letters in white on its cover. The authority’s mobile logo preserves the ribbon as six paths and five gradients.',
    fidelityNote: 'The two published components are fitted separately to the earlier website signature. The fold widths and tones differ slightly from the small PNG.',
    body() {
      const scale = 199 / 80.7
      const ribbon = place(part('mfa-ribbon'), [-3.189032 + .892885 * (600 - 243.2 * scale) / 2, -.300689,
        scale * .892885, scale * .891679])
      const ratio = Math.min(355 / 351.45, 88 / 87.13)
      const text = page({ id: 'white-lettering', body: part('mfa-name'), scale: 1, left: 1397.554, top: 156.642 })
      return ribbon + '\n' + place(text, [168.420293, 37.354294, .615803 * ratio, .617937 * ratio])
    },
  },
  'historical-source-electoral-boundaries-2015-compass': {
    notes: 'The 2015 preliminary report preserves the compass and the complete lettering as paths. The shadow is a separate outline filled with a small bitmap. This version includes the shadow.',
    fidelityNote: 'The clipping path for the shadow comes from the same page. Its gradient averages the grey values across each of the nineteen printed rows. The original ink outlines can also be downloaded separately.',
    body() {
      const shadow = part('compass-shadow')
      // Shadow coordinates use the PDF’s upward y-axis.
      const flat = published('electoral-boundaries-2015-compass-outlines', 'lettering-and-compass', {
        count: 51, fit: [333.56, 679.856, 1, 1],
      })
      return page({ id: 'back-cover', left: 330, top: 674, scale: 4,
        body: [shadow, flat].join('\n') })
    },
  },
  'stewart-tourism-script-2015': {
    notes: 'The script on page 62 of the 2015 travel guide uses two clipping paths. The outlines include the long crossbars and the entrance stroke of the S. BRITISH COLUMBIA uses the embedded small capitals.',
    fidelityNote: 'Both gradients use the exact colours at the centres of the printed rows. The blurred shadow and adjoining photographs are kept in the source. The wider detail includes the end of the t.',
    body() {
      return page({ id: 'tourism-title', left: 302, top: 517, body: part('stewart') })
    },
  },
}
