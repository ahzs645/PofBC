import { black, white, drawing, fit, hung, lettering, path, plate, put, rect, split, styled, towns } from './layout.js'
import { curved } from './lettering.js'
import { mark } from './icons/marks.js'

const sookeVeteran = styled({
  height: 228.6, minWidth: 1140, pad: 180, field: white, ink: '#545558', face: 'Arimo Medium', types: 'short',
  borders: [{ inset: 0, width: 3 }],
  rows: [{ align: 'spread', left: 215, right: 202, cells: [
    { text: 'street', cap: 144, y: 178, stretch: .8 },
    [{ text: 'type', cap: 77, y: 98, gap: 39 }, { text: 'block', cap: 62, y: 193 }]
  ] }],
  art: (d) => {
    mark(d, 'sooke', 109, 114, 158, 172)
    mark(d, 'poppy-sooke', d.width - 108, 114, 130)
  }
})

const veterans = ({ name, name2 = '' }) => {
  const top = lettering(name, 'Tinos', 68)
  const lower = lettering(name2, 'Tinos', 68)
  const width = Math.max(750, top.width + 108, lower.width + 234)
  const sign = plate(width, 200, .2, '#087100', 0)
  put(sign, top, width / 2, 131, white, 'center')
  if (!name2) return sign
  const strip = plate(width, 200, .2, black, 0)
  mark(strip, 'poppy-surrey', 102, 101, 162, 155)
  put(strip, lower, (width + 177) / 2, 133, white, 'center')
  return hung(sign, strip, 51)
}

const commemorative = ({ name, name2 = '' }) => {
  const second = lettering(name2.toUpperCase(), 'Tinos Bold', 62, 0, .8)
  const base = towns.surrey({ name })
  if (!name2) return base
  const width = Math.max(base.width, second.width + 89)
  const upper = plate(width, 103, .103, white, 7)
  rect(upper, 11, 11, width - 22, 92, 3, '#27232a')
  put(upper, second, width / 2, 78, white, 'center')
  if (width > base.width) {
    // Extend the background alone for a long honorary name.
    const old = base.width
    base.width = width
    for (const item of base.items) {
      if (item.kind === 'rect' && item.width > old * .8) item.width += width - old
      else item.x += (width - old) / 2
    }
  }
  return hung(upper, base)
}

const district = (historic) => ({ name, name2, district = '' }) => {
  const base = towns.surrey({ name, name2 })
  if (!district) return base
  const d = drawing(base.width, 156, .156)
  const x = d.width / 2
  path(d, `M${x - 273} 156A318 318 0 0 1 ${x + 273} 156Z`, white)
  path(d, `M${x - 258} 156A305 305 0 0 1 ${x + 258} 156Z`, '#202124')
  if (historic) {
    curved(d, lettering('HISTORIC', 'Tinos Bold', 31), white, 'surrey-historic',
      `M${x - 132} 97A245 245 0 0 1 ${x + 132} 97`, 232)
    put(d, fit(lettering(district.toUpperCase(), 'Tinos Bold', 33), 362), x, 141, white, 'center')
  } else {
    curved(d, lettering(district.toUpperCase(), 'Tinos Bold', 48), white, 'surrey-district',
      `M${x - 195} 152A310 310 0 0 1 ${x + 195} 152`, 385)
  }
  return hung(d, base)
}

// The black marker is an independent plaque, not the extra line on a street corner.
const heritage = ({ name }) => {
  const { street: road, full } = split(name)
  const lines = [...road.split(/\s+/), full].filter(Boolean)
  const rows = lines.map((value) => lettering(value, 'Tinos Bold', 47))
  const w = Math.max(416, ...rows.map(({ width }) => width + 55))
  const h = rows.length * 67 + 216
  const d = plate(w, h, h / 1000, '#211f21', 78)
  put(d, lettering('HERITAGE MARKER', 'Arimo Medium', 16, .33), w / 2, 93, white, 'center')
  rows.forEach((run, j) => put(d, run, w / 2, 168 + j * 67, white, 'center'))
  put(d, lettering('CITY OF SURREY', 'Arimo Medium', 12, .22), w / 2, h - 62, white, 'center')
  return d
}

const southFraser = styled({
  height: 297, minWidth: 978, pad: 37, field: '#1043ac', radius: 7, ink: white, face: 'guide-narrow', types: 'short',
  bands: [{ color: '#15181d', y: 187, height: 110 }],
  art: (d) => mark(d, 'arrow-maru', d.width - 76, 239, 84),
  rows: [
    { align: 'spread', cells: [{ text: 'street', cap: 115, y: 149 }, { text: 'type', cap: 52, y: 91, gap: 32 }] },
    { align: 'spread', right: 135, cells: [
      { text: 'street2', cap: 60, y: 271, face: 'guide-wide' }, { text: 'type2', cap: 32, y: 242, gap: 31 }
    ] }
  ]
})

const robson = styled({
  height: 178, minWidth: 955, pad: 40, field: '#141417', ink: white, radius: 10, face: 'guide-middle', types: 'short',
  borders: [{ inset: 0, width: 9 }],
  art: (d) => mark(d, 'downtown', d.width - 122, 89, 171, 139),
  rows: [{ right: 234, align: 'spread', cells: [
    { text: 'street', cap: 97, y: 136, track: .06 },
    [{ text: 'type', cap: 43, y: 78, gap: 43 }, { text: 'block', cap: 44, y: 133, gap: 43 }]
  ] }]
})
const khalsa = styled({
  height: 150, minWidth: 850, pad: 64, field: '#f46b2b', ink: black, face: 'gothic-c',
  rows: [{ cells: [{ text: 'name', cap: 92, y: 120 }] }]
})

// Osoyoos §4.2 assigns CR to Crescent and CIR to Circle. Keep those abbreviations
// local and put the range on the 9 × 2½ inch tab shown in figure 1.
const osoyoos = ({ name, block = '' }) => {
  const { street, type } = split(name.replace(/\s+(?:Circle|Cir)\.?$/i, ' CIR'))
  const label = [street, type === 'Cres' ? 'CR' : type].filter(Boolean).join(' ').toUpperCase()
  const main = lettering(label, 'Tinos Bold', 101.6)
  const range = fit(lettering(String(block), 'Tinos Bold', 41.275), 205)
  const width = Math.max(533.4, main.width + 127)
  const d = drawing(width, 152.4, .1524, 0, 63.5)
  const x = width / 2
  const edge = `M51 1H${width - 51}a81 81 0 0 1 0 150.4H${x + 114.3}V214.9H${x - 114.3}V151.4H51a81 81 0 0 1 0 -150.4Z`
  path(d, edge, white)
  path(d, edge, black, 2)
  put(d, main, x, 127, black, 'center')
  put(d, range, x, 203, black, 'center')
  return d
}

export const special = {
  osoyoos, 'sooke-veteran': sookeVeteran,
  'abbotsford-komagata-maru': southFraser, 'surrey-top': commemorative, 'surrey-veterans': veterans,
  'surrey-district': district(false), 'surrey-historic': district(true),
  'surrey-heritage': heritage, 'vancouver-robson': robson, 'vancouver-khalsa-diwan': khalsa
}
