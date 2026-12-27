// Geometric sans serif capitals measured on the 2001–02 AirCare report.
// The first O of Technologies is the shaded orb. The second one is printed.
const letters = {
  P: 'M0 0H9.35Q14.1 0 14.1 4.56Q14.1 9 9.47 9H2.15V16H0ZM2.15 1.88V7.24H9.12Q11.93 7.24 11.93 4.55T9.12 1.88Z',
  A: 'M0 16 8.15 0H11L19.55 16H17L14.85 11.81H4.49L2.3 16ZM5.4 10.07H13.98L9.57 1.85Z',
  C: 'M15.75 3.86 13.81 4.67Q12.62 1.72 8.27 1.72C4.18 1.72 2.09 4.19 2.09 8.14C2.09 11.95 4.15 14.45 8.39 14.45Q12.86 14.45 14.07 10.77L16.15 11.24Q14.77 16.24 8.3 16.24C3.1 16.24 0 13.2 0 8.14C0 3.16 3.09-.09 8.26-.09Q14.18-.09 15.75 3.86Z',
  I: 'M0 0H2.13V16H0Z',
  F: 'M0 0H12.03V1.83H2.11V6.78H11.54V8.51H2.11V16H0Z',
  V: 'M0 0H2.32L8.16 14.27 14.37 0H16.55L9.26 16H6.84Z',
  E: 'M0 0H11.97V1.89H2.15V6.71H11.24V8.5H2.15V14.15H12.15V16H0Z',
  H: 'M0 0H2.12V6.74H12.85V0H15V16H12.85V8.58H2.12V16H0Z',
  L: 'M0 0H2.11V14.19H11.19V16H0Z',
  T: 'M0 0H16V1.83H9.07V16H6.94V1.83H0Z',
  S: 'M14.51 4 12.31 4.28Q11.78 1.58 7.28 1.58C4.16 1.58 2.68 2.65 2.68 4Q2.68 5.71 6.05 6.31L9.91 7.02C13.38 7.66 15 8.93 15 11.35C15 14.63 11.89 16.26 7.54 16.26Q.7 16.26 0 11.48L2.11 11.11Q2.7 14.48 7.71 14.48C10.78 14.48 12.78 13.47 12.78 11.68Q12.78 9.75 9.02 9.1L5.17 8.33C1.94 7.7.52 6.52.52 4.26C.52 1.68 2.84-.08 7.18-.08Q13.65-.08 14.51 4Z',
  N: 'M0 0H2.56L12.93 13.17V0H15V16H12.53L2.08 2.63V16H0Z',
  G: 'M15.9 3.97 13.84 4.63Q12.87 1.72 8.45 1.72C4.16 1.72 2.17 4.11 2.17 8.09S4.68 14.47 8.66 14.47Q12.26 14.47 14.03 13.23V9.63H8.89V7.82H16.04V14.39Q13.55 16.24 8.35 16.24C3.58 16.24 0 13.25 0 8.09C0 3.18 3.18-.09 8.32-.09Q14.49-.09 15.9 3.97Z',
  O: 'M8.78-.09C14.06-.09 17.53 2.96 17.53 8.12C17.53 13.27 14.02 16.24 8.78 16.24C3.41 16.24 0 13.25 0 8.13C0 3 3.47-.09 8.78-.09ZM8.78 1.75C4.59 1.75 2.21 4.02 2.21 8.12C2.21 12.07 4.61 14.42 8.78 14.42C12.78 14.42 15.29 12.07 15.29 8.12C15.29 4.1 12.78 1.75 8.78 1.75Z'
}

function line(text, x, y, height) {
  if (text.length !== x.length) throw Error('Unknown letter position in ' + text)
  return [...text].map((c, i) => '<path transform="translate(' + x[i] + ' ' + y + ') scale(1 ' + height / 16 + ')" d="' + letters[c] + '"/>').join('\n')
}

function body() {
  return `<defs>
  <radialGradient id="pearl" cx=".65" cy=".26" r=".82"><stop stop-color="#f7f7ff"/><stop offset=".56" stop-color="#9ca8ce"/><stop offset="1" stop-color="#163a76"/></radialGradient>
</defs>
<g id="orbit" fill="#47a840">
  <path d="M7.82 90.7A53.275 110.998 -27.665 0 1 108 61H105.37A51.083 106.432 -27.665 0 0 10.23 90.7Z"/>
  <path d="M116.6 81A51.08 106.43 -27.665 0 1 131.06 118.5H133.56A53.28 111 -27.665 0 0 119.1 81Z"/>
  <path d="M138.56 140.4A53.275 110.998 -27.665 0 1 15.22 110.5H17.63A51.083 106.432 -27.665 0 0 135.95 140.4Z"/>
</g>
<g id="technology-name" fill="#003478">
  ${line('PACIFIC', [84.52, 98.08, 118.82, 138.35, 146.04, 161.97, 168.48], 63.12, 15.98)}
  ${line('VEHICLETESTING', [8.18, 26.95, 43.14, 62.89, 68.85, 88.93, 104.04, 136.58, 156.04, 170.66, 187.13, 205.97, 213.82, 233.09], 92.08, 16.69)}
  ${line('TECHNLOGIES', [33.76, 52.73, 67.48, 86.96, 107.1, 148.03, 160.73, 181.09, 201.83, 209.82, 223.94], 121.06, 16.56)}
</g>
<circle id="orb" cx="134.69" cy="129.32" r="9.48" fill="url(#pearl)"/>`
}
export const orbit = {
  'pvtt-orbit': {
    notes: 'An inclined orbit breaks around the words Pacific Vehicle Testing Technologies. The first O in Technologies is a shaded ball.',
    fidelityNote: 'The two edges of the green band follow fitted ellipses. The capitals are drawn from the cover. The highlight and colour changes on the ball are approximate.',
    body
  }
}
