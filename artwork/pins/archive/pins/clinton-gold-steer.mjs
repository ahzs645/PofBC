const BLACK = '#17130f'

export default {
  id: 'clinton-gold-steer',
  title: 'Clinton’s golden steer',
  place: 'Clinton',
  topic: 'towns',
  listings: ['840221869687'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', sculpted: true,
  size: [300, 262], mm: 18, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A steer’s head leans right out of this tiny gold pin, jaw dropped.',
  about: [
    'Clinton is cattle country, and its pin looks you in the eye. The steer’s head is modelled so deeply that the muzzle comes out well past the name beneath it.',
    'The whole pin is about as wide as a dime. The head rises from a sloping, rough-grained mount, over a black bar with the village’s name.'
  ],
  details: [
    { part: 'Muzzle', label: 'The muzzle', words: 'A broad shiny nose with deep nostrils, over a jaw that hangs open.' },
    { part: 'Ears', label: 'The ears', words: 'They stick straight out to the sides, and each is hollowed like a scoop.' },
    { part: 'Neck', label: 'The neck', words: 'Long cuts in the metal make the loose folds of the throat.' },
    { part: 'Name', label: 'Clinton B.C.', words: 'Plump raised letters sit in a black trough with a gold edge.' }
  ],
  links: [{ label: 'Clinton identity', to: { view: 'gallery', logos: 'collected-municipality-clinton' } }],
  backSeen: false,
  cut: 'M3 212.5L12 205Q60 185 84 173H91Q90 157 90 147Q84 135 84 125Q83 107 84 93Q86 81 90 75Q84 59 79 47Q70 42 64 39Q62 33 66 27Q64 21 70 11Q74 5 81 4Q84 -0.5 87 2Q96 1 101 3Q103 8 106 10Q128 7 150 9Q158 4 170 3Q185 0.5 196 0Q201 3 204 9Q209 15 208 21Q202 29 193 33Q188 41 187 47Q181 52 178 57Q182 65 187 69Q188 81 189 93Q190 117 189 142Q188 157 185 169Q192 173 200 171Q240 187 285 207L297 212.5Q300 213 300 216V259Q300 262 297 262H3Q0 262 0 259V216Q0 213 3 212.5Z',
  draw(k) {
    const m = k.metal
    const s = k.struck
    /** A raised part: its own closed shape in metal with a struck line round it. */
    const part = (d) => k.p(d, m, s, 1.8)
    const hair = (d, width = 1.4) => k.l(d, s, width)
    const cutIn = (d) => k.p(d, s)
    const word = (words, x, w) => k.text(words, { x, y: 253, h: 22.5, w, align: 'left', track: 0.12, font: 'varela-round-400', fill: m, stroke: m, strokeWidth: 2.2 })
    // The rough grain of the mount: short strokes that fall away from the neck on both sides.
    const grain = Array.from({ length: 96 }, (_, i) => {
      const x = 14 + ((i * 0.618) % 1) * 272
      const top = x < 91 ? 209 - (x - 12) * 0.44 : x > 186 ? 178 + (x - 200) * 0.42 : 210
      const y = Math.max(178, top + 3 + ((i * 0.7549 + 0.3) % 1) * (209 - top))
      const lean = x < 140 ? -1.6 : 1.6
      return y < 212 ? `M${x.toFixed(1)} ${(y - 3).toFixed(1)}l4 ${lean}` : ''
    }).join('')
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Mount', part('M2 214L12 205Q60 185 84 172H200Q240 187 285 207L298 214Z'), hair(grain, 1.1)),
      k.layer('Neck',
        part('M92 67Q84 83 84 97V125Q84 135 90 147L91 169Q104 185 114 196L118 205Q136 209 156 203L162 193Q176 181 185 169Q190 137 189 93L187 69Q180 63 178 55Z'),
        part('M176 59Q181 66 187 70Q190 97 189 117Q190 147 183 167Q178 169 174 165Q182 127 175 83Z'),
        part('M96 125Q99 147 95 167Q108 185 120 197Q138 201 156 195Q168 181 172 157Q170 143 162 131Q152 147 136 147Q116 145 108 127Z'),
        hair('M90 89Q88 113 92 137M96 97Q94 109 97 121M102 147Q104 163 112 177M112 149Q114 173 124 191M124 153Q126 175 132 195M137 153Q138 175 141 196M150 149Q152 171 150 193M162 143Q164 163 158 185M180 81Q184 107 182 137M178 137Q178 153 174 169M114 199Q136 206 159 197')),
      k.layer('Head',
        part('M91 49Q94 41 102 31Q104 19 108 9.5Q128 7 150 9Q162 17 168 31Q176 43 176 59Q176 81 168 95Q160 103 136 104Q112 103 103 89Q100 75 92 69Q88 57 91 49Z'),
        part('M107 11Q128 7 151 9Q158 17 154 29Q146 24 138 31Q128 23 118 31Q112 25 106 29Q104 19 107 11Z'), hair('M116 13L114 24M126 11V23M136 11L137 25M146 12L148 23M137 35V49M130 37Q128 44 122 50M144 37Q147 44 152 51M99 55Q104 63 104 73M172 55Q170 63 168 71'),
        part('M91 42Q99 34 108 40Q107 48 100 49Q93 49 91 42Z'), part('M154 40Q163 34 171 42Q169 49 162 49Q155 48 154 40Z'), cutIn('M94 45Q100 41 105 45Q100 49 94 45Z'), cutIn('M157 45Q162 41 168 45Q162 49 157 45Z')),
      k.layer('Ears',
        part('M107 10Q103 5 101 3Q94 1 87 2Q84 -0.5 81 4Q74 5 70 11Q64 21 66 27Q62 33 64 39Q72 43 82 46Q92 45 98 37Q107 27 107 10Z'), cutIn('M68 33Q76 24 91 26Q95 33 89 40Q80 43 68 33Z'), hair('M76 11Q72 17 72 23M84 9Q80 15 80 21M94 9Q92 15 90 20'),
        part('M156 8Q164 3 174 3Q186 0.5 196 0Q201 3 204 9Q209 15 208 21Q202 29 193 33Q186 41 177 42Q168 37 165 27Q162 17 156 8Z'), cutIn('M171 15Q184 8 196 12L205 16Q196 23 181 25Q184 18 171 15Z'), hair('M176 31Q186 31 194 27M170 8Q176 7 182 5')),
      k.layer('Jaw', part('M112 97Q110 125 118 135Q126 144 138 143Q150 141 156 132Q164 119 163 97Z'), cutIn('M116 99H150Q147 115 142 123Q134 128 126 124Q117 115 116 99Z'), hair('M122 134Q134 140 148 133')),
      k.layer('Muzzle',
        part('M104 85Q104 71 112 61Q122 52 136 52Q152 52 160 61Q169 73 168 85Q164 95 152 102Q136 108 120 102Q108 96 104 85Z'),
        part('M113 64Q124 57 136 57.5Q148 58 157 65Q154 81 149 89Q136 95 125 89Q118 79 113 64Z'),
        cutIn('M107 83Q106 76 110 73Q118 78 121 85Q120 92 116 92Q109 90 107 83Z'), cutIn('M156 77Q160 70 165 77Q167 85 163 89Q158 92 155 87Q153 82 156 77Z'),
        hair('M121 95Q137 101 153 94M137 91V97M126 65Q132 63 138 65M130 73Q138 70 145 73M131 81Q137 79 143 81')),
      k.layer('Name', k.p(k.rect(300, 49.5, 3, 0, 212.5), m, s, 1.2), k.p(k.rect(285, 40, 1.5, 7.5, 217.5), BLACK), word('CLINTON', 20, 170), word('B.C.', 213, 68)),
      k.layer('Rim', k.p(k.rect(293, 43.5, 2.5, 3.5, 215.7), 'none', m, 5), k.p(this.cut, 'none', m, 2.5))
    ]
  }
}
