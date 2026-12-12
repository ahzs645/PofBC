import { setCaption } from './outlinedCaption.js'

const NS = 'http://www.w3.org/2000/svg'
export function add(parent, tag, attrs, first = false) {
  const el = parent.ownerDocument.createElementNS(NS, tag)
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, String(value))
  parent.insertBefore(el, first ? parent.firstChild : null)
  return el
}

export const find = (root, tag, attr, value) =>
  Array.from(root.getElementsByTagName(tag)).find((el) => el.getAttribute(attr) === value)
export const component = (root, name) => find(root, '*', 'data-component', name)

export function caption(parent, face, value, fill, baseline, width, capHeight, tracking = 0) {
  const g = add(parent, 'g', { fill })
  setCaption(g, { baseline, width, capHeight, tracking }, value, face)
  return g
}
