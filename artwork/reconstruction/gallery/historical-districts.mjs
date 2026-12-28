import { contour } from '../contours.mjs'

// 1991 correspondence, Helbig-Matoto appendices, PDF pp. 175 and 179.
// Draw the lettering from these impressions. Later districts with similar
// names and the same number in another period provide no missing detail.
const black = '#262626'
const letters = (native, id, [x0, y0, x1, y1], scale = 3) => contour(native,
  (r, g, b, x, y, a) => x >= x0 && x < x1 && y >= y0 && y < y1 ? (255 - g) / 218 * a / 255 : 0,
  { id, fill: black, scale, dust: scale * scale, tolerance: .55 })

// The ink rim and upper border are cut flat at the top in the letter.
// Preserve the original seal, three projecting points, sun and script.
// Keep contact details separate from the identification line.
async function kamloops({ drawing: { native } }) {
  return (await Promise.all([
    letters(native, 'trustees-seal', [11, 18, 370, 382], 4),
    letters(native, 'district', [572, 105, 1898, 219]),
    letters(native, 'superintendent', [572, 296, 1132, 365]),
    letters(native, 'address', [572, 368, 983, 475]),
    letters(native, 'phone-and-fax', [1695, 335, 1928, 475])
  ])).join('\n')
}

// The faint shapes across the dark disc are part of the landscape and
// the unfurled paper. Keep the irregular broken line and the overlapping
// ends as separate paths. Coordinates in the 513 × 547 scan.
async function golden({ drawing: { native } }) {
  const caption = await contour(native, (r, g, b, x, y, a) => {
    const rho = Math.hypot((x + .5 - 252.85) / 176.15, (y + .5 - 278.4) / 180.4)
    return rho >= 1.018 && rho < 1.274 ? (255 - g) / 218 * a / 255 : 0
  }, { id: 'district-name-and-number', fill: black, scale: 5, dust: 48, tolerance: .98 })
  return `<ellipse id="rim" cx="252.45" cy="277.97" rx="231.94" ry="237.35" fill="none" stroke="${black}" stroke-width="4.76"/>
${caption}
    <ellipse id="disc" cx="252.88" cy="278.54" rx="175.46" ry="179.24" fill="${black}"/>
    <g fill="#ffffff">
      <path id="short-rays" d="M85 248.81Q86.34 237.52 89.55 231.25L127.7 241.87Q134.69 245.07 118.36 253.17L112.85 253.95Z
        M361.35 210.2L391.21 187.01Q395.98 184.81 399.54 187.05L407.39 201.26L406.44 205.22L377.12 219.22Q372.17 222.19 361.19 213.1Z
        M410.83 244.08L421.3 241.85L422.67 248.09L409.57 248.57Z"/>
      <path id="long-rays" d="M99.9 200.35L105.88 188.34L110.16 188.51L162.42 223.1Q159.67 229.65 154.91 228.26L102.22 203.52Z
        M125.43 164.52L134.17 154.18L139.76 154.4L182.97 207.89L182.86 212.17L178.83 211.12Z
        M154.19 140.59L158.02 134.6L162.55 133.37L200.92 196.82L197.56 199.38Z
        M181.74 121.21Q185.26 117.04 192.12 117.45L218.5 191.79L215.38 194.76L212.01 192.7Z
        M208.29 110.98L215.45 107.44L219.59 109.64L232.76 186.92L230.36 187.4Z
        M238.41 105.08L246.69 104.12L249.32 182.98L246.55 183.04Z
        M267.41 105.55L275.38 106.09L279.06 108.24L264.56 198.23H261.04Z
        M300.09 112.78Q306.65 111.19 312.34 115.44L278.55 203.74H275.07Z
        M332.01 125.07L343.2 130.26L344.78 132.47L302.89 196.17L298.12 196.6Z
        M363.37 150.86L367.76 150.9L376.75 158.81L339.82 193.86H332.97V188.31Z"/>
      <path id="ridge" fill="none" stroke="#c2c2c2" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.18" d="M158.33 235.3L162 237L173 238.31M180 240.79L188.12 242M197.77 239.48L201.25 241.95L207.5 242L216 239.5L227 238.7L235.16 247.95L241.67 265L245 267L251 266.5L258.75 258.41M266.31 256.73L273.97 269.92L279.46 270.99L287.55 261.23L287.73 254.37L281.4 249.89L275 244.72M281.21 238.05L287.63 232.93L292.45 235.33L301.44 232.48L313.33 236.61L318.27 236.32L330.61 243.49L342.25 243.45L354.69 251.93L367.63 258.88L378.23 252.31L387.56 255.59L392 261.57L408.16 262.77H422.67"/>
      <path id="paper-end" d="M99 351.67Q105.52 337.23 122.13 341.12Q135.65 343.19 164.56 370.84C145.74 372.7 133.57 389.17 139.94 410.93Q115.85 389.6 99 355.98Z
        M154.68 381.36Q161.98 371.48 177.91 376.16Q190.72 383.13 189.87 397.07Q185.9 411.65 169.34 412.21Q155.74 403.89 168.42 392.83Z"/>
      <path id="paper" d="M152.5 354.12L196.35 336.1Q199.14 335.66 204.98 342.11Q215.69 351.98 238 343.45L244.39 342.45L239.77 346.12C203.43 349.78 244.69 371.63 262.24 376.45L263.01 379.67C243.39 391.65 206.1 413.74 180.77 421.32C159.42 428.32 141.03 418.21 142.65 399.41L158.73 412.41Q165.82 420.16 180.73 414.54C194.22 409.89 199.54 388.62 185.12 379.23L152.71 357.2Z
        M235.87 313.14C265.24 297.39 292.47 278.36 308.98 279.15Q316.48 278.73 329.4 289.48L378.38 322.97Q345.14 327.13 295.02 359.83L290.64 359.84L235.78 317.96Z
        M362.71 331.48C386.51 321.4 412.45 344.6 396.42 367.28Q383.06 382.84 365.19 372.42Q349.39 363.48 356.76 347.76L370.84 360.13Q382.71 361 378.89 344.23Z
        M361.22 345.21L362.74 342.29Q376.05 340.58 375.42 354.21Z"/>
      <path id="central-marks" d="M168.1 286.29Q184.29 275.55 200.45 290.58L198.08 312.89H191.62L190.71 310.03L179.7 311.53Q175.03 309.79 178.57 303.89L193.88 299.95L189.86 293.01L170.61 294.82L166.82 291.04Z
        M203.34 291.18Q218.8 283.76 235.34 284.64L251.08 299.26L230.6 312.04Z
        M256.16 290.37Q260.07 284.11 264.01 290.43Q262.97 294.87 256.23 295.36Z"/>
    </g>`
}

export const historicalDistricts = {
  'sd18-golden-1991': {
    notes: 'The 1991 letterhead fixes the individual rays, the broken pale ridge, the overlapping ends of the central paper and the district lettering.',
    fidelityNote: 'The small pale shapes at the fold are indistinct in the scan. This reconstruction retains their visible outlines.',
    body: golden
  },
  'sd24-kamloops-1991': {
    notes: 'The Board of School Trustees seal and the script follow the same letter dated 17 October 1991. The additional contact lines are part of the historical letterhead.',
    fidelityNote: 'The small cuts in the seal, upper edge of the ring and cursive lettering retain breaks in the printed source.',
    body: kamloops
  }
}
