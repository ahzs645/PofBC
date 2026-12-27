// Calendar covers, the gaming revenue table and the AirCare cover.
// Intervals below are edges measured on the prints, in native pixels.
// Repeated letters get the same outline and keep their individual bearings.
function word(text, intervals, y, height, designs) {
  const chars = [...text]
  const boxes = intervals.split(' ').map(range => range.split('-').map(Number))
  if (chars.length !== boxes.length) throw Error('Check spacing of ' + text)
  return chars.map((char, i) => {
    const [width, d] = designs[char]
    const [a, b] = boxes[i]
    const k = +((b - a) / width).toFixed(6)
    return '<path transform="translate(' + a + ' ' + y + ') scale(' + k + ' ' + height / 20 + ')" d="' + d + '"/>'
  }).join('\n')
}

// The two C forms turn through 180 degrees. A short straight segment
// precedes the opening on one side. A longer curve leaves it on the other.
const cncC = 'M145 0H78A78 78 0 0 0 78 156H144V92H137C110 92 92 75 92 51C92 26 111 13 145 8Z'
const cncN = 'M162 0L304 22V0H313V156L174 135V156H162Z'
function monogram(white) {
  const offsets = white
    ? ['matrix(.608 -.003 .001 .619 10.7 10)', 'matrix(.612 0 0 .612 9.83 10.2)', 'matrix(.608 .004 -.006 .618 12.1 7.94)']
    : ['translate(12.2 13.9)', 'translate(12.1 13.8)', 'translate(12.4 13.7)']
  return `<g id="cnc" fill="${white ? '#ffffff' : '#fa6609'}">
  <path id="first-c" transform="${offsets[0]}" d="${cncC}"/>
  <path id="n" transform="${offsets[1]}" d="${cncN}"/>
  <path id="last-c" transform="${offsets[2]} translate(475 156) rotate(180)" d="${cncC}"/>
</g>`
}

// The high-contrast capitals have extremely thin hairlines, a low crossbar
// on the A, large round bowls and a long, sweeping leg on the R.
const gamingType = {
  B: [14, 'M0 0H5.5C10.3 0 11.9 2.4 11.9 4.8Q11.9 8 9 9C12.5 9.6 14 12.2 14 14.4C14 18 11 20 7.7 20H0V19.65L1.3 19.32V.72L0 .3ZM3.25.55V8.96H6.45C9 8.96 10.1 7.02 10.1 4.8Q10.1.55 5.74.55ZM3.25 9.59V19.45H7.1Q12 19.45 12 14.5C12 11 9.96 9.59 6.4 9.59Z'],
  R: [19, 'M0 0H5.9C10 0 12 2.27 12 5.04Q12 8.9 8 10.1L12.76 16.68Q14.7 19.64 19 19.62V20H14.6Q12.54 20 9.94 16.43L6.12 10.45H3.25V19.26L4.38 19.65V20H0V19.65L1.18 19.34V.7L0 .3ZM3.25.56V9.89H5.68C8.5 9.89 10.11 7.91 10.11 5Q10.11.57 5.49.57Z'],
  I: [4.4, 'M0 0H4.4V.31Q3.2.39 3.2.96V19.05Q3.2 19.62 4.4 19.69V20H0V19.69Q1.2 19.62 1.2 19.05V.96Q1.2.39 0 .31Z'],
  T: [16, 'M0 0H16V2H15.69L15.22.62H9V19.01Q9 19.5 10.2 19.68V20H5.8V19.68Q7 19.5 7 19.01V.62H.78L.31 2H0Z'],
  S: [11.4, 'M10 .7 10.6 3.23H10.3Q8.85.44 5.67.51C.54.62-.26 6.63 4.76 8.1L7.8 9.18C14 11.53 11.63 20.37 5.17 20L.46 19.71 0 16.03H.3Q.97 19.42 5.08 19.43C11.57 19.43 11.42 13.17 7.66 11.68L3.35 9.89C-2.18 7.59-.17.01 5.97 0Q8.16 0 10 .7Z'],
  H: [17.7, 'M0 0H4.35V.32L3.18.72V9.5H14.56V.72L13.42.32V0H17.7V.32L16.56.72V19.22L17.7 19.69V20H13.41V19.69L14.56 19.22V10.12H3.18V19.2L4.35 19.69V20H0V19.69L1.17 19.25V.72L0 .32Z'],
  C: [19, 'M17.06.95 17.94 3.5H17.62Q15.88.51 11.49.51C5.46.51 1.91 4.25 1.94 9.95C1.97 15.29 5.48 19.45 11.39 19.45Q16.19 19.44 18.63 16.82L19 17Q16.89 20 10.78 20C4.5 20 0 15.81 0 10.13C0 4.65 4.3 0 11.03 0Q14.51 0 17.06.95Z'],
  O: [20, 'M10 0C15.6 0 20 4.42 20 10S15.6 20 10 20 0 15.58 0 10 4.4 0 10 0ZM2.91 3.28C-.8 7.4 1.49 13.7 5.42 17.06C9.16 20.07 13.71 20.38 17.17 16.59C20.74 12.68 18.44 6.15 14.53 3.01Q7.94-1.74 2.91 3.28Z'],
  L: [13, 'M0 0H4.34V.29L3.25.7V19.4H11.27Q12.24 19.33 12.63 16.5H13V20H0V19.66L1.18 19.33V.7L0 .29Z'],
  U: [16.4, 'M0 0H4.22V.32L3.2.74V13.2Q3.2 19.24 8.48 19.26 11.42 19.27 13.21 16.56V.7L12.13.33V0H16.4V.33L15.25.7V19.24L16.4 19.67V20H13.21V17.58Q11.2 20 7.79 20C3.37 20 1.17 17.27 1.17 13.51V.74L0 .32Z'],
  M: [22.5, 'M0 20V19.69L.96 19.06 2.84 2.63Q2.3.42 1.06.29V0H4.44L11.5 16.15 18.82 0H21.74V.28Q20.23.61 20.28 1.34L21.64 19.13 22.5 19.65V20H18.55V19.69L19.58 19.21 18.34 2.64 10.77 20 3.32 3.13 1.68 19.09 2.57 19.67V20Z'],
  A: [17.8, 'M0 20V19.7Q1 19.58 1.6 18.35L8.92 0 16.7 18.97Q17 19.6 17.8 19.67V20H13.51V19.69L14.52 19.15 11.19 11.02H5.24L2.13 19.1 2.92 19.67V20ZM5.55 10.35H10.95L8.22 3.71Z'],
  G: [18.8, 'M17 .83 18 3.44H17.68Q15.5.5 11.6.5C5.32.5 1.96 4.73 1.96 10.06C1.96 15.38 5.7 19.36 10.82 19.36H15.59V13.91Q15.54 13.32 14.49 13.19V12.86H18.8V13.19L17.7 13.89V19.13L18.65 19.67V20H10.25C4.27 20 0 15.66 0 10.12 0 4.31 4.45 0 11.26 0Q14.6 0 17 .83Z'],
  N: [19, 'M0 0H3.65L16.73 15.57V1.55Q16.67.52 15.47.3V0H19V.3Q17.51.52 17.51 1.54V20L2.38 2.53V18.5Q2.49 19.56 3.76 19.69V20H.17V19.69Q1.49 19.6 1.6 18.6V1.74Q1.09.72 0 .29Z']
}

