// Reading copies, separate from editable artwork and from the list of logo eras.
import { header2003, header2005, hydroHeader, hydroCatalogue, hydroLogos, provincialLogos, governmentMarks } from './designSources.js'

const specimen = (file, label, note, source) => ({ file, label, note, source })

export const hydroSamples = [
  specimen('tm76.jpg', '1961 · Jim Rimmer', 'Canada Modern reads the H as moving water and a spark of electricity.', hydroCatalogue),
  specimen('BC_Hydro_Route_Map_1963.webp', 'Route map detail', 'The H stands alone. The file name suggests 1963.', hydroLogos),
  specimen('BC_Hydro_Bus_26.webp', 'Bus front', 'A dark ring surrounds the green and blue H on the bodywork.', hydroLogos),
  specimen('BCHydro1961.webp', 'One colour', 'White points cut into a field of blue. The date is uncertain.', hydroLogos),
  specimen('BC_Hydro_1989.webp', '1989 · Print sample', 'A thin ring and tightly spaced serif letters.', hydroLogos),
  specimen('BC_Hydro_1993.webp', '1993 · Print sample', 'A rounded square follows the heavier name.', hydroLogos),
  specimen('hydro-2015.png', '2015 · Web header', 'BC Hydro’s own site shows the round logo with “Power smart” by 21 November.', hydroHeader)
]

export const headers = [
  specimen('gov-2003.gif', '21 October 2003', 'The arms beside the two-line name.', header2003),
  specimen('gov-2005.gif', '4 June 2005', 'The sun and mountains, already without a slogan.', header2005)
]

export const objects = [
  specimen('cm347.jpg', '1971 · Seven-cent stamp',
    'Edward R. C. Bethune celebrated a century since B.C. joined Confederation. The stripes recall the paper streamers on bicycles in the parades of his childhood.',
    { title: 'Canada Modern · CM347', url: 'https://canadamodern.org/centenary-of-bc-entry-confederation-cm347/' }),
  specimen('cm165.jpg', 'From 1982 · Expo 86 button',
    'Ian MacLeod designed the interlocking numerals in 1980 with creative director Frank Mayrs. Here the Expo name circles the edge of a 75 mm button.',
    { title: 'Canada Modern · CM165', url: 'https://canadamodern.org/expo-86-badge-cm165/' }),
  specimen('cm351.jpg', 'From 1982 · Expo 86 pin',
    'On a 14 × 11 mm enamel pin, the lettering sits above the 86. The curves of the numerals now define the edge of the object.',
    { title: 'Canada Modern · CM351', url: 'https://canadamodern.org/expo-86-lapel-pin-cm351/' })
]

// Keep the archived page’s actual inventory, including the missing positive English vertical.
// The 16 support marks come directly from the Province's two public ZIPs.
const formats = (make) => ['H', 'V'].flatMap((orientation) =>
  make(orientation).map(([file, treatment]) => ({
    file,
    label: (orientation === 'H' ? 'Horizontal' : 'Vertical') + ' · ' + treatment,
    reverse: file.includes('rev')
  }))
)
const language = (prefix) => formats((o) => [
  [prefix(o) + '_pos.webp', 'Colour'],
  [prefix(o) + '_rev.webp', 'Reverse']
])
const support = (filename) => formats((o) => [
  [filename(o, 'CMYK', 'pos'), 'Colour'],
  [filename(o, 'CMYK', 'rev'), 'Reverse'],
  [filename(o, 'Solid', 'pos'), 'Black'],
  [filename(o, 'Solid', 'rev'), 'White']
])

const group = (label, note, items, source = provincialLogos) => ({
  label, note, source, items: items.map((item) => ({ ...item, source, note: label }))
})

export const variantGroups = [
  group('Bilingual', 'One landscape serves both names. The gold line changes direction to separate English and French.',
    language((o) => `BCID_EngFren_${o}_rgb`)),
  group('English', 'The name moves below the landscape in the vertical versions. Logopedia shows only the two reversed vertical examples.',
    formats((o) => [
      ...(o === 'H' ? [['BCID_H_rgb_pos.webp', 'Colour']] : []),
      [`BCID_${o}_rgb_rev.webp`, 'Reverse'],
      [`BCID_${o}_gry_rev.webp`, 'White']
    ])),
  group('Français', 'The French name breaks at the hyphen in both arrangements.',
    language((o) => `BC_Francais_${o}_RGB`)),
  group('Supported by', 'A credit beneath the rule identifies the Province as a supporter. The artwork comes from the Province’s English package.',
    support((o, ink, side) => `BCID_Supported_${o}_${ink}_${side}.png`), governmentMarks),
  group('Avec le soutien', 'The French credit fits on one line in the wide version and wraps beneath the stacked name. These are the Province’s French files.',
    support((o, ink, side) => `CB-AvecLeSoutien-${o}-${ink}-${side}.png`), governmentMarks),
  group('Canada & leaf', 'The international version adds Canada and a maple leaf below the rule.',
    formats((o) => [
      [`Intl-BCID-Leaf-Mark_${o}_pos_CMYK.webp`, 'Colour'],
      [`Intl-BCID-Leaf-Mark_${o}_rev_CMYK.webp`, 'Reverse'],
      [`Intl-BCID-Leaf-Mark_${o}_pos_Grayscale.webp`, 'Greyscale']
    ])),
  group('Canada wordmark', 'The country name changes weight and colour. These versions use type alone.',
    formats((o) => [
      [`Intl-Wordmark_BC-Can_blue-Green_${o}_pos_cmyk.webp`, 'Green'],
      [`Intl-Wordmark_BC-Can_blue-${o === 'H' ? 'teal' : 'Teal'}_${o}_pos_cmyk.webp`, 'Teal'],
      [`Intl-Wordmark_BC-Can_blue_${o}_pos_cmyk.webp`, 'Blue']
    ]))
]
