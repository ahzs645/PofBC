const GREEN = '#5b9410'
const DARK = '#0c1e22'

export default {
  id: 'elkford-district-municipality',
  title: 'District Municipality of Elkford', place: 'Elkford',
  topic: 'towns',
  listings: ['227630740695'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [235, 300], mm: 20, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'A green ridge under a bare gold sky, with the town’s name climbing its slope.',
  about: ['Elkford’s pin is a mountain landscape cut down to three shapes: polished sky, a green ridge and a dark valley floor.', 'The sky is bare gold, so it catches the light the way enamel cannot.'],
  details: [
    { part: 'Ridge', label: 'The ridge', words: 'One long green slope rises to a peak right of centre and falls away again.' },
    { part: 'Elkford', label: 'Elkford', words: 'The name is cut into the metal along the line of the slope, as if hiking up it.' },
    { part: 'Valley', label: 'The valley', words: 'A dark band crosses the foot of the pin.' }
  ],
  links: [{ label: 'Elkford identity', to: { view: 'gallery', logos: 'collected-municipality-elkford' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M16 0H219Q235 0 235 16V284Q235 300 219 300H16Q0 300 0 284V16Q0 0 16 0Z',
  draw(k) {
    const M = k.metal
    const S = k.struck
    const set = { font: 'arimo-700', fill: S }
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Sky', k.p(k.rect(221, 286, 10, 7, 7), 'none', S, 1.6)),
      k.layer('Ridge', k.p('M8 203L151 85L227 111V221L112 224.500L8 257Z', GREEN, M, 4)),
      k.layer('Valley', k.p('M8 257L112 224.500L227 221V283Q227 292 218 292H17Q8 292 8 283Z', DARK, M, 4)),
      k.layer('District Municipality of',
        k.text('District', { x: 115, y: 41, h: 17.500, w: 87, ...set }),
        k.text('Municipality', { x: 92, y: 73, h: 17.500, w: 146, ...set }),
        k.text('of', { x: 199, y: 69, h: 17.500, w: 21, ...set })),
      k.layer('Elkford', k.text('ELKFORD', { x: 73.500, y: 136.500, h: 17.500, w: 113, turn: -39.800, ...set, font: 'arimo-700' })),
      k.layer('Rim', k.p(this.cut, 'none', M, 9))
    ]
  }
}
