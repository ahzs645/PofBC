import connections from './sectionConnections.json' with { type: 'json' }
import { plainWords } from './laws.js'
import { lawLink } from './links.js'

// Only explicitly scoped references. Store one row per printed number, with
// the full paragraph path resolved ahead of time. Several numbers can share
// one line. Returning to it should only require one link.
const page = (key, site) => key + '/' + site
const from = new Map()
const into = new Map()
for (const row of connections) {
  const [key, site, line, , , , target, section] = row
  const origin = page(key, site)
  const destination = page(target, section)
  if (!from.has(origin)) from.set(origin, new Map())
  const blocks = from.get(origin)
  if (!blocks.has(line)) blocks.set(line, [])
  blocks.get(line).push(row)
  if (!into.has(destination)) into.set(destination, [])
  into.get(destination).push(row)
}

export function sectionPosition(key, site, line) {
  if (!line || !/^[1-9]\d*$/.test(line)) return null
  const block = Number(line)
  const id = page(key, site)
  return from.get(id)?.has(block) || into.get(id)?.some(row => row[8] === block) ? { block } : null
}

function address(key, site, line, via) {
  return lawLink(key, site, {
    lawTab: 'sections',
    ...(line && { lawLine: String(line) }),
    ...(via && { lawFrom: via })
  })
}
const originId = ([key, site, line]) => page(key, site) + '/' + line
// Only offer a shortcut back to a verified mention of this exact
// destination. Never use arbitrary address-bar values to build a link.
export function sectionMentions(key, site, line, via) {
  let back
  const links = new Map()
  for (const row of into.get(page(key, site)) || []) {
    const [law, section, block, , , , , , target, suffix = ''] = row
    const id = originId(row)
    if (!links.has(id)) links.set(id, { id, suffix, to: address(law, section, block) })
    if (via === id && String(target || '') === (line || '')) back = links.get(id)
  }
  return { links: Array.from(links.values()), back }
}

// Some citations put the bracketed heading in its own styled token. Keep
// that token intact. A list of paragraphs links the section number alone.
const scope = /^\s+(?:\[[^\]]+\]\s+)?of\s+(?:the\s+|this\s+(?:act|regulation)\b)/i
const grouped = /^(?:\s*\([\da-z.]+\))+(?:\s*(?:,\s*(?:(?:and|or)\s+)?|(?:and|or|to)\s+)(?:\s*\([\da-z.]+\))+)+\s*$/i
function hasScope(tokens, index, rest, block) {
  if (scope.test(rest)) return true
  if (rest.trim() && (block || !grouped.test(rest))) return false
  const heading = tokens[index + 1]
  const after = tokens[index + 2]
  if (!['desc', 'doc', 'em'].includes(heading?.[0]) || typeof after !== 'string') return false
  // A closing bracket or the space before a law can sit across a token boundary.
  const next = tokens[index + 3]
  const gap = next?.[0] === 'law' && /^\s/.test(plainWords(next[1])) ? ' ' : ''
  return /^\s*\[[^\[\]]+\]\s+of\s+(?:the\s+|this\s+(?:act|regulation)\b)/i
    .test(plainWords(heading[1]) + after + gap)
}

function split(value, refs) {
  const tokens = typeof value === 'string' ? [value] : value
  const result = []
  let next = 0
  for (const [index, word] of tokens.entries()) {
    let end = 0
    while (refs[next]?.[3] === index) {
      const entry = refs[next++]
      const [, , , , start, text, target, section, block] = entry
      // Do not silently retarget similar-looking text after an edit.
      if (start < end || typeof word !== 'string' || !word.startsWith(text, start)) return value
      if (start > end) result.push(word.slice(end, start))
      result.push(['sectionref', text, address(target, section, block, originId(entry))])
      end = start + text.length
      if (!hasScope(tokens, index, word.slice(end), block)) return value
    }
    if (!end) result.push(word)
    else if (end < word.length) result.push(word.slice(end))
  }
  return next === refs.length ? result : value
}
// Work on the open section only. The printed text and search index stay intact.
export function sectionEntry(key, site, entry) {
  const positions = from.get(page(key, site))
  if (!positions || !Array.isArray(entry?.[1])) return entry
  const blocks = entry[1].slice()
  for (const [line, refs] of positions) {
    const block = blocks[line - 1]
    if (!block || block.length > 3) continue
    const [depth, number, value] = block
    if (typeof value !== 'string' && !Array.isArray(value)) continue
    blocks[line - 1] = [depth, number, split(value, refs)]
  }
  return [entry[0], blocks, ...entry.slice(2)]
}
