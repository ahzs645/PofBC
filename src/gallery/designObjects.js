// The same drawings and catalogue photographs appear in Events and Pins.
import { CONFEDERATION_CENTENNIAL_PLACE, EXPO_86_PLACE } from '../events/eventPlaces.js'

const object = ({ event }, id, file, label, note, source, isPin = false) => ({
  event,
  file, label, note, source, art: 'design-history/objects/' + id + '.svg', pin: isPin ? id : null
})

export const objects = [
  object(CONFEDERATION_CENTENNIAL_PLACE, 'bc-centennial-stamp-1971', 'cm347.jpg', '1971 · Seven-cent stamp',
    'Edward R. C. Bethune celebrated a century since B.C. joined Confederation. The stripes recall the paper streamers on bicycles in the parades of his childhood.',
    { title: 'Canada Modern · CM347', url: 'https://canadamodern.org/centenary-of-bc-entry-confederation-cm347/' }),
  object(EXPO_86_PLACE, 'expo-86-button', 'cm165.jpg', 'From 1982 · Expo 86 button',
    'Ian MacLeod designed the interlocking numerals in 1980 with creative director Frank Mayrs. Here the Expo name circles the edge of a 75 mm button.',
    { title: 'Canada Modern · CM165', url: 'https://canadamodern.org/expo-86-badge-cm165/' }, true),
  object(EXPO_86_PLACE, 'expo-86-lapel-pin', 'cm351.jpg', 'From 1982 · Expo 86 lapel pin',
    'On a 14 × 11 mm enamel pin, the lettering sits above the 86. The curves of the numerals now define the edge of the object.',
    { title: 'Canada Modern · CM351', url: 'https://canadamodern.org/expo-86-lapel-pin-cm351/' }, true)
]
