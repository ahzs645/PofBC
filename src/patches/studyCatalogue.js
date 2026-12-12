// The review has a fixed set of source specimens. The live catalogue can add,
// move and retire art independently. Keep the earlier inputs only when a
// study needs its original paths, caption structure or retired variants.
import bases from './study-bases/records.json' with { type: 'json' }
import { patchReference } from './patchReference.js'

export function studyCatalogue(library, files = {}) {
  const originals = Object.values(bases.entries).map((p) => {
    const fileUrl = files[`./study-bases/${p.id}.svg`]
    return { ...p, archived: true, previewUrl: fileUrl, fileUrl }
  })
  const orgs = library.orgs.map((org) => {
    const active = org.patches.filter((p) => !bases.entries[p.id] &&
      (p.collection === 'badges' || patchReference(p)))
    const patches = [...active, ...originals.filter((p) => p.orgId === org.id)]
    return { ...org, patches }
  })
  const variants = [...bases.variants, ...library.variants.filter((v) => !bases.variants.some((b) => b.id === v.id))]
  return { ...library, orgs, variants }
}
