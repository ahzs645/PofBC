import { place } from './layers.mjs'
import { published } from './native.mjs'

// The earlier rendering uses a thin white surround and plain black type.
// Use the large web header to resolve the small cut-ins under the peaks.
function chilliwack(early) {
  const ridge = 'M23 110C22 103 31 99 38 94C58 78 80 45 98 56C106 61 111 45 115 27C120 3 129 -.2 151 7.4C163 11.6 175 20.6 194 31.6C213.4 54.9 235.5 61 254.4 64.7C264.3 58.1 248.7 30.4 283.8 30.7C299.1 33.2 315 24.4 331 26.9C351 29.6 369.3 75.2 390.6 88.4Q408.3 99.6 399.3 112.1C392.8 117.6 358 92 349 75.8C342 63.6 338 42.5 325 55.5C303.4 80 301.4 57 287.2 54.6C279.5 53.3 272.7 59.4 267.2 82L256 113C234.3 121.4 217.5 122 243.5 98.2L250 79.9C194 71.7 201 38.7 156.4 39.3C145 36.9 143.4 35.7 131.3 44C123 49.2 126.6 63.7 107.6 93.1C96.3 116.1 72 115.5 86.3 100.1L102.9 80.6C107.4 74.6 100.3 63.7 80.8 72.7C64 80.9 30.5 135.6 23 110Z'
  const water = 'M23.2 126.9C32.5 97.8 163.6 142.8 242.6 199Q270 221 242.3 220.8C196 215.7 185.6 201 162.5 182.3C127 150.8 22 138.8 23.2 126.9ZM225.1 175.5C258.6 130.5 288.6 119.5 397.3 115.7C407.9 117.6 389.8 128.7 350.4 138.5C313 148.6 294 155 269.2 178C258.7 190.1 210.9 196 225.1 175.5Z'
  const highlights = 'M23.6 112C33.7 124.7 68 71.3 85.9 70.3C70.5 71.5 62.6 81.4 48 97.3Q32.9 114.2 23.6 112ZM83 108Q89 115.6 108 90Q94.3 117.2 83 108ZM120 14Q127.7 -4.9 156 9.8Q180 20.6 194 31.6Q219 59.8 254.4 64.7C201.6 57.5 148 -8.4 120 14ZM306.4 29.5C319 26 335 20 348 37C371 64.2 372 75.2 390.6 88.4Q408.3 99.6 399.3 112.1C401.2 100.2 394 98.4 373.4 84.2C360.4 74.2 348 23.1 306.4 29.5Z'
  const shadows = 'M23.2 126.9C43.7 137.8 133 145.2 179.1 186.6C198.3 206.1 212.1 213.8 242.3 217.7Q254.6 219.4 256 215.1C254 229.4 191 212.1 162.5 182.3C127 150.8 22 138.8 23.2 126.9ZM225.1 184.9Q247 188.2 254.1 181.2C309 130.6 352 143.7 400.7 117.3C396 127.9 359 136.4 350.4 138.5C313 148.6 294 155 269.2 178Q249.7 196.3 225.1 184.9Z'
  const c = 'M139.25 84V93.1C118.4 81.8 108.9 96.3 108.9 111.3C108.9 131.7 122.1 139.7 138.8 131.8V140.2C115.7 149.4 98.8 136.9 98.8 111.8C98.8 89 114.7 74.8 139.25 84Z'
  const letters = `<path d="${c}M147.3 81.2H158.7L170.3 111.3L183.3 81.2H193L174.7 120.3V143H165V120.4Z"/><path transform="translate(101.5 0)" d="${c}"/><path d="M249 81.1H259.8L270.4 132.3L283.4 81.1H294.3L305.9 132.5L317.1 81.1H326.3L311 143H300.1L288.7 94L277 143H264Z"/>`
  if (early) {
    // The guide reduces the line weights, especially on the left slope.
    const earlier = 'M2 35.4C12.6 28 16.6 16.5 24.9 20.2C29.3 22 30.3 11.6 32.6 6Q34.7 .7 40.5 3.9C57 9.9 54.2 19.4 74.05 23.1C78.7 24.2 72.9 11.8 84.5 11.8Q92 11.8 97.8 10.1C104.3 8.7 109 26.7 117.4 30Q121.8 31.8 119.3 35.7C100.7 28 104.2 7.8 94 19Q91.5 22 87.5 18.1C79 13 79.3 23 74 32.7L74.8 26.35C57 21 55 11.2 44.8 12.4C32.1 8 31.7 18.6 28.3 25.8Q22.5 37 20.1 34.8Q30.2 23 25.6 22.4C18 19 10.7 33.7 2.8 36.4ZM66.4 37L70.3 32L73 37Z'
    const stream = 'M2 41Q1 37.8 20.3 41.5C39.2 46.1 69.8 62.3 74.4 70.3Q60.1 70 53.8 64.3Q33.2 48.6 19.2 46.8Q9.3 45 2 41ZM65.2 58.6C78.9 39.9 94.4 41.6 119.5 38C107.2 43.9 86.2 49.2 79.4 57.1Q75.1 62.1 65.2 59.6Z'
    return [
      '<g stroke="#fff" stroke-linejoin="round" stroke-width="2.3" paint-order="stroke">',
      `<path id="peaks" fill="#056839" d="${earlier}"/>`,
      `<path id="water" fill="#25aae1" d="${stream}"/>`,
      place('<g id="cycw" stroke-width="3.5">' + letters + '</g>', [-5.114, 5.48, .298638, .265472]),
      '</g>',
    ].join('\n')
  }
  return `<path id="peaks" fill="#056839" d="${ridge}"/>
<path id="highlights" fill="#0a9c57" d="${highlights}"/>
<path id="water" fill="#25aae1" d="${water}"/>
<path id="shadows" fill="#1e88b4" d="${shadows}"/>
<g id="letter-shadow" transform="translate(2.65 4)" fill="#02301a" stroke="#02301a" stroke-width="3">${letters}</g>
<g id="cycw" fill="#fff" stroke="#00250e" stroke-width="2.25">${letters}</g>`
}

