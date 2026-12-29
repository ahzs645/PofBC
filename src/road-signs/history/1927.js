// British Columbia Department of Public Works, Standard Highway Signs (1927).
// Reconstructed faces in inches, following the assembly examples on PDF p. 3 and
// the measured drawings on pp. 4–5. The colours approximate p. 8's paint names.
// The plates show hand lettering, so the strokes below follow their block capitals.
const yellow = '#ffdf18'
const ink = '#151419'
const edge = '#373334'
const n = x => +x.toFixed(3)

// The centre lines run from 0 to 100. Width and spacing vary between boards.
// The block O and S belong to the heavy STOP and SLOW legends.
const letters = {
  A: 'M0 104L48 0H52L100 104M19 66H81',
  B: 'M0 50H62C112 50 112 100 62 100H0V0H58C107 0 107 50 58 50',
  C: 'M100 26C96 9 82 0 54 0C13 0 0 18 0 50C0 82 13 100 54 100C82 100 96 91 100 74',
  D: 'M0 0H46C84 0 100 17 100 50C100 83 84 100 46 100H0Z',
  E: 'M100 0H0V100H100M0 49H85',
  F: 'M100 0H0V107M0 49H85',
  G: 'M98 26C95 8 80 0 53 0C14 0 0 18 0 50C0 83 16 100 53 100C82 100 100 88 100 65V55H51',
  H: 'M0 -7V107M100 -7V107M0 49H100',
  I: 'M0 -7V107',
  K: 'M0 -7V107M99 -4L0 58M43 31L102 105',
  L: 'M0 -7V100H111',
  M: 'M0 107V0H3L50 82L97 0H100V107',
  N: 'M0 107V0H3L97 100H100V-7',
  O: 'M50 0C15 0 0 19 0 50C0 81 15 100 50 100C85 100 100 81 100 50C100 19 85 0 50 0Z',
  P: 'M0 107V0H62C113 0 113 54 62 54H0',
  Q: 'M50 0C15 0 0 19 0 50C0 81 15 100 50 100C85 100 100 81 100 50C100 19 85 0 50 0ZM62 66L101 108',
  R: 'M0 107V0H63C111 0 111 52 63 52H0M54 52L102 104',
  S: 'M97 24C97 8 79 0 51 0C20 0 3 9 3 24C3 59 100 38 100 74C100 92 81 100 50 100C17 100 0 90 0 73',
  T: 'M-9 0H109M50 0V107',
  U: 'M0 -7V62C0 88 18 100 50 100C82 100 100 88 100 62V-7',
  V: 'M0 -4L48 100H52L100 -4',
  W: 'M0 -5L22 100H25L50 19L75 100H78L100 -5',
  Y: 'M0 -4L50 52L100 -4M50 52V107',
  o: 'M41 0H59Q100 0 100 21V79Q100 100 59 100H41Q0 100 0 79V21Q0 0 41 0Z',
  s: 'M98 24V17Q98 0 70 0H30Q2 0 2 17V33Q2 48 29 48H71Q100 48 100 65V83Q100 100 73 100H27Q0 100 0 83V73',
  0: 'M50 0C14 0 0 20 0 50C0 80 14 100 50 100C86 100 100 80 100 50C100 20 86 0 50 0Z',
  1: 'M0 -7V107',
  2: 'M0 25C0 10 19 0 49 0C83 0 98 10 98 26C98 52 0 62 0 100H108',
  3: 'M0 23C3 8 16 0 49 0C81 0 96 9 96 24C96 39 81 48 53 48H32H53C84 48 100 57 100 74C100 91 83 100 49 100C18 100 1 91 0 75',
  4: 'M77 107V0H72L0 68V70H110',
  5: 'M98 0H9L3 45C17 39 29 36 49 36C84 36 100 48 100 68C100 90 78 100 48 100C18 100 0 91 0 74',
  8: 'M50 48C21 48 5 39 5 24C5 8 23 0 50 0C77 0 95 8 95 24C95 39 79 48 50 48C18 48 0 57 0 74C0 91 20 100 50 100C80 100 100 91 100 74C100 57 82 48 50 48Z',
  '.': 'M0 88V107',
  ',': 'M0 88V98L-70 119'
}

const advances = { ' ': .52, I: .21, 1: .28, '.': .18, ',': .18, M: 1.14, W: 1.26, L: .8, T: .93, A: 1.05, O: 1.02, Y: 1.04 }
function line(text, x, y, w, h, weight = .14, gap = .2) {
  const chars = [...text]
  const sw = h * weight
  const unit = w / (chars.reduce((a,c) => a + (advances[c] ?? 1), 0) + gap * (chars.length - 1))
  let d = ''
  for (const c of chars) {
    const wide = (advances[c] ?? 1) * unit
    if (c !== ' ') {
      const left = x + sw / 2
      const top = y + sw / 2
      const xAt = value => n(left + value * Math.max(wide - sw, sw * .6) / 100)
      const yAt = value => n(top + value * (h - sw) / 100)
      // I, 1 and punctuation have no width between strokes.
      const stem = 'I1.,'.includes(c)
      d += letters[c].replace(/([A-Z])([^A-Z]*)/g, (_, command, points) => {
        if (!points) return command
        return command + points.split(' ').map((value, index) =>
          command === 'V' || index % 2 ? yAt(value) : stem ? n(x + wide / 2 + value * sw / 100) : xAt(value)
        ).join(' ')
      })
    }
    x += wide + unit * gap
  }
  return `<path fill="none" stroke="${ink}" stroke-width="${n(sw)}" stroke-miterlimit="2" d="${d}"/>`
}

