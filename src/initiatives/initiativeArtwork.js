// These vectors live only in Initiatives. Key by the source filename so an index
// cover, a record, and its comparison all use the same display copy.
export const initiativeArtwork = [
  'achieve-bc/sun-and-mountains-2005',
  'asdt/asdt-2015-16-progress-report', 'asdt/asc-2019-strategic-plan',
  'bc-21/period-punctuation', 'bc-21/standard', 'bc-21/monochrome',
  'dfam/dfam',
  'handle-with-care/bc-handle-with-care-stacked', 'handle-with-care/bc-handle-with-care-horizontal',
  'jepp/jepp-1993', 'jepp/pep-1993',
  'spirit-of-2010/spirit-of-2010'
].map((name) => ({
  id: 'initiative-' + name.replace('/', '-'), file: 'initiatives/' + name + '.svg',
  format: 'svg', sourceGround: 'light'
}))

const displays = new Map(initiativeArtwork.map(({ file, id }) => [file, id]))
export const initiativeDisplayId = (image) => image?.displayId ?? displays.get(image?.file ?? image)
