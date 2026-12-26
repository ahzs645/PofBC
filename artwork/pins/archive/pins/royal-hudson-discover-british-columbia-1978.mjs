const PAPER = '#f3f2f0'
const INK = '#1f2023'
const BLUE = '#1d86cf'
const PINK = '#c63d83'
const GREEN = '#17664f'
const ID = 'royal-hudson-discover-british-columbia-1978'

export default {
  id: ID,
  title: 'Royal Hudson, Discover British Columbia Tour 1978', place: 'British Columbia', topic: 'transit',
  listings: ['178548095510'],
  kind: 'round', size: [300, 300], mm: 58, sizeFrom: 'ruler', ground: PAPER, when: '1978',
  blurb: 'The Royal Hudson steams out of the mountains at sunset.',
  about: [
    'In 1978 British Columbia sent its favourite steam engine on tour to invite people home. The Royal Hudson fills the foot of this button, head on, with BRITISH COLUMBIA across its front.',
    'Behind it the Coast Mountains fall away on both sides, green forest below and a sky ruled in orange above. The white space in between is steam, and the words sit right in it.'
  ],
  details: [
    { part: 'Engine', label: 'The Royal Hudson', words: 'The smooth round nose carries a crown over the headlight and a name board below.' },
    { part: 'Sky', label: 'The sunset', words: 'Red lines over yellow make the orange, and a low white sun sits on the left-hand ridge.' },
    { part: 'Words', label: 'Discover British Columbia', words: 'Heavy, close-set letters in pink and bright blue.' },
    { part: 'Trackside', label: 'The trackside', words: 'Gravel and grass break up into a storm of black and white flecks.' }
  ],
  links: [],
  backing: {}, backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const line = (words, x, y, h, w, fill) => k.text(words, { x, y, h, w, font: 'arimo-700', fill, stroke: fill, strokeWidth: 1 })
    let stripes = ''
    for (let y = 40; y < 182; y += 3.100) stripes += `M-5 ${y.toFixed(1)}H305`
    return [
      k.layer('Ground', k.p(k.rect(300, 300), PAPER)),
      k.layer('Sky', `<clipPath id="hudson-sky"><path d="${k.traced(ID, 'orange')}"/></clipPath>`, k.p(k.traced(ID, 'orange'), '#f4ac38'), `<g clip-path="url(#hudson-sky)">${k.l(stripes, '#d4622b', 1.300)}</g>`),
      k.layer('Forest', t('green', GREEN), k.p('M-5 212L14 206L20 240H-5ZM286 199L305 196V236L270 241Z', GREEN)),
      k.layer('Trackside', k.p('M-5 239H305V305H-5Z', INK), t('specks', PAPER)),
      k.layer('Engine', t('black', INK), k.l('M133 184Q131 206 144 214Q158 219 169 210Q176 200 172 184', PAPER, 1.700), k.c(155, 197, 3.600, PAPER), k.p('M148 175L151 178L153 173H157L159 178L162 175L161 184H149Z', PAPER),
        k.p(k.rect(51, 7.500, 1.5, 133.500, 226), INK, PAPER, 1), k.text('BRITISH COLUMBIA', { x: 159, y: 231.800, h: 4.200, w: 46, font: 'tinos-700', fill: PAPER }), k.l('M139 238H184V241H139', PAPER, 1)),
      k.layer('Words', line('Royal Hudson', 152, 66.500, 18, 163, PINK), line('DISCOVER', 153.500, 101, 25, 174, BLUE), line('British Columbia', 155, 121.500, 15, 166, BLUE), line('Tour 1978', 152.500, 140, 14.500, 94, BLUE))
    ]
  }
}
