// A matching publication with native outlines takes precedence over a
// reconstruction. The frame places that file on the *other* scan’s canvas.
export const vectorMatches = {
  'institution-sfu-official-art': {
    source: 'institution-sfu-full-arms-colour-existing',
    label: 'Simon Fraser University brand guide',
    note: 'The three books, division of the shield, flowers, coronets and lettering align with the full-colour artwork on page 5 of the university’s May 2015 guide. The web image has a wider white margin.',
    frame: [524, 330, 164.7571, 35.5154, 200.4052, 263.798]
  },
  'vancouver-1969-official-mono': {
    source: 'vancouver-arms-visual-standards-2018',
    file: 'vancouver-city-guide.svg',
    label: 'City of Vancouver Visual Standards Guide',
    note: 'The arms in the 2006 report match the 306 paths above the city name on page 4 of the 2018 guide. The separate line of type is omitted. Minor differences in the ribbon and outlines remain visible at high magnification.',
    frame: [214, 239, 4.3925, 8.5245, 204.0149, 223.8518]
  }
}
