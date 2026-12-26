const WHITE = '#f0eeea'
const BLACK = '#141414'

export default {
  id: 'ocean-wise-fish',
  title: 'Ocean Wise fish', place: 'Vancouver',
  topic: 'towns',
  listings: ['227566111270'],
  kind: 'round', size: [300, 300], mm: 32, sizeFrom: 'usual', ground: BLACK,
  blurb: 'A wide-eyed fish and two rolling waves, cut from plain black and white.',
  about: ['This is the fish of Ocean Wise, the Vancouver Aquarium’s program for sustainable seafood.', 'There is no name on the face. The fish and its waves do all the talking, and the web address hides on the black edge.'],
  details: [
    { part: 'Fish', label: 'The fish', words: 'Its profile is the white left over between black shapes. The curved line behind the eye is a gill.' },
    { part: 'Waves', label: 'The waves', words: 'Two dark crests roll under the fish, and its back runs into a third.' }
  ],
  links: [],
  edgeText: { text: 'vancouver aquarium oceanwise.ca', at: 180, cap: 1.05, color: '#f0eeea' },
  backSeen: true, backStory: 'The back is open tin with a wire sprung under the ring.',
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), BLACK)),
      k.layer('White disc', k.c(150, 150, 138, WHITE)),
      k.layer('Fish', k.move(-1.700, 6.100, [
        k.p('M186 24C165 18 125 20 95 38C55 62 28 105 26 150C25 172 30 188 39 203C52 184 70 168 97 167.500C130 168 145 188 165 200C188 215 215 215 240 206C258 198 272 186 279 173C240 175 200 172 166 163C190 155 203 138 203 112C202 95 195 82 186.500 75C183 73 179.500 76 181 79.500C190 88 195 100 195 112C195 132 183 150 155 158.500C130 162 90 150 68 140C57 134 51 130 51 126C52 122 58 121 69 120.500C64 116 62 114 62 110C64 102 80 90 95 79.500L132 51C150 42 170 34 186 24Z', BLACK),
        k.c(122.5, 77, 27.4, BLACK), k.c(122, 77.500, 18.8, WHITE), k.c(122.5, 75.500, 13.4, BLACK), k.p('M122.500 77L121 61.500L132.500 65.500Z', WHITE)
      ].join(''), 0.979)),
      k.layer('Waves', k.move(-1.700, 6.100, [
        k.p('M56 227C75 212 100 200 125 201C160 203 185 240 223 248L206 257C165 245 150 214 118 214C95 214 82 222 69 240Z', BLACK),
        k.p('M105 260Q145 236 184 264Q145 273 105 260Z', BLACK)
      ].join(''), 0.979))
    ]
  }
}
