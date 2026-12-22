// The logo directories kept in views of their own, which the gallery's first page shows as sections
// like its categories: a few logos, and "View all" to the directory itself.
//
// The four logos of each are written out here, not read from the directory, so the gallery does not
// load every party's and police service's records to draw eight tiles. siblingDirectories.test.js
// keeps the names, addresses and files in step with the directories. `aspect` is the drawing's width
// over its height, which sizes it as the gallery sizes its own (tileArt.js).

const party = (id, label, aspect, light, dark = light) => ({
  id, label, aspect, to: { view: 'parties', party: id }, art: { light: `parties/${light}`, dark: `parties/${dark}` }
})
const police = (id, label, aspect, file) => ({
  id, label, aspect, to: { view: 'police', police: id }, art: { light: `identity-display/${file}.light.svg`, dark: `identity-display/${file}.dark.svg` }
})

export const SIBLING_DIRECTORIES = [
  {
    id: 'parties',
    label: 'Political parties',
    to: { view: 'parties' },
    sample: [
      party('bc-green', 'BC Greens', 5.22, 'vectors/bc-greens-media-green.svg', 'display/bc-greens-media-green.dark.svg'),
      party('bc-ndp', 'BC NDP', 4.15, 'vectors/bc-ndp-official-orange.svg'),
      party('bc-conservative', 'Conservative Party of British Columbia', 4.84, 'vectors/bcp-2022-colour-reconstruction.svg', 'vectors/bcp-2022-reverse-reconstruction.svg'),
      party('bc-liberal', 'BC Liberal Party', 1.09, 'display/bcl-2020-stacked-platform.light.svg', 'assets/bc-liberal/bcl-2020-stacked-platform.svg')
    ]
  },
  {
    id: 'police',
    label: 'Police services',
    to: { view: 'police' },
    sample: [
      police('abbotsford-police', 'Abbotsford Police Department', 0.68, 'abbotsford-police-reverse-signature'),
      police('surrey-police', 'Surrey Police Service', 2.57, 'redrawn-surrey-police-reverse-signature'),
      police('vancouver-police', 'Vancouver Police Department', 0.85, 'vancouver-police-badge-monochrome-native'),
      police('victoria-police', 'Victoria Police Department', 4.3, 'redrawn-victoria-police-wordmark')
    ]
  }
]
