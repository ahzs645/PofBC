import { inscribe } from './type-on-curve.mjs'

// Fit the two lines independently to the 200 px cover print. All coordinates
// refer to that full canvas. The earlier acknowledgements squeeze the circle.
const upper = [
  [26.56, 79.29, -75.25, 10.82, 12.93],
  [32.51, 64.4, -63.55, 11.79, 13.14],
  [39.33, 53.92, -53.1, 5.99, 13.15],
  [46.97, 44.18, -43.81, 11.58, 12.7],
  [56.59, 36.95, -33.84, 6.11, 13.09],
  [65.57, 31.76, -26.21, 8.04, 13.3],
  [79.68, 26.11, -15.84, 14.2, 13.09],
  [102.07, 23.65, 0, 10.83, 13.25],
  [115.7, 25.27, 11.69, 11.87, 13.32],
  [129.5, 29.87, 21.79, 9.84, 13.04],
  [141.76, 36.17, 32.63, 12.28, 13.68],
  [154.01, 46.06, 44.99, 14.17, 13],
  [164.44, 59.24, 56.57, 9.74, 12.97],
  [169.47, 68.52, 65.59, 5.49, 13.46],
  [172.83, 79.87, 75.28, 12.54, 12.62]
]
const lower = [
  [24.68, 108.48, 83.79, 18.08, 13.69],
  [27.91, 123.41, 71.45, 5.76, 13.19],
  [32.56, 134.68, 63.33, 13.27, 13.12],
  [41.27, 147.21, 51.43, 10.98, 13.25],
  [55.56, 161.15, 36.62, 12.26, 13.26],
  [69, 168.61, 24.81, 11.83, 13.11],
  [81.13, 172.91, 14.26, 12.61, 12.59],
  [94.29, 174.67, 4.46, 9.93, 13.28],
  [107.88, 174.68, -6.88, 10.45, 13.18],
  [127.31, 170.13, -20.98, 10.82, 13.25],
  [141.43, 162.84, -33.42, 13.1, 13.06],
  [154.08, 153.16, -43.89, 13.07, 13.5],
  [164.03, 140.04, -57.77, 13.59, 13],
  [170.6, 126.7, -66.42, 10.77, 13.44],
  [173.92, 115.66, -77.31, 5.81, 13.09],
  [175.57, 104.05, -88.62, 10.95, 13.53]
]

// The clustered highlights, overlapping edge and taper are legible in
// both impressions. Individual berry outlines are approximate.
const fruit = [
  [104, 64, 3.9], [109.5, 66, 3.2], [96, 67, 3.5], [114, 70, 2.7],
  [89.5, 75, 3.2], [96, 72.7, 3.6], [103, 71, 4.3], [108.9, 72.1, 3.1],
  [115.3, 75, 3.4], [110.3, 75.6, 2.6], [95, 80, 4.1], [101, 78.4, 3.6],
  [87.7, 86, 3.6], [98.4, 84.2, 3.2], [104.7, 83.5, 3.9], [109, 86.5, 3.4],
  [114.4, 89, 3.1], [110.8, 92.8, 3.9], [87.1, 93, 3.8], [90.6, 91.7, 3.9],
  [100.9, 90.2, 3.7], [96.4, 96.8, 4], [116.5, 94.2, 3.1], [86, 98.5, 3.5],
  [90, 97.3, 3.4], [100.9, 96.1, 3.7], [107.4, 98.4, 4], [115.6, 100.5, 3.7],
  [87.3, 102.1, 3.2], [93, 101.8, 3.4], [99.7, 101.3, 3.4], [113.7, 106, 3.7],
  [89, 108.2, 3.4], [93.4, 108.4, 3.8], [100.1, 106.6, 3.9], [107.3, 105.2, 4],
  [89.8, 114.3, 3.8], [96.6, 114, 4], [104.5, 113.4, 4], [110.7, 112.9, 3.6],
  [118.6, 111.6, 3.9], [119.4, 117.3, 2.5], [90.5, 120.1, 3.7], [99, 120.9, 3.9],
  [106.5, 119.1, 3.8], [113.3, 117.2, 3.5], [91, 126.1, 3.3], [99.9, 128.4, 3.3],
  [105.4, 125.4, 3.7], [110.9, 124, 3.4], [95.7, 129.7, 3.2], [87.4, 131.9, 3],
  [91.4, 132.8, 3], [82.6, 134.6, 2.7], [100, 134.3, 3.5], [93.4, 137.1, 3.6],
  [84.8, 138.4, 3], [81.2, 138.7, 2.3], [89.1, 139.5, 2.9],
  [106.3, 78.7, 3.8], [116.7, 82.9, 3.9], [93.5, 79.8, 3.6], [97.1, 87.1, 3.4]
]

