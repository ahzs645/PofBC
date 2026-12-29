import { black, white, fit, lettering, path, plate, put, rect, split } from './layout.js'
import { mark } from './icons/marks.js'

// City of Vancouver, Engineering Design Manual 2026, figure 8-13. Dimensions in inches.
// Preserve the stock sizes in the drawing and make a longer blank for longer user input.
const inch = (n) => 25.4 * n
const green = '#008955'
const takeLength = (need, lengths) => lengths.map(inch).find((w) => w >= need) ?? need
const words = (input) => {
  const { street, type, full } = split(input.trim())
  const short = { Ave: 'Ave', Blvd: 'Blvd', Ct: 'Crt', Cres: 'Cres', Diversion: 'Div', Dr: 'Dr', Hwy: 'Hwy', Pl: 'Pl', Sq: 'Sq', St: 'St' }
  const directions = { East: 'E', West: 'W', North: 'N', South: 'S', Great: 'Gt' }
  return [street.replace(/\b(East|West|North|South|Great)\b/g, (key) => directions[key]), short[type] ?? full]
}

const overhead = (bike) => ({ name }) => {
  const text = words(name).filter(Boolean).join(' ')
  const run = lettering(text, 'guide-narrow', inch(8), .01, 1.19)
  const reserved = inch(bike ? 16 : 0)
  const stock = inch(bike ? 75 : 67)
  const width = Math.max(stock, run.width + reserved + inch(9))
  const d = plate(width, inch(14), inch(14) / 1000, white, inch(1))
  rect(d, inch(.75), inch(.75), width - inch(1.5), inch(12.5), inch(.8), green)
  if (bike) mark(d, 'bicycle-yukon', inch(13), inch(7), inch(13.4), inch(8.1))
  put(d, fit(run, width - reserved - inch(10)), (width + reserved) / 2, inch(11), white, 'center')
  return d
}

const side = (bike) => ({ name, block = '' }) => {
  const [street, type] = words(name)
  const main = lettering(street, 'guide-wide', inch(3.3), -.038, .96)
  const suffix = lettering(type, 'guide-middle', inch(1.4))
  const number = lettering(String(block), 'guide-middle', inch(1.4))
  const stack = Math.max(number.width, suffix.width)
  const right = inch(bike ? 10.15 : 2.65) + stack / 2
  const width = takeLength(inch(4.9) + main.width + stack / 2 + right, bike ? [30, 36, 40, 42, 44] : [24, 30, 36, 40, 42, 44])
  const d = plate(width, inch(7), inch(7) / 1000, white, 17)
  const end = width - inch(.5)
  const start = inch(2.4)
  const top = inch(.375)
  const bottom = inch(6.625)
  // The black and green fields share one sloped end and a .375 inch margin.
  path(d, `M${start + 17} ${top}H${end - 17}q19 0 17 18l-16 123q-2 18-20 18H${start + 32}q-17 0-19-18l-13-123q-2-18 17-18Z`, black)
  if (bike) {
    const x = end - inch(6.75)
    path(d, `M${x} ${top}H${end - 17}q19 0 17 18l-16 123q-2 18-20 18H${x}Z`, green)
    mark(d, 'bicycle-lakewood', x + 78, (top + bottom) / 2, inch(4.95))
  }
  const left = inch(3.9)
  const space = width - right - stack / 2 - left - inch(.85)
  put(d, fit(main, space), left + space / 2, inch(5.2), white, 'center')
  put(d, suffix, width - right, inch(3.25), white, 'center')
  put(d, number, width - right, inch(5.12), white, 'center')
  return d
}

const greenway = ({ name, block = '', district = '' }) => {
  const main = lettering(words(name).filter(Boolean).join(' '), 'guide-narrow', inch(3.95), -.04, 1.23)
  const label = lettering(district.toLocaleUpperCase('en-CA'), 'Arimo Medium', inch(1.25), .81)
  const number = lettering(String(block), 'guide-middle', inch(1.45))
  const width = Math.max(inch(44), main.width + number.width + inch(13))
  const d = plate(width, inch(9.75), inch(9.75) / 1000, white, 0)
  const end = width - inch(6.75)
  rect(d, 0, inch(2.75), end, inch(7), 0, black)
  rect(d, end, inch(2.75), inch(6.75), inch(7), 0, green)
  mark(d, 'bicycle-lakewood', end + inch(3.375), inch(6.25), inch(5))
  put(d, main, inch(3.25), inch(8.22), white)
  put(d, number, end - inch(1.5), inch(5.75), white, 'right')
  if (district) {
    const band = inch(26.25)
    rect(d, (width - band) / 2, 0, band, inch(3.125), 0, '#d4ac37')
    put(d, fit(label, band - inch(3)), width / 2, inch(2.22), black, 'center')
  }
  return d
}

export const vancouver = {
  'vancouver-side': side(false),
  'vancouver-cycle': side(true),
  'vancouver-greenway': greenway,
  'vancouver-overhead': overhead(false),
  'vancouver-overhead-cycle': overhead(true)
}
