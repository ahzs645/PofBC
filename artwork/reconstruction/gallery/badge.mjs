// BC History of Nursing Society photograph. Coordinates are on the entire
// 300 × 225 frame so that the relief can be checked against the original.
import { inscribe } from './type-on-curve.mjs'

const gold = '#dbae75', incised = '#80532f', light = '#fada9e', relief = '#b68048'

function badge() {
  const words = (label, positions) => inscribe(label, positions, { fill: incised, id: label.toLowerCase() })
  const left = words('PUBLIC', [
    [77.5,146.4,-20,5.3,7.5], [83.5,144.6,-18,5.9,7.9], [89.9,142.5,-21,5.9,8.4],
    [96.4,140.8,-19,5,8.1], [101.4,139.1,-19,3,8.4], [107,138.3,-15,5.7,8.3],
  ])
  const right = words('HEALTH', [
    [155,136.4,17,5.4,8.2], [161,138.5,17,5.5,8.1], [167,139.8,14,5.7,8.1],
    [173,140.5,13,4.8,8.1], [178.7,140.6,11,5.8,8.6], [185,142.4,18,5.6,8.6],
  ])
  const lower = words('SERVICE', [
    [113,192.6,11,6.8,8], [121,194.2,8,7,8.1], [129.9,194.9,2,7.6,8.2],
    [139,194.7,-3,8.4,8.1], [146.5,193.8,-7,4.2,8.1], [153,192.5,-12,7.1,8], [161,190.1,-16,6.9,8],
  ])
  return `<g transform="translate(-63 -19)" stroke-linejoin="round" stroke-linecap="round" fill="${gold}">
  <path id="plate" d="M77 103L77 80Q78 76 85 76L96 70L108 70H154Q158 63 168 69C178 72 184 69 185 83L188 96
    L158 119L155 133L157 160L151 177L151 185L122 191L114 172L112 142L109 124Z"/>
  <path id="rolled-edges" fill="${light}" d="M77 103V80L85 76L96 70L99 83L88 91L104 83Q108 88 97 99Z M157 68L164 68L166 78L172 81L160 85L165 98L156 96Z"/>
  <g id="rim" stroke="${relief}" stroke-width="1.6" fill="none">
    <path d="M85 76L85 86L97 80L94 72M78 91L99 81Q104 81 105 87L100 94M77 99Q86 101 86 95Q86 91 79 94"/>
    <path d="M163 69L165 78L182 82L181 76L168 73M159 85Q163 77 168 82L182 85Q186 89 184 96M182 86Q175 92 182 95"/>
  </g>
  <g id="wings">
    <path fill="${light}" d="M71 103C88 103 94 95 104 103Q115 114 133 115Q112 134 104 122Q97 124 91 118Q80 117 80 111Q75 110 71 103Z"/>
    <path d="M74 105L99 101L119 116L103 123L105 119L98 121L101 116L92 119L95 114L82 116L88 110L79 111Z"/>
    <path d="M133 116L150 108Q158 95 165 96L194 97Q194 101 187 105Q185 111 180 111Q177 117 171 117Q167 124 156 124L150 128Z"/>
    <g stroke="${relief}" stroke-width="1.35" fill="none">
      <path d="M72 104C94 112 89 94 115 112M80 111C95 110 98 105 113 114L101 121M89 117L104 111M106 124L117 116M113 124L122 118"/>
      <path d="M140 115C161 115 151 93 169 101Q188 105 194 97M151 116Q159 104 167 105L187 105M156 117L165 110L180 111M159 122L166 115L171 117"/>
    </g>
  </g>
  ${head}
  ${staff}
  ${ribbons}
  ${left}${right}${lower}
</g>`
}

