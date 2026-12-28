export const environmentYouthTeamId = 'environment-youth-team'
export const environmentYouthTeamGalleryId = `specimens-${environmentYouthTeamId}`
export const eTeamPinId = 'bc-e-team'

const directory = `initiatives/${environmentYouthTeamId}/`
const source = {
  label: 'BC E-Team enamel-pin design', designLabel: 'BC E-Team enamel pin',
  publisher: 'Maker not established', sourceFile: 'User-supplied photographs of a BC E-Team lapel pin',
  sourceId: 'e-team-pin',
  sourceUrl: 'https://treasurevalleyantiques.com/collections/memorabilia/products/1990s-british-columbia-bc-e-team-environment-team-lapel-pin',
  sourcePage: 'https://treasurevalleyantiques.com/collections/memorabilia/products/1990s-british-columbia-bc-e-team-environment-team-lapel-pin',
  sourceLocator: 'Front of the square gold-tone, blue and green lapel pin',
  observedDate: '2026-12-05',
  dateNote: 'The pin is undated. The dealer’s 1990s attribution remains provisional. The square emblem is printed in a report covering 1999/2000 and in Spring 2001, neither of which dates manufacture of this object.',
  alt: 'Gold-tone BC lettering above two green mountain peaks and E dot TEAM, inside a blue and gold square',
  notes: 'BC E-Team’s square design on an enamel lapel pin. The exact issue date, maker, original colour specifications and typefaces are unconfirmed.'
}

export const eTeamPinPhoto = {
  ...source, id: 'bc-e-team-pin-photograph', versionLabel: 'Supplied photograph',
  file: `${directory}bc-e-team-pin-reference.webp`, sha256: 'd03538fbbe125adb36e5c6cc62f31851da77a315f3d3234a7c03739d2c6a0872', format: 'webp', isVector: false,
  width: 1944, height: 1640, evidenceType: 'photographed-object',
  caption: 'Supplied photograph of the BC E-Team pin',
  fidelityNote: 'Unretouched supplied photograph; perspective, reflections and wear remain visible.'
}

export const eTeamPinReverse = {
  ...source, id: 'bc-e-team-pin-reverse', versionLabel: 'Dealer photograph of reverse',
  file: `${directory}bc-e-team-pin-reverse.jpg`, sha256: '2c7d4785435f76720ae8389e0eee0eb640d0186e28c22a08628ea7a275060caa', format: 'jpg', isVector: false,
  width: 766, height: 701, evidenceType: 'photographed-object', sourceFile: 'Treasure Valley Antiques pin listing, third photograph',
  sourceUrl: 'https://treasure-valley.s3.us-east-2.amazonaws.com/20180124_145005_0.jpg',
  sourceLocator: 'Third product photograph: gold-tone reverse and central butterfly clutch',
  alt: 'Stippled gold-tone square back with a central butterfly clutch',
  caption: 'Dealer’s photograph of the pin’s reverse; fitting type observed, dimensions unmeasured',
  fidelityNote: 'Unretouched dealer photograph. Its image filename does not establish the pin’s manufacture date.'
}

export const eTeamPeriodRaster = {
  id: 'bc-e-team-period-print-2001', label: 'BC E-Team printed square emblem', designLabel: 'BC E-Team printed emblem',
  versionLabel: 'Period printed image, Spring 2001',
  file: `${directory}bc-e-team-period-raster-2001.png`, sha256: '0005fe5e89e1ecaf6d223a85e1a025ea1b01de147453ac537299889c7b85d107', format: 'png', isVector: false,
  width: 136, height: 136, evidenceType: 'printed-source-crop', publisher: 'TLC, The Land Conservancy of British Columbia',
  sourceId: 'landmark-2001', sourceDate: 'Spring 2001', observedDate: '2026-12-05',
  sourceFile: 'Landmark, Spring 2001',
  sourceUrl: 'https://conservancy.bc.ca/wp-content/uploads/2016/05/Landmark_2001_February.pdf',
  sourcePage: 'https://conservancy.bc.ca/wp-content/uploads/2016/05/Landmark_2001_February.pdf#page=14',
  sourceLocator: 'Page 14, BC E-Team emblem',
  alsoSeen: [{ label: 'Operation Creeksave, HRSEP 1999/2000 Final Report, Appendix B', source: 'https://waves-vagues.dfo-mpo.gc.ca/library-bibliotheque/40860371.pdf#page=11', date: '1999/2000' }],
  alt: 'Monochrome printed BC E-Team square emblem with two mountain peaks',
  caption: 'Native raster specimen extracted from the Spring 2001 newsletter, page 14',
  notes: 'The printed square emblem is held separately from the undated enamel pin and its modern reconstructions.',
  dateNote: 'These are a report period and publication sighting, not a recorded adoption date.',
  fidelityNote: 'Native raster artwork extracted from the newsletter PDF; it has not been converted into a purported source vector.'
}

