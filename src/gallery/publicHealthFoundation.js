// The Foundation is a separate charity from the BCCDC health service. Its former
// and current names describe one organization, with distinct artwork periods.
import recovery from './vectorReadinessBatch.json' with { type: 'json' }

const body = recovery.newBodies.find(({ id }) => id === 'pacific-public-health-foundation')

export const PUBLIC_HEALTH_FOUNDATION_SUBJECT = {
  id: body.id,
  label: body.name,
  name: body.name,
  kind: body.kind,
  family: 'affiliated-organizations',
  scope: 'institution',
  aliases: ['PPHF', 'BCCDC Foundation for Public Health', 'BCCDC Foundation for Population and Public Health'],
  graphNode: null,
  current: true,
  priority: 2,
  collectionIds: ['collected-' + body.id],
  salaryEmployers: [],
  relations: [{ type: 'related-to', subject: 'sub-bc-centre-for-disease-control', label: 'Independent charitable partner' }],
  sources: body.sources,
  note: body.notes,
  nextAction: body.nextAction
}