function mapleLeaf() {
  const rules = [[58,16.55,204.1],[54,22.6,201.3],[51,29.7,198.2],[50,35.7,195.4],
    [47,40.8,193.1],[45,45.85,191.2],[42,50.85,188.2],[39,57.6,184.2]]
  return `<g id="maple" fill="#6e095a">
<path d="M36 65L38.2 65V58H21L24 52L21.2 46.8L17.6 45.6V41.2L14.1 36.4H18.1V24.25L22.7 28.1L27.1 28.9L31.55 24.5L37.5 33.8L39.05 17.1L46 21.55L55.1 16.5V13.1H62.9L37.55 68.4Z"/>
<path fill="none" stroke="#6e095a" stroke-width="1.1" d="${rules.map(([x,y,u]) => 'M'+x+' '+y+'H'+u).join('')}"/>
</g>
<g id="ycd" fill="#4cb0d8">
<path d="M66.3 19.4H78.7L81.7 33.5L96.3 17H108.8L85.4 42.5L78.6 55.1H66L73.6 41Z"/>
<path d="M144.7 33.5H131.6C134.4 23 115.2 25.6 113 43.6C112.3 49.7 125.9 47.8 130.1 41H141.9C139 56.8 99.3 63.6 103.1 40.6C106.1 16.8 150.1 6.2 144.7 33.5Z"/>
<path d="M155 17.1H174.2C201.6 17.1 189.7 54.4 166.3 54.4H141.1ZM165 29.1L158 46.1H167.6C177 46.1 182.7 29.1 173.7 29.1Z"/>
</g>`
}

function flight() {
  const part = (name, select, fit) => published('airport-cycd-flight-path-2015-alternate-tagline', name, {
    count: 42, grid: [900, 361], select, fit, colours: { '#005aaa': '#005aa9', '#009449': '#009f57' },
  })
  return [
    part('nanaimo', i => i < 17, [5.958, 10.064, .244217, .243321]),
    part('trails', i => [17, 20, 21].includes(i), [-49.226, 4.254, .304472, .286756]),
    part('turn', i => i === 18, [-35.49, 6.56, .285203, .2852]),
    part('aircraft', i => i === 19, [-5.145, 7.82, .246839, .223559]),
  ].join('\n')
}

