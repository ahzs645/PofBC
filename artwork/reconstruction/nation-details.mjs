import { contour } from './contours.mjs'

// Spuzzum Nation's 101 × 99 emblem. The matching header uses a red ink
// for this grey drawing. Keep the seven bars and five openings separate.
export const spuzzum = `    <circle id="rim" fill="#a0a0a0" cx="50.84" cy="50.04" r="48.7"/>
    <circle id="inner-band" fill="#ffffff" cx="50.84" cy="50.04" r="42.55"/>
    <circle id="field" fill="#e8d7b5" cx="50.84" cy="50.04" r="38.93"/>
    <path id="ground" fill="#bc9a47" d="M13.16 59.83H88.52A38.93 38.93 0 0 1 13.16 59.83Z"/>
    <path id="figure" fill="#a0a0a0" d="M9.34 35.94H41.45
      A10.65 10.65 0 1 1 60.49 35.94H94.25V45.87H63.84V59.34
      C63.84 67.36 69.94 75.09 78.12 82.97A42.95 42.95 0 0 1 23.55 82.97
      C31.94 74.79 37.97 67.26 37.97 59.37V45.87H7.79Z"/>
    <ellipse id="centre" fill="#e8d7b5" cx="50.91" cy="31.57" rx="6.93" ry="6.7"/>
    <path id="bar-field" fill="#ffffff" d="M23.34 17.41H47.75L53.06 19.58A11.42 11.42 0 0 0 41.5 36.44H10.4Q14.48 24.32 23.34 17.41Z"/>
    <path id="bars" fill="#000000" d="
      M23.34 17.41L46.27 17.32Q51.71 17.32 53.06 19.58Q51.34 19.13 48.82 19.13H21.78Z
      M20.27 20.53H43.16Q44.35 20.53 45.41 21.56L43.76 22.1H18.95Z
      M17.95 23.23H42.36L41.47 24.9H16.96Z
      M15.7 26.19H40.91L40.52 27.67H14.9Z
      M13.84 29.06H40.27V30.39H13.16Z
      M12.41 31.98H40.26L40.56 33.29H11.8Z
      M10.98 34.92H40.82L41.5 36.44H10.4Z"/>
    <path id="openings" fill="#ffffff" d="
      M30.3 83.68L33.19 85.2L29.94 87.69Z
      M39.33 87.8L42.57 88.74L40.21 91.94Z
      M49.05 89.27H52.62L50.84 93.07Z
      M59.12 88.74L62.42 87.8L61.51 91.92Z
      M68.53 85.2L71.59 83.75L71.8 87.63Z"/>`

// Sekw'el'was. Use the silhouettes in the 131 × 100 file, including
// the separate white arc. Set the two e's and w's from the same curves.
export async function cayoose(drawing) {
  const figure = await contour(drawing.native, (r, g, b, x, y, a) =>
    y < 67 && (r < 120 || (y > 47 && x >= 46 && x < 60)) ? a / 255 : 0,
  { id: 'silhouette', fill: '#231f20', scale: 18, threshold: 114, dust: 63, tolerance: .8 })
  const e = 'M32.75 78.42V80.78H28.44Q26.88 80.78 26.88 82.44H32.75V84.72H26.88Q26.88 86.43 28.44 86.43H32.75V88.78H28.42Q24 88.78 24 85.32V81.84Q24 78.42 28.42 78.42Z'
  const w = 'M44.99 78.42H48.12L50.18 85.14L52.25 78.42H55.3L57.37 85.14L59.51 78.42H62.51L59 88.78H55.63L53.73 82.91L51.85 88.78H48.51Z'
  drawing.colours = 3
  return drawing.svg.replace('  </g>', `    <path id="red-arc" fill="none" stroke="#a2291d" stroke-width="1.24" d="M55.31 43.32C51.96 39.8 49.09 35.43 49.09 29.18C49.09 17.46 58.7 5.94 69.69 5.94C83.12 5.94 96.85 15.29 96.85 26.2C96.85 36.61 91.33 44.42 82.97 48.67"/>
${figure}
    <path id="white-arc" d="M42.59 41.5Q37.83 42.74 37.83 46.52Q37.83 49.9 41.21 52.29" fill="none" stroke="#ffffff" stroke-width="1.37" stroke-linecap="round"/>
    <path id="fine-lines" d="M51.58 50.43Q49.2 51.78 51.62 57.8M57.81 49.37Q58.8 57.52 52.26 61.36" fill="none" stroke="#ffffff" stroke-width=".84" opacity=".82" stroke-linecap="round"/>
    <g id="name" fill="#231f20" fill-rule="evenodd">
      <path d="M21.74 75V77.71H14Q12.7 77.71 12.7 79.07Q12.7 80.53 14 80.53H18.33Q22.5 80.53 22.5 84.78Q22.5 88.78 18.33 88.78H10V86.06H17.93Q19.26 86.06 19.26 84.65Q19.26 83.26 17.93 83.26H13.62Q9.51 83.26 9.51 79.13Q9.51 75 13.62 75Z"/>
      <path d="${e}"/>
      <path d="M34.5 75H37.51V82.6L41.56 78.42H45.44L40.49 83.45L45.04 88.78H40.94L37.51 84.61V88.78H34.5Z"/>
      <path d="${w}"/>
      <path d="${e}" transform="translate(41.75)"/>
      <path d="M75.75 75H78.75V88.78H75.75Z"/>
      <path d="${w}" transform="translate(37.75)"/>
      <path d="M101 78.42H106.26Q110.75 78.42 110.75 82.12V88.78H103.84Q100.48 88.78 100.48 85.53Q100.48 82.35 103.84 82.35H107.77Q107.77 80.74 106.24 80.74H101Z
        M107.77 84.56H104.59Q103.46 84.56 103.46 85.56Q103.46 86.5 104.59 86.5H107.77Z"/>
      <path d="M121.49 78.42V80.74H116.11Q115.15 80.74 115.15 81.58Q115.15 82.42 116.11 82.42H118.97Q122 82.42 122 85.6Q122 88.78 118.97 88.78H112.25V86.43H118.1Q119.13 86.43 119.13 85.53Q119.13 84.68 118.1 84.68H115.46Q112.25 84.68 112.25 81.55Q112.25 78.42 115.46 78.42Z"/>
      <path fill="#a2291d" d="M63 75H65V80.88H63Z M80 75H82V80.88H80Z"/>
    </g>
    <path id="rule" d="M9.75 92.89Q65.6 92.15 121.92 92.89Q65.6 93.74 9.75 92.89Z" fill="#a2291d" opacity=".87"/>
  </g>`)
}
