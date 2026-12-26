const NAME = 'artwork/bc-ferries/current-blue.svg'

export default {
  id: 'bc-ferries-silver-disc',
  title: 'BC Ferries silver mountain disc', place: 'British Columbia',
  topic: 'transit',
  listings: ['136326168376'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 227], mm: 28, sizeFrom: 'usual', ground: '#5b6167',
  blurb: 'Snowy peaks and a long ferry in dark-toned silver, like a small coin of the coast.',
  about: [
    'No colour at all here, only silver and shadow. A mountain range rises in the middle of the disc and a ferry slides in front of it, too long for the circle to hold.',
    'The BC Ferries name with its double wave shows up twice, once in the sky and once along the hull, with British Columbia curved underneath.'
  ],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'Bright peaks stand out against a darkened sky.' },
    { part: 'Ferry', label: 'The ferry', words: 'The hull runs clear across the pin and out past both edges, with the company’s name on its side.' },
    { part: 'Name', label: 'BCFerries', words: 'The company’s current lettering, with two waves rolling into the B.' },
    { part: 'Province', label: 'British Columbia', words: 'The province’s name follows the curve below the ship.' }
  ],
  uses: [NAME],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'pebbled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M35.284 122A113 113 0 1 1 260.716 122Q266 128 274 128H284Q291 130 293 138Q304 146 297 154Q290 163 280 163H249.820A113 113 0 0 1 46.180 163H8Q0 162 0 153Q0 146 6 142L13 131Q17 126 25 125Q32 125 35.280 122Z',
  draw(k) {
    const S = k.struck
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Sky', k.p('M46 120A102 102 0 0 1 250 120V128H46Z', S), k.p('M57 163H239A102 102 0 0 1 57 163Z', S), k.p('M93 163H203A74 74 0 0 1 93 163Z', k.metal)),
      k.layer('Mountains',
        k.p('M54 118L58 98L60 73L73 65L80 73L93 70L100 82L108 84L118 75L127 80L150 75L157 64L163 61L169 69L175 77L192 84L186 76L190 69L203 76L213 86L226 87L240 80Q246 92 246 108L225 106L238 114H212L204 108H112L122 124H88L84 112L72 110Z', k.metal),
        k.p('M60 104L74 100L90 92L103 86L98 90L82 102L70 110H62ZM108 85L112 88L122 83L118 80ZM196 84Q212 98 236 106L244 105V96Q220 94 204 80Z', S), k.p('M108 110H206L210 117H114Z', S),
        k.l('M66 74L74 84L70 94M160 70L156 80L164 84M134 84L130 104M146 82L150 104M168 84L172 104M184 88L190 104M118 92L114 104M92 74L88 86M202 96L212 112M96 104H102', S, 1.8)),
      k.layer('Name', k.reuse(NAME, { x: 85, y: 37, w: 116, h: 17, all: k.metal })),
      k.layer('Ferry',
        k.p('M41 121H118L124 126H147L150 118L206 116L214 113H236L238 126L262 128Q272 131 284 128Q291 130 293 138L299 146L296 156Q290 163 280 163H8Q0 162 0 153Q0 146 6 142L13 131Q17 126 25 125Q34 125 41 121Z', k.metal, S, 1.6),
        k.l('M20 129.500H284M14 138.500H290', S, 1.8), k.repeat(23, (i) => k.p(k.rect(6, 2.6, 1.2, 20 + i * 11, 132.500), S)), k.repeat(6, (i) => k.p(k.rect(3, 4, 0, 158 + i * 9, 120), S)), k.l('M218 116V124M225 115V124M232 115V124', S, 1.8), k.p('M272 141L294 138L297 147L290 151L274 147Z', S),
        k.reuse(NAME, { x: 100, y: 143.500, w: 72, h: 10.500, all: S })),
      k.layer('Province', k.arcText('British Columbia', { cx: 148, cy: 114, r: 96, h: 14, inside: true, at: 180, span: 99, font: 'libre-franklin-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 }))
    ]
  }
}
