import { BADGE, colourBadge } from './bc-parks-flag.mjs'
const NAVY = '#24285c'
const RED = '#d5452c'
const SNOW = '#cfccc6'
const FAR = '#7e809f'

export default {
  id: 'bc-parks-more-to-explore',
  title: 'BC Parks, More to Explore',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['800368574720'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'usual', ground: NAVY,
  blurb: 'Range after range under a red sky, with the parks’ badge hung up like a sun.',
  about: ['“More to Explore” is an invitation, and the picture backs it up: one grey ridge behind another, right across the button.', 'The parks’ flag badge hangs in the middle of the red sky, in its full colours of navy, red and yellow.'],
  details: [
    { part: 'Mountains', label: 'The ranges', words: 'Pale peaks in front and slate ones between them fade down into navy.' },
    { part: 'Badge', label: 'The flag badge', words: 'The province’s flag in colour, with a yellow sun and red and navy bars.' },
    { part: 'Slogan', label: 'More to Explore', words: 'Slab-serif italics with a rule beneath, in the same grey as the snow.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: {}, backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(300, 300), NAVY)),
      k.layer('Sky', k.p('M22.5 126A129.5 129.5 0 0 1 275.5 126L262 135H36Z', RED)),
      k.layer('Mountains',
        k.p('M97 135L103 131L108 130L113 126L117 122L121 123L125 124L131 130L136 133L140 134L146 128L152 131L158 129L163 128L168 124L172 121L176 120L181 125L185 128L189 131L194 131L200 135L208 130L215 128L222 129L227 127L233 124L240 128L262 130L276 134L277 145L271 150L263 153L258 152L254 156L248 161L241 157L232 160L225 156L219 155L208 153L203 149L196 145L191 149L186 154L176 157L170 154L166 160L162 159L157 154L149 154L141 152L137 153L131 145L125 146L119 144L113 139L107 136L104 140L99 139Z', FAR),
        k.p('M20.5 145L23 121L31 118L39 115L43 111.500L48 114L57 121L63 121L70 118.500L76 124L83 128.500L90 125L93 126L98 124L106 130L101 134L96 136L91 133L87 131L83 131L79 135L73 137L69 136L64 133L60 131.500L55 131L50 129L46 125L42 129L39 133L34 136L29 141Z', SNOW),
        k.p('M133 130L139 128.500L143 124L148 121.500L153 126L157 131L153 138L148 140L143 137L139 134Z', SNOW),
        k.p('M189 129L195 125L199 119L205 120L210 115L216 114L220 109L227 106L233 110L236 111L240 111L246 116L251 120L258 118L265 120L273 119.500L275 127L276.5 144L275 136L268 133L262 135L252 134L243 133L239 127L233 125L226 128L222 129L213 129L208 134L203 136L197 133L194 130Z', SNOW)),
      k.layer('Badge', ...colourBadge(k, { x: 104.5, y: 26, w: 82.5, ink: NAVY, paper: '#ece8dd', red: RED, sun: '#f0b429' })),
      k.layer('Slogan',
        k.text('More  to', { x: 73, y: 187, h: 26, w: 146, align: 'left', font: 'arvo-700i', fill: SNOW }),
        k.text('Explore', { x: 72.5, y: 225.5, h: 26, w: 146, align: 'left', font: 'arvo-700i', fill: SNOW }),
        k.p('M74 242L219 235.500V239L74 245.500Z', SNOW))
    ]
  }
}