function corners() {
  return `<g id="four-corners">
  <path fill="#00437a" d="M10.55 6.28H31.39V10.68A17.6 16.96 0 0 0 14.93 26.34H10.55Z"/>
  <path fill="#94cc00" d="M33.45 6.28H54.27V26.34H49.91A17.6 16.96 0 0 0 33.45 10.68Z"/>
  <path fill="#f76b00" d="M10.55 28.12H14.93A17.6 16.96 0 0 0 31.39 44.14V48.52H10.55Z"/>
  <path fill="#ffca63" d="M33.45 44.14A17.6 16.96 0 0 0 49.91 28.12H54.27V48.52H33.45Z"/>
</g>
<g id="british-columbia" fill="#557da1">
${word('BRITISHCOLUMBIA', '60.5-74 76.4-95.9 98.1-102.5 104.2-120.2 121.3-125.6 128.6-140.2 142.2-159.8 170-189.4 190.9-211.1 212.4-225.6 227.8-245.1 246.3-269.4 272.4-286 288.1-292.4 293.7-311.9', 6.23, 19.97, gamingType)}
</g>
<g id="gaming-commission" fill="#00437a">
${word('GAMINGCOMMISSION', '59.9-78.77 80.4-98.3 99.7-122.3 124.4-128.7 130.6-150.3 152.9-171.8 181.9-201.2 203.1-223.2 224.7-247.6 249.7-272.6 274.6-279 281.1-292.4 294.1-305.5 307.6-312 314.05-334.1 336.6-356.56', 28.13, 19.95, gamingType)}
</g>`
}

export const initials = {
  'cnc-broad-monogram': {
    notes: 'The white monogram on the 1970/71 calendar has two C shapes, one turned upside down. The same arrangement appears in orange on the 1981/82 edition.',
    fidelityNote: 'Each letter is aligned to the cover independently. The paper texture and the small mark at the right edge of the print are omitted.',
    body: () => monogram(true)
  },
  'cnc-orange-monogram': {
    notes: 'The college reused the broad monogram from the 1970/71 cover. The two C shapes and diagonal N line up once the covers are scaled and aligned.',
    fidelityNote: 'The orange follows the 1981/82 print. The slant of the middle letter and the ends of the cutouts are estimates.',
    body: () => monogram(false)
  },
  'gaming-commission-corners': {
    notes: 'Four coloured corners surround a circular opening. The upper line names the province in a lighter ink. The second line names the commission.',
    fidelityNote: 'The two rows of capitals were drawn letter by letter from the revenue table. The fine diagonal strokes and small serifs are approximate at this size.',
    body: corners
  }
}
