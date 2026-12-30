import { black, layer, line, n, path, ring, transform, white, red } from './parts.js'

// The drawing axis runs from the tail to the tip. Both distances are to
// the outside of the mark, so a rotation preserves the specified ends.
export function arrow(x, y, tx, ty, width, color = black, options = {}) {
  const { head = 2.85, length = .74, foot = 1, both = false, outline = 0, sharp = false } = options
  const span = Math.hypot(tx-x,ty-y)
  const wing = head*width/2, h = 2*wing*length
  const neck = h*.9, t = width/2
  const end = (a, k) => {
    const p = (x,y) => n(a+k*x)+' '+n(-k*y)
    if (sharp) return `L${p(h,-wing)}L${p(0,0)}L${p(h,wing)}`
    return `L${p(h,-wing*.85)}Q${p(1.06*h,-1.12*wing)} ${p(.86*h,-.92*wing)}L${p(.06*h,-.1*wing)}Q${p(-.06*h,0)} ${p(.06*h,.1*wing)}L${p(.86*h,.92*wing)}Q${p(1.06*h,1.12*wing)} ${p(h,.85*wing)}`
  }
  const tail = both ? 'M'+n(neck)+' '+(-t) : 'M0 '+n(-foot*t)
  const d = tail + 'L'+n(span-neck)+' '+(-t) + end(span,-1)+'L'+n(span-neck)+' '+t +
    (both ? 'L'+n(neck)+' '+t+end(0,1) : 'L0 '+n(foot*t))+'Z'
  const angle = n(Math.atan2(ty-y,tx-x)*180/Math.PI)
  return layer('arrow', transform(`translate(${x} ${y}) rotate(${angle})`,outline ? line(d,color,outline) : path(d,color)))
}

// Prohibition with a clear gap over the underlying symbol.
export function prohibit(x,y,r, options = {}) {
  const { thickness = .2*r, bar = thickness, gap = .035*r, angle = 45, field = white } = options
  const mark = (ink, expand) => ring(x,y,r+expand,ink,thickness+2*expand) +
    transform(`rotate(${angle} ${x} ${y})`,line(`M${x-r+thickness/2} ${y}h${2*r-thickness}`,ink,bar+2*expand,'butt'))
  return layer('prohibition',(gap ? mark(field,gap) : '')+mark(red,0))
}
