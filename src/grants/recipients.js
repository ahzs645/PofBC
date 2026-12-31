import recipients from './recipients.generated.json' with { type: 'json' }

// These are links between catalogues, never keys for combining dollar amounts.
export const RECIPIENTS = recipients
const byName = new Map(Object.entries(recipients).flatMap(([key, { names }]) => names.map(name => [name, key])))
export const bodyFor = name => byName.get(name.toLowerCase())

export const grantsFor = key => Object.hasOwn(recipients, key) ? { view: 'grants', 'grant-body': key } : null

export const profileFor = key => {
  if (!Object.hasOwn(recipients, key)) return null
  const [kind, id] = key.split(':')
  return kind === 'nation' ? { view: 'first-nations', nation: id } : { view: 'salaries', employer: id }
}
