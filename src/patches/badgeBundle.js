import { badgeRecipe, buildBadge, emptyDesign } from './badgeDesign.js'

// Keep source drawings, personal variations and recipes separate. Cite the
// photographs in the index without adding local photos or review notes.
export async function badgeBundle(models, records, faces) {
  const { zipSync, strToU8 } = await import('fflate')
  const files = {}
  const index = []
  const json = (value) => strToU8(JSON.stringify(value, null, 2))
  for (const model of models) {
    const { patch } = model
    const record = records[patch.id]
    const edits = record?.basis === patch.sha256 ? record.edits : emptyDesign()
    const drawing = buildBadge(model, edits, faces)
    const original = 'originals/' + patch.id + '.svg'
    const study = drawing === model.svg ? null : 'studies/' + patch.id + '-study.svg'
    const recipe = 'recipes/' + patch.id + '-recipe.json'
    files[original] = strToU8(model.svg)
    if (study) files[study] = strToU8(drawing)
    files[recipe] = json(badgeRecipe(model, edits, faces))
    index.push({
      specimen: patch.id, label: patch.label, family: model.family, original, study, recipe,
      references: model.references.map((r) => r.sourceUrl), check: model.check, observation: model.observation
    })
  }
  files['badges.json'] = json(index)
  return new Blob([zipSync(files)], { type: 'application/zip' })
}
