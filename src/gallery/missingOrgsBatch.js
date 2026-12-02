// Bodies added from the 29 November missing-organizations audit
// (research/identity/missing-orgs-2026-11-29/triage-50plus.csv, priority 1). Each record, with its
// sources and the provenance of every file, is in research/identity/missing-orgs-batch-2026-11-29/.
// A body that is in the government graph keeps its graph id; the others have no node yet.
import records from '../../research/identity/missing-orgs-batch-2026-11-29/records.json' with { type: 'json' }

// A body whose one mark is held in another collection: Emergency Management BC's signature is among
// the one-offs on the BC mark (collections.js).
const HELD_IN = { 'sub-emergency-management-bc': 'bc-mark' }

export const MISSING_ORGS_BATCH_SUBJECTS = records.bodies.map((body) => ({
  id: body.id,
  label: body.name,
  name: body.name,
  kind: body.kind,
  family: body.family,
  scope: body.scope,
  aliases: body.aliases ?? [],
  graphNode: body.graphNode ?? null,
  // A body the graph shows only in the past opens at a year it stood.
  ...(body.graphYear ? { graphYear: body.graphYear } : {}),
  current: body.current ?? true,
  priority: 2,
  collectionIds: body.assets.length ? [HELD_IN[body.id] ?? 'collected-' + body.id] : [],
  salaryEmployers: [],
  relations: body.relations ?? [],
  sources: body.sources,
  note: body.note,
  nextAction: body.nextAction
}))

// Each design's versions, as recorded: the main file first, then its colourways. A published
// reverse is the design's dark-page version.
export const MISSING_ORGS_BATCH_GROUPS = records.bodies.flatMap((body) => body.assets
  .filter((asset) => !asset.variantOf && body.assets.some((other) => other.variantOf === asset.id))
  .map((main) => {
    const versions = [main, ...body.assets.filter((other) => other.variantOf === main.id)]
    const reverse = versions.find((version) => version !== main && version.isDarkVariant)
    return {
      title: main.designLabel,
      ...(reverse ? { darkVariant: reverse.id } : {}),
      versions: Object.fromEntries(versions.map((version) => [version.id, version.versionLabel]))
    }
  }))
