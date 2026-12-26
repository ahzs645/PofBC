const PAPER = '#f2eadc'
const INK = '#1e1b22'
const SEA = '#6cbfd0'
const RED = '#e4655b'
const SUN = '#f0d818'

export default {
  id: 'british-columbia-shield-button',
  title: 'British Columbia shield button', place: 'British Columbia', topic: 'public',
  listings: ['152988863899'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: PAPER,
  blurb: 'The provincial shield in seaside colours, with a sun like a tuft of grass.',
  about: [
    'Navy blue has turned to turquoise and red to coral on this souvenir button, which gives the province’s sober old shield a holiday mood.',
    'The sun’s rays are the best of it. Eleven long yellow blades fan up through the waves from a low golden dome.'
  ],
  details: [
    { part: 'Flag', label: 'The Union flag', words: 'The flag fills the top third of the shield, with a tiny white crown at the centre of the cross.' },
    { part: 'Sun', label: 'The sun', words: 'Each ray is a thin curved blade with an ink outline, and some reach almost to the flag.' },
    { part: 'Words', label: 'British Columbia', words: 'Heavy black capitals hang round the lower half like a necklace.' }
  ],
  links: [{ label: 'Flag of the Province of British Columbia', to: { view: 'flags', flag: 'cha-1406-flag-2' } }],
  backing: {}, backSeen: true, backColor: '#eceae6',
  draw(k) {
    const shield = 'M64 34H228V160Q227 200 190 221Q168 232 147 236Q126 232 104 221Q66 200 64 160Z'
    const wave = (y, l, r) => { const top = `M${l} ${y}q${(r - l) / 8} -3 ${(r - l) / 4} 0t${(r - l) / 4} 0t${(r - l) / 4} 0t${(r - l) / 4} 0`; return top }
    const band = (y, h, l, r, l2 = l, r2 = r) => `${wave(y, l, r)}L${r2} ${y + h}q${-(r2 - l2) / 8} 3 ${-(r2 - l2) / 4} 0t${-(r2 - l2) / 4} 0t${-(r2 - l2) / 4} 0t${-(r2 - l2) / 4} 0Z`
    const ray = ([tx, ty, bx, by, bend]) => { const [dx, dy] = [bx - tx, by - ty]; const n = Math.hypot(dx, dy); const [ux, uy] = [-dy / n, dx / n]; const at = (t, w) => `${(tx + dx * t + ux * (w + bend)).toFixed(1)} ${(ty + dy * t + uy * (w + bend)).toFixed(1)}`
      return `M${tx} ${ty}Q${at(0.55, 5)} ${(bx + ux * 4).toFixed(1)} ${(by + uy * 4).toFixed(1)}L${(bx - ux * 4).toFixed(1)} ${(by - uy * 4).toFixed(1)}Q${at(0.55, -5)} ${tx} ${ty}Z` }
    const rays = [[118, 106, 133, 201, 3], [144, 108, 146, 200, 0], [170, 113, 158, 201, -3], [200, 119, 169, 203, 3], [225, 130, 178, 207, 6], [224, 168, 184, 212, 5], [214, 201, 180, 216, -2], [90, 116, 124, 205, 5], [70, 146, 119, 209, 5], [69, 170, 112, 213, 4], [79, 196, 110, 216, 3]]
    return [
      k.layer('Ground', k.p(k.rect(300, 300), PAPER)),
      k.layer('Flag', k.p('M65 35H227V102H65Z', SEA), k.l('M65 35L227 102M227 35L65 102', PAPER, 13), k.l('M65 37L118 59M227 37L174 59M65 100L118 78M227 100L174 78', RED, 5.500), k.p('M134 35H159V102H134ZM65 55H227V82H65Z', PAPER), k.p('M139 35H155V102H139ZM65 60.500H227V77H65Z', RED), k.p('M141 73.500L139.500 64.500L143 68L145 63L147 67.500L149 63L151 68L154.500 64.500L153 73.500Z', PAPER)),
      k.layer('Sea', k.p('M65 102H227V160Q226 199 190 220H104Q67 199 65 160Z', PAPER), k.p(band(120, 15, 65, 227), SEA), k.p(band(155, 15, 65, 227, 67, 225), SEA), k.p(band(191, 14, 76, 216, 85, 207), SEA)),
      k.layer('Sun', rays.map((r) => k.p(ray(r), SUN, INK, 1.500)), k.p('M106 221Q110 211 124 206Q147 197 171 206Q184 211 188 221Q168 232 147 236Q126 232 106 221Z', SUN)),
      k.layer('Shield', k.p(shield, 'none', INK, 2.600)),
      k.layer('Words', k.arcText('BRITISH COLUMBIA', { cx: 150, cy: 150, r: 139, h: 30, inside: true, span: 208, font: 'arimo-700', fill: INK, stroke: INK, strokeWidth: 2.600 }))
    ]
  }
}
