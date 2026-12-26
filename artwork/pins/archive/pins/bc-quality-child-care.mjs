const YELLOW = '#f6d714'
const NAVY = '#20266f'

export default {
  id: 'bc-quality-child-care',
  title: 'I Support Quality Child Care',
  place: 'British Columbia',
  topic: 'public',
  listings: ['114626144120'],
  kind: 'round',
  size: [300, 300], mm: 50, sizeFrom: 'ruler', ground: YELLOW,
  blurb: 'Bright yellow, with a message in pen strokes and one very loud word.',
  about: ['The Ministry for Children and Families asked people to wear their support for good child care, on a button too yellow to miss.', 'Flowing pen lettering carries most of the sentence. Then “Quality” arrives in wide, heavy capitals to make the point.'],
  details: [
    { part: 'Message', label: 'I Support Quality Child Care', words: 'The slanted strokes look written with a broad nib. The big plain word between them does the shouting.' },
    { part: 'Ministry', label: 'The ministry', words: 'B.C. Ministry for Children and Families curves along the bottom in small black letters.' }
  ],
  links: [],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), YELLOW)),
      k.layer('Message', k.p(k.traced(this.id, 'words'), NAVY)),
      k.layer('Ministry', k.arcText('B.C. Ministry for Children and Families', { cx: 150, cy: 150, r: 131.5, h: 10.6, track: 0.12, at: 181, span: 134, inside: true, font: 'arimo-700', fill: '#17171c' }))
    ]
  }
}