export const eTeamFlatVector = {
  ...source, id: 'bc-e-team-flat-reconstruction', variantOf: eTeamPinPhoto.id,
  versionLabel: 'Flat SVG reconstruction',
  file: `${directory}bc-e-team-flat.svg`, sha256: 'cca61029e873b5877c1bae9c562cc68dec5b3cc5fe3cbd48f9ea9715bef0e60c', format: 'svg', isVector: true,
  width: 1000, height: 1000, evidenceType: 'vector-reconstruction', reconstruction: true,
  sourceGround: 'light', caption: 'Modern flat vector reconstruction from the supplied pin photographs',
  fidelityNote: 'Manually constructed shapes and outlined lettering fitted to the supplied photographs. Photograph perspective was removed for comparison; colours approximate the enamel and gold-tone metal. This is not an original production master.'
}

export const eTeamPinVector = {
  ...eTeamFlatVector, id: 'bc-e-team-pin-reconstruction',
  versionLabel: 'Metallic SVG presentation', file: `${directory}bc-e-team-pin-vector.svg`, sha256: '936980184e53d07e1c812e44e7b4ce117068ea0c9052c84a983d709738951bda',
  caption: 'Modern vector presentation with a metallic finish',
  fidelityNote: 'The reconstruction’s geometry with illustrative metallic shading; the lighting and finish are presentation choices.'
}

export const eTeamMonochromeVector = {
  ...eTeamFlatVector, id: 'bc-e-team-monochrome-reconstruction',
  versionLabel: 'Modern monochrome adaptation', file: `${directory}bc-e-team-monochrome.svg`, sha256: '3dc9a5b6d0563f8ebbd5c750c75ec53d5b4d103ad414632f4654889c14b4b858',
  caption: 'Modern one-colour adaptation of the reconstructed pin',
  fidelityNote: 'A one-colour adaptation made for this reconstruction. It is not presented as a verified historical colourway.'
}

export const environmentYouthTeamCover = {
  file: eTeamFlatVector.file, displayId: eTeamFlatVector.id,
  alt: source.alt, caption: 'Reconstructed pin artwork; original maker and issue date unconfirmed'
}

export const environmentYouthTeamSpecimens = {
  program: environmentYouthTeamId,
  assets: [
    { ...eTeamPinPhoto, preferredReconstruction: eTeamFlatVector.id },
    eTeamFlatVector, eTeamPinVector, eTeamMonochromeVector, eTeamPeriodRaster
  ]
}

export const environmentYouthTeamIndex = {
  id: environmentYouthTeamId, title: 'Environment Youth Team (BC E-Team)',
  subtitle: 'Provincial environmental youth employment · documented 1993/94–2001',
  summary: 'BC E-Team employed and trained young people on conservation, environmental and outdoor recreation projects. Records connect it to BC 21, Guarantee for Youth, Youth Options BC, Forest Renewal BC and Campsite BC.',
  cover: environmentYouthTeamCover,
  exploreLabel: 'Explore the pin, program history and funding relationships',
  tags: ['Youth employment', 'Conservation', 'Pins', 'Logos', 'Timeline'],
  searchTerms: ['E-Team', 'E Team', 'BC E-Team', 'EYT', 'BC21', 'Environment Youth Corps', 'Guarantee for Youth', 'Youth Options BC', 'Campsite BC', 'Forest Renewal BC', 'EcoEd', 'Green Team', 'Operation Creeksave', 'MCC Ecoworks', 'Trans Canada Trail', 'SHaRP'],
  relatedBodyIds: ['ministry-of-environment-lands-and-parks-1991', 'ministry-of-water-land-and-air-protection-2001', 'forest-renewal-bc']
}
