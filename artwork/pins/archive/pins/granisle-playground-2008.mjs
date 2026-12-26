const [SKY, CLOUD, FAR, NEAR, LAKE, DARK, PALE, INK, WHITE, RED] = ['#ebe6df', '#d9d5d3', '#5d6a4b', '#3c4635', '#5f7291', '#42526f', '#8b9ab3', '#1d1a1c', '#fbfaf5', '#b04a3c']
// A line of round treetops from x to x2 along y, closed below.
const grove = (x, x2, y, foot, step, lift) => {
  let d = `M${x} ${foot}V${y}`
  for (let at = x, i = 0; at < x2; at += step, i++) d += `q${step * 0.1} ${-lift - (i * 7 % 5)} ${step * 0.5} ${-lift - (i * 7 % 5)}t${step * 0.5} ${lift + (i * 7 % 5) + (i % 3 - 1) * 1.500}`
  return d + `V${foot}Z`
}

export default {
  id: 'granisle-playground-2008',
  title: 'Granisle, Come Play in Our Playground',
  place: 'Granisle',
  topic: 'north',
  listings: ['116054908375'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'ruler', ground: SKY, when: '2008',
  blurb: 'A whole lake for a playground, and four little boats already out on it.',
  about: ['Granisle sits beside Babine Lake, and in 2008 its button made the invitation simple: come play in our playground.', 'The lake takes up half the face. A line of small craft throws spray along the far shore, with cabins and trees behind them and a big pale sky on top.'],
  details: [
    { part: 'Boats', label: 'The boats', words: 'Four small craft race left to right in a row, trailing white water.' },
    { part: 'Shore', label: 'The far shore', words: 'White roofs peek out along the bottom of the trees.' },
    { part: 'Invitation', label: 'The invitation', words: 'COME PLAY IN OUR PLAYGROUND, arched across the sky.' },
    { part: 'Granisle', label: 'Granisle, B.C. 2008', words: 'Black serif letters edged in white so they float on the water.' }
  ],
  links: [{ label: 'Granisle identity', to: { view: 'gallery', logos: 'collected-municipality-granisle' } }],
  backSeen: true,
  draw(k) {
    const type = { cx: 150, font: 'libre-baskerville-700', fill: INK }
    const ripples = (colour, seed, width) => k.l(Array.from({ length: 120 }, (_, i) => { const y = 148 + (i * 37 + seed + i * i % 11) % 152; const x = (i * i * 29 + i * 83 + seed * 3) % 310 - 10; const w = 12 + (i * 13) % 20; return `M${x} ${y}q${w / 4} -2 ${w / 2} 0t${w / 2} 0` }).join(''), colour, width)
    const boat = (x, y, colour) => k.p(`M${x - 5} ${y}Q${x - 3} ${y + 4} ${x} ${y + 4}H${x + 5}L${x + 7} ${y}Z`, colour) + k.p(`M${x - 2} ${y}L${x - 1} ${y - 6}H${x + 2}L${x + 3} ${y}Z`, INK) + k.c(x + 0.500, y - 7.500, 1.900, INK)
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), SKY), k.p('M-15 88Q30 74 70 82Q110 88 150 78Q200 70 240 82Q280 90 315 80V92Q270 100 230 92Q180 84 140 92Q90 100 50 92Q20 90 -15 98ZM120 80Q140 72 178 77Q164 83 120 80Z', CLOUD)),
      k.layer('Lake', k.p('M-15 132H315V315H-15Z', LAKE), ripples(DARK, 11, 2.200), ripples(PALE, 64, 1.800)),
      k.layer('Shore', k.p(grove(184, 228, 102, 132, 9, 6), FAR), k.p(grove(-15, 312, 113, 133, 13, 7), FAR), k.p(grove(-15, 86, 110, 133, 11, 7) + grove(138, 236, 120, 133, 10, 6) + grove(284, 315, 118, 135, 9, 6), NEAR), k.p('M104 122L110 118H116V123H104ZM166 125L171 121H178V126H166ZM182 125L188 121H193V126H182ZM203 124L207 120H212V125H203ZM217 124L221 121H226V125H217ZM140 128L144 124H149V128H140Z', WHITE), k.l('M-15 133H315', '#7d8560', 2)),
      k.layer('Boats', k.p('M22 137Q46 130 62 134L66 137ZM70 137Q96 131 112 135L116 139ZM118 139Q144 129 160 136L162 141ZM164 141Q190 131 206 137L208 141Z', WHITE), k.l('M4 138L208 142', WHITE, 2.200), boat(66, 135, '#d89a5a'), boat(115, 135.500, RED), boat(162, 137, DARK), boat(209, 137, '#cfc7b4')),
      k.layer('Invitation', k.arcText('COME PLAY IN OUR', { ...type, cy: 224, r: 182, h: 13, at: 0, span: 60, font: 'libre-baskerville-400', stroke: INK, strokeWidth: 0.700 }), k.arcText('PLAYGROUND', { ...type, cy: 230, r: 168, h: 13, at: 0, span: 46, font: 'libre-baskerville-400', stroke: INK, strokeWidth: 0.700 })),
      k.layer('Granisle', k.arcText('GRANISLE, B.C.', { ...type, cy: 20, r: 224, h: 17, at: 180, inside: true, span: 40, stroke: WHITE, strokeWidth: 4 }), k.text('2008', { x: 145, y: 271, h: 16, w: 50, font: 'libre-baskerville-700', fill: INK, stroke: WHITE, strokeWidth: 4 }))
    ]
  }
}
