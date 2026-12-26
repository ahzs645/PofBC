// The logo directories kept in views of their own, which the gallery's first page shows as sections
// like its categories: a few logos, and "View all" to the directory itself.
//
// The four logos of each are written out here, not read from the directory, so the gallery does not
// load every party's, police service's, Nation's and fire department's records to draw sixteen tiles. siblingDirectories.test.js
// keeps the names, addresses and files in step with the directories. `aspect` is the drawing's width
// over its height, which sizes it as the gallery sizes its own (tileArt.js).

const party = (id, label, aspect, light, dark = light) => ({
  id, label, aspect, to: { view: 'parties', party: id }, art: { light: `parties/${light}`, dark: `parties/${dark}` }
})
const police = (id, label, aspect, file) => ({
  id, label, aspect, to: { view: 'police', police: id }, art: { light: `identity-display/${file}.light.svg`, dark: `identity-display/${file}.dark.svg` }
})
const fire = (id, label, aspect, light, dark = light) => ({
  id, label, aspect, to: { view: 'fire-departments', fire: id }, art: { light: `fire-departments/display/${light}`, dark: `fire-departments/display/${dark}` }
})

// A Nation's logo is never recoloured, so on the dark page it stands on a light plate (`plate`).
const nation = (id, label, aspect, file) => ({
  id, label, aspect, plate: 'dark', to: { view: 'first-nations', nation: id }, art: { light: `first-nations/logos/${file}`, dark: `first-nations/logos/${file}` }
})

export const SIBLING_DIRECTORIES = [
  {
    id: 'first-nations',
    label: 'First Nations',
    to: { view: 'first-nations' },
    sample: [
      nation('haisla', 'Haisla Nation', 3.27, 'haisla-logo.svg'),
      nation('shishalh', 'shíshálh Nation', 3.33, 'shishalh-logo.svg'),
      nation('tlaamin', 'Tla’amin Nation', 1.15, 'tlaamin-logo.svg'),
      nation('tlowitsis', 'Tlowitsis Nation', 1.83, 'tlowitsis-logo.svg')
    ]
  },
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
  },
  {
    id: 'fire-departments',
    label: 'Fire departments',
    to: { view: 'fire-departments' },
    sample: [
      fire('burnaby-fire-department', 'Burnaby Fire Department', 1, 'burnaby-fire-department--crest.light.svg'),
      fire('fort-st-john-fire-department', 'Fort St. John Fire Department', 0.99, 'fort-st-john-fire-department--crest.light.svg'),
      fire('kamloops-fire-rescue', 'Kamloops Fire Rescue', 0.99, 'kamloops-fire-rescue--crest.light.svg'),
      fire('victoria-fire-department', 'Victoria Fire Department', 1, 'victoria-fire-department--seal.light.svg', 'victoria-fire-department--seal.dark.svg')
    ]
  }
]
