const NAVY = '#14266c'
const SAND = '#ecca88'
const DUNE = '#d6aa50'
const PINK = '#e3bfa6'

export default {
  id: 'white-rock-do-it-in-the-sand',
  title: 'White Rock, Do It in the Sand', place: 'White Rock',
  topic: 'towns',
  listings: ['880129547507'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'A pail, a shovel and a cheeky slogan from White Rock’s beach.',
  about: ['White Rock is all about its beach, and this button knows it. “Do it in the sand” tumbles down the face in fat western letters.', 'What you do, of course, is dig. A child’s shovel leans on a pail half buried in the dune, and every grain has been dotted in by hand.'],
  details: [
    { part: 'Slogan', label: 'Do it in the sand', words: 'The words sit in one pale cloud with a wobbly edge, and the last letter bumps into the rim.' },
    { part: 'Pail', label: 'Pail and shovel', words: 'The pail lies on its side in the dune, with its wire handle thrown up behind the shovel.' },
    { part: 'White Rock', label: 'White Rock B.C.', words: 'The town’s name curves along the foot of the dune.' }
  ],
  links: [{ label: 'White Rock identity', to: { view: 'gallery', logos: 'collected-municipality-white-rock' } }],
  backSeen: true,
  draw(k) {
    const t = (name) => k.p(k.traced('white-rock-do-it-in-the-sand', name), NAVY)
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), NAVY)),
      k.layer('Beach', k.c(150, 149.5, 136.5, PINK), k.c(150, 149.5, 133.2, NAVY), k.c(150, 149.5, 129.8, SAND),
        k.p('M52 212L57 205L69 200L71 212L74 222L84 228H93L97 219L104 213L111 219H126L118 211L112 204L115 196L116 190L123 188L124 178L135 177H146L152 182L166 188L180 203L192 214L205 219H220L232 212L245 210L263.800 212A129.800 129.800 0 0 1 45 226Z', DUNE)),
      k.layer('Cloud', k.p('M41 79L52 77L60 75L66 77L72 80L80 75L88 74L95 79L101 69L105 67L104 55L99 47L103 43L112 37L122 36L135 37L145 46L152 37L161 33L172 37L183 44L187 36L200 35L210 38L222 37L228 40L234 47L243 53L240 57L233 55L233 69L237 71L233 80L210 79L207 90L200 92L202 100L210 103L209 115L222 114L232 122L240 114L252 116L260 114L278 115L284 126L286 150L281 161L262 162L245 161L235 159L225 162L205 162L195 159L185 163L165 162L152 160L145 153L146 145L150 140L145 130L147 122L140 120L136 112L136 100L129 98L129 113L133 121L118 122L106 121L105 110L109 102L108 97L98 96L94 90L94 120L80 122L75 118L68 123L50 122L35 124L32 115L37 105L36 88L30 97Z', PINK)),
      k.layer('Pail', t('lines')),
      k.layer('Slogan', t('slogan')),
      k.layer('White Rock', t('place'))
    ]
  }
}