const gradient = (id, colours, radial = false) => {
  const type = radial ? 'radialGradient' : 'linearGradient'
  const axis = radial ? 'cx="33%" cy="27%" r="76%"' : ''
  const stops = colours.split(' ').map((s, i, list) =>
    `<stop offset="${+(i / (list.length - 1)).toFixed(3)}" stop-color="#${s}"/>`).join('')
  return `<${type} id="${id}" ${axis}>${stops}</${type}>`
}

function illustration() {
  return `<defs>
    <clipPath id="roundel"><circle cx="100" cy="99.5" r="62.5"/></clipPath>
    <radialGradient id="sky" cx=".5" cy=".61" r=".635">
      <stop stop-color="#f5f1ff"/><stop offset=".58" stop-color="#a7aada"/><stop offset="1" stop-color="#594980"/>
    </radialGradient>
    ${gradient('wine', 'eae2f1 c28aa2 994d6c 641339 360322 190111', true)}
    ${gradient('vine', 'dceda8 93a14e 447029 121e0e', true)}
    ${gradient('glass', 'b7b8d0 f6faf9 b2b5dc 7679a6 9395c1 eeeaf0 c6c6dc')}
    ${gradient('bottom', '514d55 b0aebb 444768 ecebf3 fbfdfb')}
    ${gradient('light', 'e8c885 b7a689 403b35')}
    ${gradient('stalk', '4f381f b7b572 554d39')}
  </defs>
  <g id="vignette" clip-path="url(#roundel)" fill-rule="nonzero">
    <circle cx="100" cy="99.5" r="63" fill="url(#sky)"/>
    <path fill="#060305" d="M30 136.2H170V166H30Z"/>
    <path fill="url(#light)" d="M75 152.2H120C132 151 136 144 143 137H150Q129 167 75 152.2Z"/>
    <path fill="#171319" d="M92 148Q118 154 136 141Q128 151 117 152H81Z"/>
    <g id="beaker">
      <path fill="url(#glass)" fill-opacity=".67" stroke="#262339" stroke-width=".8" d="M70.8 75Q98 65 130.7 74V138C129 151 73 152 70.8 138Z"/>
      <path fill="url(#bottom)" stroke="#100e18" stroke-width=".74" d="M71 137C72 132 128 132 130.6 137Q131 148 100 149Q72 148 71 137Z"/>
      <ellipse cx="100.1" cy="137.2" rx="25.1" ry="6.8" fill="url(#glass)"/>
      <path fill="#ffffff" d="M73 135V86Q73 79 77.8 81L77.5 96L75 106V84L74.5 130ZM79 85L79.9 82Q81 80 81 88V131H79.4ZM125 108L127.4 109V136Q125 142 118 142Q127 139 125 108Z"/>
      <path fill="none" stroke="#595069" stroke-width=".42" d="M74.2 92V133Q72 145 94 145M122.6 109L122 135M128 109L128.5 139"/>
      <path fill="#10081a" d="M82 141Q87 126 108 128L113 137L119 139L100 138L106 140L94 140L103 142L83 142Z"/>
    </g>
    <g id="leaves" stroke="#10100d" stroke-linejoin="round" stroke-width=".89">
      <path d="M112.1 67C117 49 110 42 105 37L116 38L115 49L119 44L126 42L130 43L123 44L121 48L117 49L114 61L117 59L114 68Z" fill="url(#stalk)"/>
      <path fill="url(#vine)" d="M108 62Q105 60 101 57L105 55L104 53L107 51L106 47L108 46L103 44L103 45L100 43L99 45L95 42L94 47L92 46L93 52L90 50L91 52L86 50L87 52L83 52L84 53L80 55L81 56L78 58L79 59L75 66L80 70L87 67L88 69L92 66L92 68L97 64L99 66Z"/>
      <path fill="#343315" d="M80 63Q90 56 100 60L93 56L99 57L96 48L104 55L101 56L108 61L94 64L97 62Z"/>
      <path fill="none" stroke-width=".5" d="M92 58L81 56M98 55L99 48M98 52L104 48M75 68Q69 66 69 64M110 58C116 50 104 48 106 54Q108 56 108.3 53"/>
      <path fill="#c7bb83" d="M65.5 44.5L67.4 44L88 81L86.1 82Z"/>
      <path fill="none" stroke-width=".52" d="M69 54C60 51 71 65 65 61L65.4 58M72 54L74 53"/>
    </g>
    <g id="bunch">
      <path fill="#2a011d" d="M81 140L90 125L85 87L88 72L103 60Q119 59 119 89L120 115L109 129L90 142Z"/>
      ${fruit.map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#wine)" stroke="#320820" stroke-width=".42"/>`).join('\n      ')}
    </g>
    <g id="lip" fill="none" stroke="#3c3244" stroke-linecap="round">
      <path stroke-width="2" d="M95 66C75 67 66 70 70 76Q73 78 85 79C94 79 91 91 99 85Q102 80 109 80C136 80 139 68 121 68"/>
      <path stroke="#f3f3f8" stroke-width="1.36" d="M91 66C75 67 67 70 70.5 75.6Q73 77.8 85 78.6C94 78.6 91.9 90 98.4 84.8Q102 79.5 109 79.5C134 79 137 69 121 68"/>
      <path stroke="#fff" stroke-width=".51" d="M82 68C76 68 71 73 74 74L83 77M99 83Q103 78 108 78"/>
    </g>
    <g stroke="#131316" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path stroke-width=".94" d="M113 68C122 56 131 71 119 77C113 80 130 89 130 74M121 82L125 90"/>
      <path stroke-width=".72" d="M88 89C83 97 64 93 57 101C51 107 55 116 63 112C70 107 64 103 59 109M64 96C64 91 53 92 58 97L60 95M114 120Q122 127 111 129T111 135"/>
      <path fill="url(#vine)" stroke-width="1.12" d="M119 89L123 86L126 86L128 89C136 78 146 85 144 86L143 89L149 91L146 94L148 95L145 96L147 100L145 100L147 105L145 104L146.4 116L142 113L141 115L138 112L136 113L132 109L131 110L128 107L126 107L124 105L122 107L122 103L119 101L120 98L117 96L120 94Z"/>
      <path fill="url(#vine)" d="M84 101L83 98L79 96L76 97L74 96L70 99L68 102L71 102L66 105L68 107L66 109L67 111L63.8 120L68 118L70 120L72 117L75 119L78 117L80 118L84 115L85 110L84 104Z"/>
      <path stroke-width="1.13" d="M127 87Q136 103 145 113M130 94Q135 89 147 92M133 97Q136 93 145 97M139 105L145 104M78 99Q77 110 67 118M76 105L69 103M73 109L75 116"/>
      <path stroke-width=".56" d="M126 88Q122 86 119 93M129 91Q123 88 120 96M132 95Q125 95 126 105M136 101Q134 101 133 108M129 91Q134 84 143 86M138 104L142 98L146 100M72 107L80 111M71 112L67 111M76 108L81 101"/>
    </g>
  </g>`
}

function crest() {
  const type = { type: 'tinos-400', fill: '#fffdfa' }
  return `<g id="rim">
    <circle cx="100" cy="99.5" r="91.2" fill="#100b13"/>
    <circle cx="100" cy="99.5" r="89.15" fill="#fff"/>
    <circle cx="100" cy="99.5" r="87.38" fill="#52001d" stroke="#0c0711" stroke-width="1.2"/>
    <circle cx="100" cy="99.5" r="64.1" fill="#120915" stroke="#fff" stroke-width="1.42"/>
  </g>
  ${inscribe('BRITISH COLUMBIA', upper, { ...type, id: 'province' })}
  ${inscribe('WINE GRAPE COUNCIL', lower, { ...type, id: 'council' })}
  ${illustration()}
  <path id="tendril" fill="none" stroke="#100a0b" stroke-width="1.53" d="M121.8 108Q143 118 140.6 139C138 153 105 148 114 169"/>
  <path fill="none" stroke="#715442" stroke-width=".75" d="M139 142C133 152 106 150 114 168"/>`
}

export const grapeCouncil = {
  'bcwgc-grape-crest-2017': {
    notes: 'Both the August 2014 acreage report and the 2017 crop report show a bunch of grapes in a glass beaker. The lower tendril curls over the white ring between GRAPE and COUNCIL.',
    fidelityNote: 'Preliminary. The 31 outlined Tinos capitals follow the spacing of the cover. The overlapping berries, leaf edges, glass highlights and ends of the vine are approximate.',
    body: crest,
  },
}
