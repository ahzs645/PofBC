const descriptions = {
  'blueberry-river-logo': 'White header', 'haida-nation-logo-2': 'White header',
  'halalt-emblem': 'Relief', 'halalt-emblem-2': 'Red and black',
  'hesquiaht-logo': 'Compact', 'katzie-logo': 'Large circle',
  'mowachaht-muchalaht-logo': 'Red', 'nazko-logo-2': 'White header',
  'tahltan-logo': 'Band', 'tahltan-logo-2': 'Central government',
  'tahltan-authorization': 'Authorization form',
  'tobacco-plains-logo': 'Light script', 'tsawout-logo': 'Gold and white',
  'xatsull-logo': 'Red'
}
const versions = {
  authorization: 'Form', background: 'Background', bilingual: 'Bilingual',
  black: 'Black', blue: 'Blue', capitals: 'Capitals', circle: 'Circular',
  clear: 'Transparent', colour: 'Colour', council: 'Council', 'dark-type': 'Dark lettering',
  disc: 'Disc', figure: 'Figure', flat: 'Flat', footer: 'Footer', gold: 'Gold', green: 'Green',
  header: 'Header', horizontal: 'Horizontal', inset: 'Inset', mobile: 'Mobile',
  named: 'With name', news: 'Letterhead', 'one-ink': 'Single ink', open: 'Open',
  outline: 'Outline', posting: 'Posting', red: 'Red', report: 'Report', reverse: 'Reverse',
  roundel: 'Roundel', screen: 'Screen', shadow: 'Shadow', short: 'Short name',
  solid: 'Solid', stacked: 'Stacked', tagline: 'With tagline', 'two-line': 'Two lines',
  vertical: 'Vertical', white: 'White'
}

// All targets are figures in the same record. Give each a distinct label even
// when the published name of every version is the same.
export const logoVariant = (nation, logo) => {
  const key = logo.file.split('/').pop().replace(/\.\w+$/, '')
  const suffix = key.slice(nation.id.length + 1)
  return descriptions[key] ?? versions[suffix]
}

export const versionName = (nation, logo) => {
  const variant = logoVariant(nation, logo)
  return variant ? logo.kindLabel + ' · ' + variant : logo.kindLabel
}

export const artworkLinks = (nation, logo) => {
  const uses = (a, b) => a.reconstruction?.shared?.some(item => item.source === b.id)
  return {
    sources: nation.logos.filter(other => uses(logo, other)),
    uses: nation.logos.filter(other => uses(other, logo))
  }
}