const head = `<g id="crown-and-shield" stroke="${relief}" stroke-width="1.2">
  <path d="M116 58L109 46Q113 41 126 36L130 31L134 36Q147 40 151 45L144 57Z"/>
  <path fill="none" d="M111 48Q126 35 149 46M114 52L145 51M116 55L145 55M117 51L115 45M143 51L145 44M127 38L128 51L134 51L133 38Z"/>
  <path fill="${light}" stroke="none" d="M131 35Q145 39 151 45L149 46L131 38Z M111 47L118 51L115 52Z"/>
  <path d="M107 58L154 56L155 85Q156 91 134 91L115 91Q108 90 108 85Z"/>
  <path fill="none" d="M108 74L154 72M110 62L152 67M109 69L151 59M110 65L151 64M131 59L132 71"/>
  <path fill="${light}" stroke="none" d="M126 58L133 58L134 62L153 61L153 65L134 66L134 71L127 72L127 66L108 67L108 63L127 62Z"/>
  <path fill="none" d="M110 79Q115 76 120 78M140 76Q146 78 153 75M110 85Q116 83 119 85M142 82Q147 84 153 81M116 90L109 88M146 88L154 86"/>
  <path stroke="${light}" fill="none" d="M129 87L119 77M131 84L126 75M134 82L135 75M136 85L143 75M139 87L148 80"/>
</g>`

const staff = `<g id="winged-staff">
  <path fill="${relief}" d="M130 103Q128 97 133 94Q138 97 136 103L136 179L133 181Z"/>
  <path fill="${incised}" d="M133 103L133 178L135 180L134 102L136 100L133 96L131 100Z"/>
  <g stroke="${incised}" stroke-width="2.4" fill="none">
    <path d="M127 90C117 99 122 110 130 113M136 117C150 125 146 136 135 143S126 154 132 160M136 163L141 168"/>
    <path d="M139 88C152 96 147 109 132 115C119 122 120 135 130 140M137 144C145 150 141 157 134 161L129 168"/>
  </g>
  <path fill="${relief}" d="M125 94Q124 86 132 85L131 91Z M140 92Q135 90 135 84L141 86Z"/>
  <path fill="none" stroke="${light}" stroke-width="1.6" d="M131 88C114 101 132 112 130 111M128 120Q117 127 129 137M139 90Q157 103 134 111M136 118Q148 127 137 138M135 146L135 158M132 165L132 179"/>
</g>`

const ribbons = `<g id="scrolls" stroke-width="1.3" stroke="${relief}">
  <path d="M112 136Q132 141 119 162Q115 170 122 177L124 190L108 186Q108 181 115 174Q100 167 115 150Z M151 130Q146 141 147 150L155 160L147 171L149 189L165 182L158 172Q173 162 156 154L154 141Z"/>
  <path fill="${light}" d="M117 146Q128 155 116 160Q105 162 113 172Q125 179 119 186L109 184L115 175Q101 168 110 159Z M152 142Q144 150 154 156Q166 162 152 171Q147 176 149 183L147 177L150 168Q151 159 147 155Q141 147 152 142Z"/>
  <path fill="${light}" d="M89 149Q91 161 84 164Q78 166 77 156Z M178 146Q176 156 183 156L188 148Z"/>
  <path fill="${light}" d="M77 158Q77 151 92 150L115 144L116 135Q112 124 94 133C82 138 69 134 72 145Z"/>
  <path d="M150 128Q160 128 168 131C177 134 190 128 191 139L187 152Q187 148 178 148L164 146L150 142Z"/>
  <path d="M108 184Q132 191 162 179L167 193Q139 204 104 196Z"/>
  <path fill="none" stroke="${light}" d="M108 185Q137 192 160 180M108 196L126 198M152 129L168 133L181 134M77 161L86 158"/>
</g>`

export const publicHealth = {
  'bc-public-health-service-green-badge': {
    notes: 'The ribbons read PUBLIC, HEALTH and SERVICE. The photograph shows the badge of Monica Green, director of public health nursing. The Council’s letterhead has a different inscription.',
    fidelityNote: 'The relief is represented in four flat tones. The fine crown, flag, sun, scrolls and serpents are approximate at this scale. The letters use fitted Tinos Bold. The date describes the object.',
    body: badge,
  },
}
