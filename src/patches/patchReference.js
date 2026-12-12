import catalog from './patchReferences.json' with { type: 'json' }

// Several colourways only have the original design as evidence for the
// geometry. Never present its colours as observed on the selected variant.
const related = {
  'forest-service-oval': 'FO-forest-service',
  'forests-oval': 'FO-forests',
  'forest-service-green-gold': 'FO-green-gold',
  'long-ministry-oval': 'FO-long-ministry',
  'forest-service-parks-oval': 'FSP-cream-backing'
}

// Observations about the source drawing, separate from the reviewer's status.
// The order puts potential misidentification and missing colours first.
export const artworkChecks = {
  'S56-O37': 'The photograph appears to say “FERRIES”. The title and drawing say “SHERIFFS”. Verify the wording against a closer photograph.',
  'MC24-O01': 'The Fish & Game crest has red and green accents. The drawing reduces the arms to gold. Confirm the colours and the edge of the blazer embroidery.',
  'MC25-O01': 'The photographed Fish & Wildlife crest has several thread colours. The drawing simplifies the arms to gold. Check the red and green details.',
  'MC32-O01': 'Compare the outline and the spaces around the supporters with the generator crest. The photo suggests extra colour in the shield and crown.',
  'S56-O35': 'The lower lettering is missing. The BC Ferries archive shows “FERRY CORPORATION” around a similar dark-centred dogwood. Check the individual petals and separator dots.',
  'S56-O48': 'The catalogue says Motor Vehicles. The adjoining SFU shield has the same book and quarters. Check both captions and the small scroll.',
  'S56-O19': 'The vector says “ENFORCEMENT OF HIGHWAYS”. The board appears to say “DEPARTMENT OF HIGHWAYS”.',
  'S56-O36': 'The local library drawing omits the upper lettering. Check the JUSTICE INSTITUTE caption and the monogram against the published S56-O46 fan.',
  'S56-O31': 'Check the crown, shield and scroll on the Corrections crest. The drawing simplifies all three.',
  'S56-O47': 'The lower words are hard to read and may differ from “TRAFFIC OFFICERS”. Check the lettering and the two curved shapes against a close-up.',
  'S48-O01': 'The photograph shows an almost square patch. Check the bowed sides and the size of the tree in the drawing.',
  'MC41-O01': 'The photographed caption dips in the middle. The supplied ribbon arches upward, with folded ends and smaller lettering. Check the service mark against this cloth version.',
  'S56-O49': 'The lower line may read “SECURITY SERVICES”. The drawing reads “CAMPUS SECURITY”. Check the wording and the quartered shield against a closer photograph.',
  'MC31-O05': 'The photograph shows embroidery on a cap. A separate rectangular edge is unverified. Try Study to see the stitches without the fabric fill.',
  'FO-yellow-sky-dark': 'The printed poster shows a dark, continuous evergreen and double rules. The original vector uses the green tree from another version.',
  'MC03-O01': 'The photograph is blurred. Check the lettering and the outline of the wolf’s head against a sharper image.'
}

export function patchReference(patch) {
  const direct = catalog.entries[patch.id]
  const basis = direct ? patch.id : related[patch.group]
  const entry = catalog.entries[basis]
  if (!entry) return null
  const source = catalog.sources[entry.key]
  if (direct && patch.sourceUrl !== source.url) return null
  const kind = basis === 'FO-ministry-of-forests' ? 'Document' :
    entry.key === 'S56' ? 'Collector board' :
      entry.key.startsWith('R') && !['R01', 'R11', 'R19', 'R21'].includes(entry.key) ? 'Artwork' :
        basis.startsWith('FO-yellow-sky') ? 'Poster' : 'Photograph'
  const comparison = entry.comparison && { ...entry.comparison, ...catalog.sources[entry.comparison.key], direct: false }
  return { ...entry, ...source, basis, direct: Boolean(direct), kind, comparison }
}

export function referenceNote(reference) {
  if (!reference) return 'No reference is recorded for this design.'
  if (!reference.direct) return 'Related design only. Check the shape against ' + reference.basis + '. This colourway has no direct source.'
  if (!reference.file) return 'The source is a document. Open the original to check the printed oval.'
  if (artworkChecks[reference.basis]) return artworkChecks[reference.basis]
  if (reference.page) return 'Page ' + reference.page + ' shows a printed emblem. Use it to check the artwork and lettering. The embroidery is a simulation.'
  if (reference.basis === 'S56-O32') return 'The wider crop shows the full left side of the caption. The crown and band still use simplified outlines.'
  if (reference.basis === 'S27-O02') return 'Check that the white border stays straight at all four corners and leaves room around RANGER.'
  if (reference.basis === 'S30-O04') return 'Check the spacing of PARKS above the lower border, then compare the tree line and snow on the peaks.'
  if (reference.key === 'S56') return 'Small collector-board crop. Use the outline and colours as a guide. Fine lettering and crest detail remain uncertain.'
  if (reference.kind === 'Artwork' || reference.kind === 'Poster') return 'The reference documents the artwork. Thread colour and stitch texture are estimates.'
  return 'Compare the outer edge, spacing between letters, centre details and thread colours.'
}
