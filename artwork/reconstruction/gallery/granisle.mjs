import { fileURLToPath } from 'node:url'
import * as fontkit from 'fontkit'

function title() {
  const font = fontkit.openSync(fileURLToPath(new URL('../../../brandkit/shared/fonts/texgyreheros-bold.otf', import.meta.url)))
  const phrase = 'THE LAKESIDE VILLAGE OF'
  const cap = 5.26
  const advance = 94.49 / [...phrase].reduce((total, ch) => total + font.glyphForCodePoint(ch.codePointAt(0)).advanceWidth, 0)
  const positions = [10.14, 14.75, 19.85, 26.62, 30.4, 35.19, 39.96, 44.51, 49.14, 51.7, 56.92, 63.18, 68.45, 70.13, 74.7, 78.94, 83.7, 88.55, 95.19, 100.68]
  return [...phrase.replaceAll(' ', '')].map((ch, i) => {
    const glyph = font.glyphForCodePoint(ch.codePointAt(0))
    const offset = positions[i]
    return `<path d="${glyph.path.toSVG()}" transform="matrix(${advance.toFixed(8)} 0 0 ${(-cap / 729).toFixed(8)} ${offset.toFixed(4)} 12.42)"/>`
  }).join('\n')
}

function village() {
  return `<g id="lakeside-village" fill="#686557">${title()}</g>
  <g id="granisle" fill="#075d95" fill-rule="evenodd">
    <path d="M36.75 25.81H32.1C27.5 18.01 15.16 19.04 12.29 28.66C8.54 42.92 28.3 51.78 33.56 34.11H21.17V30.71H37.91C38.42 41 31.1 48.06 22.71 48.06C13.51 48.06 7.36 40.65 7.36 32.46C7.36 16.52 28.35 10.08 36.75 25.81Z"/>
    <path d="M45.42 23.68H49.43V27.08Q51.55 23.12 56.31 23.23V27.16Q49.47 27.2 49.47 35.71V47.71H45.42Z"/>
    <path d="M82.68 23.68H86.59V47.71H82.68V43.68C77.05 51.97 61.97 48.48 61.97 35.59C61.97 23.31 76.68 19.16 82.68 27.75ZM74.29 26.8C63.61 26.8 63.51 44.58 74.29 44.58C85.39 44.58 85.58 26.8 74.29 26.8Z"/>
    <path d="M95.72 23.68H99.69V26.78C104.44 20.13 116.61 22.33 116.61 33.84V47.71H112.62V34.57C112.62 23.65 99.69 24.2 99.69 34.46V47.71H95.72Z"/>
    <path d="M125.53 23.68H129.51V47.71H125.53ZM124.8 16.95C124.8 13.45 130.16 13.45 130.16 16.95C130.16 20.39 124.8 20.39 124.8 16.95Z"/>
    <path d="M154.79 30.69H150.69C150.13 24.42 141.64 25.9 141.64 29.74C141.64 34.51 155.46 32.19 155.46 40.79C155.46 50.34 138.49 50.89 137.49 40.52H141.67C142.91 47.6 151.48 44.91 151.48 40.85C151.48 35.85 137.82 38.28 137.82 30.05C137.82 21.42 153.78 20 154.79 30.69Z"/>
    <path d="M163.53 15H167.54V47.71H163.53Z"/>
    <path d="M198.55 37.11H179.63C180.13 45.46 190.92 47.4 194.05 40.78H198.21C194.17 53.03 175.37 49.17 175.37 35.53C175.37 19.01 200.87 18.42 198.55 37.11ZM179.65 33.76H194.47C194.16 24.47 181.03 24.19 179.65 33.76Z"/>
  </g>
  <path id="bear" fill="#a99c81" d="M139.1 76.13L141.09 68.94Q143.24 59.27 151.29 59.93L159.62 60.43L161.28 62.41L163.94 61.25L164.83 63.17L167.71 63.78L170 68.52L169.46 69.12L165.95 68.23L163.34 68.43L161.86 71.92L162.47 76.18L159.68 76.65L154.35 71.31L150.18 70.65L148.89 76.42L145.99 76.41L145.26 72.44L143.39 72.53L142.09 76.29Z"/>
  <path id="distant-hill" fill="#777c61" d="M72.82 57Q91.4 60.74 109.46 66.62C142.51 80.53 162.67 78.04 192.3 69.16C166.09 80.64 144.93 82.02 112.09 73.29Z"/>
  <g id="lake" fill="#005d91">
    <path d="M6.16 73.05Q33.72 50.11 56.04 53.34C77.14 55.61 102.3 70.28 123.45 74.16C152.15 81.31 174.94 77.9 197.6 66.98L197.3 68.76C163.65 85.27 136.81 79.87 101.06 73.28C68.99 67.31 30.7 59.57 6.16 73.05Z"/>
    <path d="M6 76.07C34.51 58.21 89.33 75 132.12 80.55C155.41 83.57 176.18 80.32 197.37 70.95L197.12 72.42C176.26 82.34 155.08 85.5 131.98 82.41C83.47 76.13 36.61 60.83 6 77.42Z"/>
  </g>`
}
export const granisle = {
  'source-recovered-municipal-granisle-publication-logo': {
    notes: 'Both lines follow the village’s official correspondence. The large name, bear, two hills and fine line of the lake are separate paths.',
    fidelityNote: 'The heading reads THE LAKESIDE VILLAGE OF. Its printed capitals are about five pixels high. TeX Gyre Heros Bold approximates them. The bear’s face remains indistinct.',
    body: village
  }
}
