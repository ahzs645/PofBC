// Small specimen in WorkSafeBC's 2017 report. The facing hands, central disc,
// rounded terminals and letter proportions are measured in its grid.
// The photograph on the calendar page is a separate, stacked application.
const half = 'M15.9 1.35V5.45L9.26 12.08Q8.2 13 8.2 14.75V17.04Q8.2 19 11.45 21.32V16.33Q11.45 14.29 13.47 14H16.04V26.44L11.69 31.06H4.78L9.26 26.73L4.83 22.32Q3.37 20.75 3.37 19.34V12.33Q3.37 10.52 5.19 9.13L12.29 2.15Q13.31 1.3 15.9 1.35Z'
const head = 'M19.94 10.13C19.94 14.07 13.89 14.07 13.89 10.13C13.89 6.23 19.94 6.23 19.94 10.13Z'
const letters = {
  W: 'M0 0H1.66V4.95Q1.66 6 2.38 6T3.1 4.95V0H4.8V4.95Q4.8 6 5.52 6T6.24 4.95V0H7.9V5Q7.9 7 5.73 7Q4.44 7 3.96 6.25Q3.42 7 2.12 7Q0 7 0 5Z',
  O: 'M3.1 0Q6.15 0 6.15 3.5T3.1 7Q0 7 0 3.5T3.1 0ZM3.1 1Q1.69 1 1.69 3.5T3.1 6Q4.49 6 4.49 3.5T3.1 1Z',
  R: 'M0 0H3.25Q5.34 0 5.34 2Q5.34 3.45 3.88 3.85L5.78 7H3.91L2.15 3.96H1.68V7H0ZM1.68 1V2.97H2.58Q3.65 2.97 3.65 2Q3.65 1 2.58 1Z',
  K: 'M0 0H1.69V2.95H2.27L4.06 0H5.88L3.6 3.45L5.95 7H4.11L2.27 3.94H1.69V7H0Z',
  E: 'M1.68 4Q1.69 6 3.08 6Q4.13 6 4.49 5.39H5.96Q5.63 7 3.07 7Q0 7 0 3.52Q0 0 3.07 0Q6.04 0 6.04 4ZM1.68 3H4.4Q4.4 1 3.07 1Q1.74 1 1.68 3Z',
  N: 'M0 7V2.86Q0 0 3.01 0Q6.02 0 6.02 2.86V7H4.35V2.39Q4.35 1 3.01 1Q1.67 1 1.67 2.39V7Z',
  S: 'M5.11 .05V1.04H2.59Q1.66 1.04 1.66 1.77Q1.66 2.37 2.71 2.83L4.18 3.48Q5.38 4.11 5.38 5.29Q5.38 7 3.02 7H.08V5.93H2.8Q3.68 5.93 3.68 5.22Q3.68 4.69 2.66 4.21L1.23 3.57Q0 2.94 0 1.86Q0 .05 2.4 .05Z',
  C: 'M5.08 .04V1.06H3.22Q1.65 1.06 1.65 3.51Q1.65 5.97 3.22 5.97H5.08V7H3Q0 7 0 3.51T3 .04Z',
  P: 'M0 0H3.15Q5.72 0 5.72 2.28T3.15 4.58H1.68V7H0ZM1.68 1.01V3.53H2.8Q4.03 3.53 4.03 2.28T2.8 1.01Z',
  A: 'M.26 .83Q1.23 0 2.84 0Q5.89 0 5.89 2.41V7H2.7Q0 7 0 4.99Q0 2.8 3.22 2.8H4.2V2.07Q4.2 1.02 2.67 1.02Q1.54 1.02 .3 1.63ZM4.2 3.81H2.74Q1.67 3.81 1.67 4.93T2.75 5.98H4.2Z',
  T: 'M0 .03H5.75V1.06H3.69V7H2.02V1.06H0Z',
  I: 'M0 0H1.71V7H0Z',
  B: 'M0 0H3.42Q5.55 0 5.55 1.83Q5.55 2.94 4.38 3.5Q5.65 4.07 5.65 5.27Q5.65 7 3.4 7H0ZM1.66 1V2.96H2.85Q3.85 2.96 3.85 1.98T2.86 1ZM1.66 4V6H2.88Q3.99 6 3.99 5T2.88 4Z',
  F: 'M0 0H5.08V1.04H1.69V2.95H4.58V4H1.69V7H0Z',
  H: 'M0 0H1.68V2.93H4.29V0H5.97V7H4.29V4H1.68V7H0Z',
  L: 'M0 0H1.68V5.95H4.8V7H0Z',
  U: 'M0 0H1.67V4.63Q1.67 6 3 6Q4.33 6 4.33 4.63V0H6V4.2Q6 7 3 7T0 4.2Z',
  D: 'M0 0H3.35Q6.17 0 6.17 3.5T3.35 7H0ZM1.69 1V6H2.85Q4.47 6 4.47 3.5T2.85 1Z'
}
letters.M = letters.W

const widths = { W: .98, O: 1.057, R: 1.02, K: .99, E: 1.073, N: 1.035, S: 1.033, C: 1.04, P: .97, T: .97, B: .99 }

function line(text, positions, y, height) {
  return [...text].map((c, i) => {
    const x = positions[i]
    const transform = c === 'M' ? `translate(${x} ${y + height}) scale(${widths[c] ?? 1} ${-height / 7})` : `translate(${x} ${y}) scale(${widths[c] ?? 1} ${height / 7})`
    return `<path transform="${transform}" d="${letters[c]}"/>`
  }).join('\n')
}
export function handsBody() {
  return `<g id="worker-and-hands" fill="#3c5595"><path d="${half}"/><path transform="translate(33.8 0) scale(-1 1)" d="${half}"/><path d="${head}"/></g>
  <g id="board-name" fill="#171717" fill-rule="evenodd">
    ${line('WORKMENS', [31.05, 39.82, 47.2, 53.49, 59.84, 69.07, 76.49, 83.5], 5.04, 7.02)}
    <path id="apostrophe" d="M82.36 3.18H83.85L83.19 5.92H82.6Z"/>
    ${line('COMPENSATION', [30.8, 36.77, 44.35, 53.34, 59.3, 66.89, 73.92, 79.96, 86.35, 92.23, 94.93, 102.38], 14.4, 7.38)}
    ${line('BOARD', [31.01, 37.19, 44.36, 51.31, 57.92], 24.18, 7.03)}
  </g>
  <g fill="#343434" fill-rule="evenodd">
    <g transform="translate(65.05 24.33) scale(.420 .465)">\n${line('OFBRITISH', [0,7.35,17.04,23.54,30.07,32.60,39.04,41.81,48.04], 0, 7)}</g>
    <g transform="translate(65.05 28.49) scale(.467 .46)">\n${line('COLUMBIA', [0,5.85,12.94,18.29,25.32,34.07,40.46,42.88], 0, 7)}</g>
  </g>`
}

export const boardHands = {
  'wcb-1968-hands': {
    notes: 'Outlined the hands, worker and repeated geometric letters from the horizontal specimen printed in the board’s 2017 account. The name also appears on the hard hat poster in a different layout.',
    fidelityNote: 'The only horizontal example measures 112 by 34 pixels. The tiny lines reading OF BRITISH COLUMBIA, apostrophe and joins of the hands are tentative.',
    preliminary: true, body: handsBody
  }
}
