// Fit to the edges of the original green resource panel. The lower line uses
// an asymmetric A with a vertical left edge. It is not a typeset PLAY.
const figure = 'M14.01 23.42L14.94 23.12L16.48 23.56L20.54 23.31L22.47 22.86L23.53 22.24Q22.14 18.58 25.36 17.25C26.73 16.21 28.32 17.07 28.91 18.41L29.62 19.61L30.86 18.77L35.46 12.57L36.17 13.09L32.04 19.2L30.97 22.3L29.95 24.28L29.78 28.77L30.81 29.94L29.66 30.95L30.19 36.48L30.31 39.79L29.3 41.11L27.88 40.67L26.37 38.25L25.59 38.18L25.64 40.06L27.18 41.67L27.71 43.59L27.31 44.69L24.02 44.32L23.68 42.86L22.06 40.91L21.98 37.48L23.22 32.69L23.28 27.93L22.12 25.83L20.16 24.83L15.62 24.62Z'
const line1 = {
  O: 'M54.53 12.04C62.01 12.04 62.01 22.99 54.53 22.99C46.89 22.99 46.89 12.04 54.53 12.04ZM54.53 14.91C50.64 14.91 50.64 20.16 54.53 20.16C58.28 20.16 58.28 14.91 54.53 14.91Z',
  U: 'M61.59 12.27H64.34V18.91Q64.34 20.36 65.83 20.36Q67.27 20.36 67.27 18.91V12.27H70V18.78C70 24.36 61.59 24.36 61.59 18.78Z',
  T: 'M71.03 12.27H78.42V14.83H76.1V22.7H73.35V14.83H71.03Z',
  S: 'M86 14.97L83.43 15.65Q83.08 14.62 82.09 14.62Q81.19 14.62 81.19 15.28C81.19 16.62 86.31 16.18 86.31 19.6C86.31 24.01 79.47 24.03 78.21 20.47L80.66 19.31Q81.15 20.41 82.49 20.41Q83.52 20.41 83.52 19.78C83.52 18.51 78.51 19.02 78.51 15.38C78.51 11.19 84.63 10.88 86 14.97Z',
  I: 'M87.29 12.27H90.07V22.7H87.29Z',
  D: 'M91.77 12.27H95.7C102.69 12.27 102.69 22.7 95.7 22.7H91.77ZM94.53 14.86V20.11H95.64C99.03 20.11 99.03 14.86 95.64 14.86Z',
  E: 'M102.52 12.27H108.98V14.81H105.26V16.19H108.61V18.62H105.26V20.14H109V22.7H102.52Z'
}
const line2 = {
  P: 'M48.95 25.1H56.58C65.86 25.1 65.86 37.94 56.58 37.94H53.89V44.54H48.95ZM53.89 29.26V33.84H56.4C59.77 33.84 59.77 29.26 56.4 29.26Z',
  L: 'M65.94 25.1H70.94V40H76.94V44.54H65.94Z',
  A: 'M78.66 25.1H83.47L96.89 44.54H90.77L88.99 41.71H83.44V44.54H78.66ZM83.44 33.13V37.8H86.45Z',
  Y: 'M91.45 25.1H96.9L100.46 32.29L103.54 25.1H109.03L102.84 37.41V44.54H97.77V37.35Z'
}
const outlines = chars => Object.values(chars).map(d => `<path d="${d}"/>`).join('\n')
function outside() {
  return `<path fill="#48825a" d="M0 0H120V55H0Z"/>
  <path id="disc" fill="#ffffff" d="M8.71 28.33C8.71 18.207 16.917 10 27.04 10 37.163 10 45.37 18.207 45.37 28.33 45.37 38.453 37.163 46.66 27.04 46.66 16.917 46.66 8.71 38.453 8.71 28.33Z"/>
  <path id="child" fill="#396f49" d="${figure}"/>
  <g fill="#ffffff" fill-rule="evenodd">
    <g id="outside">${outlines(line1)}</g><g id="play">${outlines(line2)}</g>
  </g>`
}

export const outdoorPlay = {
  'outside-play-2024': {
    notes: 'The green resource panel has a child in a white disc, a bent leg, one extended arm and one raised arm. The A in PLAY has a vertical left edge.',
    fidelityNote: 'The printed panel measures 120 by 55 pixels. The edge of the hand and the shoes are approximate.',
    body: outside
  }
}
