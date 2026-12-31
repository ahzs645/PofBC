import money from './money.generated.json' with { type: 'json' }
import { grantPlace } from './grantPlace.js'

// Keep an exact name link independent of either catalogue's values, dates and identities.
const byName = new Map(Object.entries(money).map(([id, name]) => [name.toLowerCase(), id]))
export const grantsAtMoney = node => Object.hasOwn(money, node) ? grantPlace({ recipient: money[node] }) : null
export const moneyFor = name => {
  const node = byName.get(name.toLowerCase())
  return node ? { view: 'government', mode: 'money', node } : null
}
