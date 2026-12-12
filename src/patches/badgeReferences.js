// Secondary views use manually measured crops of group photos. The primary
// photo, cut box and hash come from the atlas. Never substitute one for another.
const secondary = {
  'S08-O03': [508, 992, 845, 1435],
  'S16-O01': [54, 396, 1037, 932],
  'S22-O01': [265, 0, 805, 273],
  'S22-O02': [122, 233, 386, 509],
  'S22-O03': [432, 276, 652, 537],
  'S22-O04': [672, 288, 930, 562],
  'S22-O05': [123, 600, 400, 905],
  'S22-O06': [258, 501, 853, 809],
  'S22-O07': [681, 626, 956, 910],
  'S22-O08': [92, 883, 505, 1304],
  'S22-O09': [269, 781, 868, 1081],
  'S22-O10': [609, 891, 1028, 1349],
  'S28-O07': [458, 261, 584, 322],
  'S28-O08': [458, 324, 584, 391]
}

const photographs = {
  S08: ['858f775ed4c84e83d800b529812825c4b9fe6e927e9509cad83c4b550311f884', 'The wider view shows the whole oval alongside printed material.'],
  S16: ['51f47fe80c00592f47352cf842ca9ff9c10476ba382416749ed13c58bf3ba2c2', 'Use the second angle to check the overlapping petals and scroll ends.'],
  S22: ['082b3fd8349ea1a90caec8b603b17a1aa6be59c4305864ef0893c81f6d1b9505', 'This group photograph shows relative sizes. Some edges are covered, tilted or cropped.'],
  S28: ['5448a277a3dd996b57ee7a26ea9ff2007237f7150c869c8df6dff76729f997a3', 'This small printed reproduction helps check the silhouette. Use the primary photo for detail.']
}

export function badgeReferences(patch, meta) {
  const primary = { id: patch.id, sourceUrl: patch.sourceUrl, sha256: meta.sourceSha256, crop: meta.bbox, file: patch.id + '.jpg' }
  const others = patch.sightings.filter((s) => s.id !== patch.id).map(({ id, sourceUrl }) => {
    const photo = id.split('-')[0]
    // S32 also shows personal identification cards. Keep the original catalogue
    // link without distributing a copy of those cards with the site.
    if (!secondary[id]) return { id, sourceUrl }
    const [sha256, note] = photographs[photo]
    return { id, sourceUrl, file: photo + '.jpg', crop: secondary[id], sha256, note }
  })
  return [primary, ...others]
}
