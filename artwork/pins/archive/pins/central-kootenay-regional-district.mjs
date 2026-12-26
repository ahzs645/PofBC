const WHITE = '#eef0f8'
const SKY = '#3f84e6'
const LAKE = '#0f4bd6'
const PURPLE = '#4425a8'
const LIGHT = '#218c24'
const DARK = '#1b6638'

export default {
  id: 'central-kootenay-regional-district',
  title: 'Central Kootenay Regional District',
  place: 'Nelson',
  topic: 'towns',
  listings: ['117357872327'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 234], mm: 25, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A purple mountain, green shores and a deep blue lake in the regional district’s oval.',
  about: ['The Regional District of Central Kootenay puts its landscape in an oval: a long lake winding between wooded shores, and a snow-topped mountain at the head of it.', 'In enamel the colours are turned up bright, with a purple mountain against a clear blue sky.'],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'Snow lies along the summit ridge in a ragged white band over purple rock.' },
    { part: 'Shores', label: 'Wooded shores', words: 'Dark points of forest reach out from both sides, their treetops drawn as a jagged line.' },
    { part: 'Lake', label: 'The lake', words: 'The water narrows between the points and opens wide in front.' },
    { part: 'Name', label: 'The name', words: 'The name follows the oval, over the top and along the bottom.' }
  ],
  links: [{ label: 'Regional District of Central Kootenay identity', to: { view: 'gallery', logos: 'collected-regional-district-central-kootenay' } }],
  backing: { pattern: 'brushed' }, backSeen: true,
  cut: 'M0 117A150 117 0 1 1 300 117A150 117 0 1 1 0 117Z',
  draw(k) {
    const M = k.metal
    const oval = k.ellipse(151, 117, 103.5, 72)
    const clip = (s) => `<clipPath id="view"><path d="${oval}"/></clipPath><g clip-path="url(#view)">${s}</g>`
    const name = { cx: 150, cy: 117, font: 'libre-franklin-500', fill: M, stroke: M, strokeWidth: 0.7 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Sky', k.p(oval, SKY)),
      k.layer('Mountain', k.p('M96.4 93.7L103.8 82L115.5 77L117.9 71.3L125.2 67L132.6 63.3L137.9 66.3L149 68.6L159 67.3L169.1 64.3L175.8 67L181.1 66L192.5 73.7L202.6 82L214.3 88.7L167.4 113.8L144 113.8L107.1 102.1Z', PURPLE, M, 3),
        k.p('M115.5 77L117.9 71.3C119.5 70.3 122.8 68.3 125.2 67C127.7 65.6 131 64.1 132.6 63.3C133.6 64 135.6 65.5 137.9 66.3C140.7 67.2 145.5 68.5 149 68.6C152.5 68.8 155.7 68 159 67.3C162.4 66.6 166.9 65 169.1 64.3C170.6 65.1 173.8 66.7 175.8 67C177.8 67.2 180 66.4 181.1 66L192.5 74C190.2 74.5 185.6 75.6 183.5 77C181.4 78.4 180.3 81 179.8 82.4C178.3 80.8 175.2 77.7 173.1 77C171 76.3 168.1 76.8 167.4 78.3C166.7 79.9 170.4 84.9 169.1 86.4C167.7 87.9 162.2 88.1 159.4 87.4C156.6 86.7 154.7 82.8 152.3 82C150 81.2 146.9 82.2 145.3 82.7C144.4 80.3 142.6 75.4 140.6 75.7C138.6 75.9 135 81.3 133.3 84C132.1 82.1 129.7 78.3 127.9 78C126.1 77.7 123.7 80.8 122.5 82.4L115.5 77Z', '#f4f5fa', M, 3)),
      k.layer('Shores', clip(
        k.p('M43.5 97.1C47.2 94.9 54.6 90.5 58.6 88.1C62.2 85.9 64 82.9 67.6 82.7C71.3 82.5 76.3 85.8 80.4 87.1C84.4 88.3 87.7 88.3 92.1 90.4C96.5 92.5 101.6 96.8 107.1 99.8C112.7 102.7 119.4 106.4 125.6 108.1C131.7 109.9 138.1 109.5 144 110.5C149.8 111.5 156.1 112.3 160.7 114.2C165.3 116 169.4 119.7 171.4 121.5C171.4 123.1 171.2 126.2 169.1 127.9C166.7 129.7 160.5 131.6 157.4 132.6L100.4 133.9L100.4 174.1L43.5 174.1L43.5 97.1Z', LIGHT, M, 3) +
        k.p('M160.7 119.9C163.5 118.8 169.2 116.6 174.1 113.2C179.4 109.5 185.8 102.1 192.5 97.8C199.2 93.4 207.3 89 214.3 87.1C221.3 85.1 229.1 85.6 234.4 86C239.3 86.5 242.2 89 246.1 89.7C250 90.5 255.2 90.4 257.8 90.4L257.8 140.6L160.7 137.3L160.7 119.9Z', LIGHT, M, 3))),
      k.layer('Lake', clip(k.p('M104.5 133.6L158.7 132.6L158.7 141.3L257.8 137.3L257.8 194.2L67 194.2L75.7 165.4L127.2 160.7L107.1 145.6Z', LAKE, M, 3))),
      k.layer('Forest', clip(
        k.p('M43.5 121.2L52.9 122.5L59.6 118.5L64.3 129.2L71 121.2L78.3 127.9L82.4 135.9L87.7 124.6L93.7 133.9L99.1 125.9L104.5 140L109.2 146.3L113.2 142L117.9 144.6L123.9 142.6L129.2 140.6L133.3 149.3L137.9 144L144 146L148.7 151.3L153.3 148L157.4 151.3L162.1 150.7L166.7 156L170.8 155.4L176.1 160.7L75.7 165.7L43.5 194.2Z', DARK, M, 3) +
        k.p('M157.4 141.3L158.7 134.6L164.7 130.6L172.1 130.6L174.8 120.5L179.5 124.6L186.2 119.2L191.5 121.2L196.2 111.2L201.6 123.2L208.9 108.5L213.6 115.8L219 110.5L223.7 105.1L229 113.8L234.4 107.8L239.1 103.8L244.4 110.5L249.1 104.5L257.8 107.8L257.8 137.9Z', DARK, M, 3))),
      k.layer('Frame', k.p(oval, 'none', M, 3.4)),
      k.layer('Name', k.arcText('Central Kootenay', { ...name, r: 119, ry: 85, h: 17, at: 1, span: 146 }), k.arcText('Regional District', { ...name, r: 131, ry: 99, h: 17, inside: true, at: 176, span: 134 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 10))
    ]
  }
}