const board = (d, colour = yellow) => `<path fill="${colour}" stroke="${edge}" stroke-width=".105" stroke-linejoin="round" d="${d}"/>`
const panel = (x,y,w,h,colour) => board(`M${x} ${y}h${w}v${h}h-${w}Z`,colour)
const shape = d => `<path fill="${ink}" d="${d}"/>`
const drawing = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${n(20*(w+.4))}" height="${n(20*(h+.4))}" viewBox="-.2 -.2 ${n(w+.4)} ${n(h+.4)}">${body}</svg>`
const stop = y => line('sToP',2.85,y,15.3,6,.16,.2)
const proceed = y => line('PROCEED',.4,y,7.8,1.9,.126,.23) + line('WITH',8.45,y+.91,3.87,.99,.16) + line('CAUTION',12.56,y,8.04,1.9,.126,.23)
const direction = (y, left, leftMiles, leftWidth, right, rightMiles, rightWidth) => {
  const x = leftMiles.length === 1 ? 3.6 : 4.6
  return `<g transform="translate(0 ${y})">` +
    board('M0 2.125L3.5 0H52.5L56 2.125 52.5 4.25H3.5Z','#fff') +
    shape('M0 2.125L3.5 0H4.55L1.2 2.125 4.55 4.25H3.5ZM56 2.125L52.5 0H51.45L54.8 2.125 51.45 4.25H52.5Z') +
    line(leftMiles,3.49,1.65,x-2.72,1.64) + line('M.',x+.93,2.1,1.42,1.19,.17) +
    line(left,x+2.94,1.04,leftWidth,2.25,.14) +
    line(right,30.8,1.04,rightWidth,2.25,.14) +
    line(rightMiles,48.27,1.65,2.32,1.64) + line('M.',50.87,2.1,1.41,1.19,.17) + '</g>'
}
const signs = [
  [
    'Stop at an intercommunicating highway',
    'The main board is a 20-inch circle. The lower board calls for caution when entering or crossing a main highway.',
    drawing(21,33.25,
      `<circle cx="10.5" cy="10" r="10" fill="${yellow}" stroke="${edge}" stroke-width=".105"/>` +
      stop(7) + panel(0,22,21,11.25) +
      line('INTERCOMMUNICATING',.46,23.07,20.08,1.94,.127,.26) +
      line('HIGHWAY.',3.19,26.62,14.62,2.02,.147,.27) + proceed(30.08))
  ],
  [
    'Motor stages stop at railway crossings',
    'The octagonal stop board applied to motor stages approaching a railway crossing.',
    drawing(21,31.25,
      board('M6.77 0H14.23L19.5 5.27V12.73L14.23 18H6.77L1.5 12.73V5.27Z') +
      line('MOTOR',5.35,2.01,10.3,2.5,.145,.15) + stop(6) +
      line('STAGES',5.11,13.53,10.78,2.45,.142,.15) + panel(0,20,21,11.25) +
      line('RAILWAY',2.06,20.81,16.88,2.5,.138,.22) +
      line('CROSSING.',1.52,24.43,17.96,2.5,.14,.23) + proceed(28.08))
  ],
  [
    'Danger',
    'The diamond has 18-inch sides. The NARROW BRIDGE tab follows the example on page 3.',
    drawing(25.456,31.7,
      board('M12.728 0L25.456 12.728 12.728 25.456 0 12.728Z') +
      line('DANGER',3.28,9.728,18.9,6,.118,.23) +
      panel(2.228,27.45,21,4.25) + line('NARROW BRIDGE',2.65,28.34,20.16,2.48,.14,.2))
  ],
  [
    'Slow and caution symbols',
    'The manual pairs symbol 9 with KEEP TO RIGHT. Eleven symbols were available for the centre board.',
    drawing(21,30.7,
      panel(0,0,21,7.25) + line('sLoW',1.03,.63,18.94,6,.163,.18) +
      panel(0,7.85,21,18) +
      shape('M1.12 24.35V17.1C1.12 11.6 8.3 10.34 10.82 14.82L12.52 17.84C13.47 19.53 16.12 19 16.12 17.04V13.42H14.92L17.62 8.93 20.32 13.42H19.12V17.04C19.12 22.14 12.38 23.73 9.92 19.35L8.22 16.33C7.16 14.44 4.12 14.88 4.12 17.1V24.35Z') +
      panel(0,26.45,21,4.25) +
      line('KEEP',1.21,27.33,6.56,2.49) + line('TO',8.14,28.28,2.52,1.54,.17) + line('RIGHT',11.11,27.33,8.68,2.49))
  ],
  [
    'School',
    'The triangular board has 24-inch sides. The speed tab reads 10 miles per hour.',
    drawing(24,25.58,
      board('M10.917 .89Q12 -.986 13.083 .89L22.917 17.923Q24.543 20.74 21.29 20.74H2.71Q-.543 20.74 1.083 17.923Z') +
      shape('M11.46 5.98Q12 5.04 12.54 5.98L15.13 10.47Q15.67 11.4 14.59 11.4H9.41Q8.33 11.4 8.87 10.47Z') +
      line('SCHOOL',3.66,13.82,16.68,6,.096,.24) +
      panel(1.5,21.33,21,4.25) + line('10',1.97,22.08,2.96,2.75,.144,.25) +
      line('MILES',5.6,22.08,10.11,2.75,.144,.25) +
      line('PER',17.61,22.08,3.22,1.16,.156,.26) + line('HOUR',16.78,23.67,4.84,1.16,.156,.26))
  ],
  [
    'Railway crossing ahead',
    'The warning board specifies a distance of 300 feet. The reconstruction follows the printed 36 by 22 inch dimensions.',
    drawing(36,22,
      panel(0,0,36,22) + shape('M2.68 .7L33.32 17.79 31.34 21.3  .7 4.21ZM33.32 .7L35.3 4.21 4.66 21.3 2.68 17.79Z') +
      line('CAUTION',9.18,.5,17.64,2.9,.146,.19) +
      line('RAIL',.62,9,10.10,4,.14,.19) + line('WAY',25.17,9,10.21,4,.14,.17) +
      line('300',9.75,18.75,6.67,2.77,.15,.21) + line('F',17.37,18.75,2.1,2.77,.15,.21) + line('EET',19.79,19.57,6.53,1.95,.155,.19))
  ],
  [
    'Direction sign',
    'Three double-ended pointers name towns along the Island Highway. Distances are in miles.',
    drawing(56,18.25,
      panel(16,0,24,3.5,'#fff') + line('ISLAND HIGHWAY',16.47,.83,23.06,2,.125,.22) +
      direction(3.5,'DUNCAN','2',11.97,'CHEMAINUS','10',16.79) +
      direction(8.75,'COBBLE HILL','12',16.37,'LADYSMITH','18',16.79) +
      direction(14,'VICTORIA','44',14.22,'NANAIMO','33',13.57))
  ],
  [
    'Mile board for main highways',
    'The Pacific Highway example gives the distance to Vancouver. Board width depended on the destination.',
    drawing(24,7.25,
      panel(0,0,24,7.25,'#fff') + shape('M0 2.96H24V3.16H0Z') +
      line('PACIFIC HIGHWAY',.66,.72,22.68,1.58,.148,.25) +
      line('VANCOUVER,',.55,3.9,16.64,2.46,.125,.21) + line('15',17.91,3.9,3.09,2.46,.133,.24) +
      line('M.',21.41,4.92,2.02,1.44,.171,.23))
  ],
  [
    'Mile post for country highways',
    'The pointed post reads 10 miles to Quesnel. It is shown down to the end of the lettering.',
    drawing(5.25,31.75,
      board('M0 2.63L2.625 0 5.25 2.63V31.75H0Z','#fff') +
      line('10',1.08,3.04,3.09,2.23,.145,.23) + line('M.',1.52,6.17,2.94,1.95,.147,.21) +
      shape('M.61 8.79H4.64V8.94H.61Z') +
      [...'QUESNEL'].map((c,i) => line(c,1.46,9.8+i*3.08,2.33,2.3,.151)).join('') +
      shape('M4.11 30.16H4.5V30.58H4.11Z'))
  ],
  [
    'General-use sign',
    'A suspended board points to an auto camp. The manual allowed boards up to 36 inches wide and 18 inches high.',
    drawing(36,18,
      panel(0,0,36,18,'#fff') + line('AUTO CAMP',1.46,2.81,33.08,3.72,.148,.19) +
      shape('M6.2 11.98H25.47V9.9L31.34 13.16 25.47 16.42V14.34H6.2Z'))
  ],
  [
    'Grade railway crossing',
    'The crossing board passes in front of the two halves of RAIL WAY. Dimensions varied by railway company.',
    drawing(68,36,
      '<g transform="matrix(1 .41176 0 1 0 0)">' + panel(0,0,68,8,'#fff') +
      line('RAIL',2.14,1.29,23.06,5.42,.148,.21) + line('WAY',42.8,1.29,22.28,5.42,.148,.13) + '</g>' +
      '<g transform="matrix(1 -.41176 0 1 0 28)">' + panel(0,0,68,8,'#fff') +
      line('CROSSING',5.67,1.22,57.44,5.56,.147,.38) + '</g>')
  ]
]

export const signs1927 = signs.map(([title, note, svg], i) => ({ no: i + 1, title, svg, page: i < 6 ? 4 : 5, note }))