// The stacked signature has small capitals, a long K and round O.
// This two-line version repeats the A, O and R at the same cap height.
function kootenay() {
  const O = 'M0 62.4Q0 40.7 18.5 40.7Q37 40.7 37 62.4Q37 84.1 18.5 84.1Q0 84.1 0 62.4ZM6 62.4Q6 79 18.5 79Q31 79 31 62.4Q31 45.8 18.5 45.8Q6 45.8 6 62.4Z'
  const R = 'M0 83.4V41.4H13.1C29.8 41.4 32.4 60.1 19.35 64.65C26.65 77.4 25 77.6 32.75 78V84.1C21.25 84.25 22 82.95 13.15 66H6.1V83.4ZM6.1 46.75V60.9H13.2C22.6 60.9 23.8 46.75 13.2 46.75Z'
  const A = 'M0 83.3V68.05Q0 50.7 11.7 41.95Q17.3 38.1 22.7 41.95Q34.3 50.7 34.3 68.05V83.3H28.25V74.85H6.05V83.3ZM6.05 69.5H28.25Q28 54.55 19.95 47.8Q17.15 45.6 14.45 47.8Q6.05 54.55 6.05 69.5Z'
  const E = 'M0 41.4H22.8V47H6V57H21.8V62.4H6V77.9H25.15V83.35H0Z'
  const N = 'M0 83.35V41.4H5L26 70.6V41.4H32V83.35H27.3L5.9 53.5V83.35Z'
  const T = 'M0 41.4H34.9V47H20.35V83.35H14.55V47H0Z'
  const at = (x, d) => `<path transform="translate(${x} 0)" d="${d}"/>`
  return `<g id="west-kootenay" fill="#fff">
<path d="M.45 1.25H3.85V10C3.85 15.55 4.5 20 8.9 22.45C12.25 20.05 13.9 16.95 13.9 10V1.25H17.35V10C17.35 16.95 18.65 19.9 22.25 22.45C26.4 19.75 27.45 15.6 27.45 10V1.25H30.9V10C30.9 18.75 27.9 23.7 22.25 26.7Q17.4 24.2 15.5 19.2Q13.4 24.1 9 26.7C3.3 23.75 .45 18.85 .45 10Z"/>
<path d="M53.2 22.85L55.3 20.2C64.8 28.1 70.6 19.85 62.75 16.1C58.9 14.2 54.4 12.55 54.4 7.7C54.4 .9 62.45 -1.9 68.8 3.7L67.25 6.3C60.2 .4 54.5 7.2 60.35 10.65C64.75 13.25 69.85 14.45 69.85 20.15C69.85 26.75 60.3 29.05 53.2 22.85Z"/>
<path d="M105.65 25.4V.95H109.15V9.4L117.3 .95H121.9L113.45 11.3C119 20.15 118.9 21.9 122.1 22.15V25.6C116.75 25.9 116.5 23.9 110.8 14L109.15 15.7V25.4ZM262.05 1.3H266.8L273.25 11.85L280.45 1.3H284.7L275.05 16.1V25.65H271.55V16.1Z"/>
<g transform="translate(0 -22.63) scale(.589 .579)">
${at(61.5, E)}${at(121.25, T)}${at(211.5, O)}${at(253.38, O)}${at(293.6, T)}${at(335.85, E)}${at(368.1, N)}${at(408.9, A)}
</g></g>
<g id="regional-airport" fill="#fff">
${at(.65, R)}${at(37.8, E)}
<path d="M106 45.8V51.8C96 44.9 74.75 43.2 74.75 63C74.75 77.75 87.75 81.9 100.3 77V65.3H106V81C88.1 89.75 68.6 82.1 68.6 63C68.6 43 88.5 35.7 106 45.8ZM115.15 41.4H121.1V83.35H115.15ZM254.65 41.4H260.65V78H279.35V83.35H254.65ZM343.65 41.4H349.6V83.35H343.65Z"/>
${at(128.05, O)}${at(172.8, N)}${at(212.75, A)}
${at(300.6, A)}${at(357.45, R)}
<path d="M397 83.35V41.4H409.8C427.6 41.4 427.6 66.2 409.8 66.2H403.1V83.35ZM403.1 46.65V61H409.75C419.7 61 419.7 46.65 409.75 46.65Z"/>
${at(426.9, O)}${at(470.15, R)}${at(502.05, T)}
</g>`
}

export const airportSignatures = {
  'airport-cycg-horizontal': {
    notes: 'The header has equal-height capitals on each line, a short K and a broad, rounded O.',
    fidelityNote: 'Repeated letters share outlines within this version. The smaller line and curves of the W follow the site header. The footer has a longer K and a four-loop symbol.',
    body: kootenay,
  },
  'airport-cycw-signature': {
    notes: 'Light green and dark blue edges follow the ridges and water. Each outlined white capital casts a small shadow.',
    fidelityNote: 'The mountain and river also appear in the aerospace guide. The four letters follow the larger header, including the narrower second arm of the Y.',
    body: () => chilliwack(false),
  },
  'airport-cycw-earlier-signature': {
    notes: 'A fine white edge encloses the mountain, river and plain black initials.',
    fidelityNote: 'The header helps resolve the peaks and the water. The guide image is only 123 pixels wide, so the white edge and spacing remain approximate.',
    body: () => chilliwack(true),
  },
  'airport-cycd-maple-leaf': {
    notes: 'Eight fine purple lines lead from the leaf behind the sloping blue initials.',
    fidelityNote: 'The annual report prints the earlier mark in a small strip. The teeth of the leaf and the ends of the rules are approximate.',
    body: mapleLeaf,
  },
  'airport-cycd-flight-path-alternate': {
    notes: 'The lettering, aircraft and three trails come from the 2015 annual report cover.',
    fidelityNote: 'The 2022 chronology places the tail of the flight path lower and omits the slogan. The separate parts follow those positions.',
    body: flight,
  },
}
