import { clearLetters } from './civic-lettering.mjs'

// Flood only the paper touching an edge. White charges, scrolls and other
// enclosed parts of the design must remain white on a dark background.
export function removePaper({ info: { width, height }, data }, openings = [], threshold = 211) {
  const size = width * height
  const queue = new Uint32Array(size)
  let start = 0, end = 0
  function add(i) {
    const p = i * 4
    const paper = Math.min(data[p], data[p + 1], data[p + 2])
    if (data[p + 3] === 255 && paper >= threshold) {
      data[p + 3] = Math.max(0, (245 - paper) * 2)
      queue[end++] = i
    }
  }
  for (let x = 0; x < width; x++) { add(x); add(size - width + x) }
  for (let y = width; y < size - width; y += width) { add(y); add(y + width - 1) }
  for (const [x, y] of openings) add(y * width + x)
  while (start < end) {
    const i = queue[start++]
    if (i >= width) add(i - width)
    if (i < size - width) add(i + width)
    if (i % width) add(i - 1)
    if (i % width < width - 1) add(i + 1)
  }
}

// The edge of the paper is continuous with the painted whites in some
// small JPEGs. Stop at the faint pencil line around the horse, eagle,
// snowflake or flag. Extra seeds reach the paper inside open silhouettes.
const paper = (threshold, ...openings) => ({
  isolate: image => removePaper(image, openings, threshold)
})

const scroll = (id, palette, size = 1320, dust = 7) => ({
  palette, size, dust,
  isolate: image => { removePaper(image); clearLetters(id, image) }
})

const variants = {
  'cha-610-arms-1': paper(234),
  'cha-94-arms-1': paper(230),
  'cha-449-arms-1': paper(229),
  'cha-529-arms-1': paper(232),
  'cha-357-badge-3': paper(224),
  'cha-499-arms-1': paper(231),
  'cha-1458-flag-2': paper(224),
  'cha-925-badge-3': paper(232),
  'cha-1449-arms-1': paper(243, [107, 366], [365, 328], [114, 260], [271, 103]),
  'cha-1449-flag-2': paper(234),
  'cha-523-arms-1': paper(231),
  'cha-2023-arms-1': paper(233),
  'cha-675-arms-1': paper(229),
  'cha-370-badge-3': paper(211, [119, 162]),
  'cha-1507-arms-1': paper(240),
  'institution-cnc-official-art': paper(211, [311, 105], [153, 377], [397, 398], [123, 401], [212, 189], [167, 219],
    [343, 192], [322, 219], [155, 273], [359, 302], [245, 230]),
  // The separate mask in Langara Policy 400, p. 1, is entirely opaque.
  // The very light colours, including the near-white paper, are in the JPEG.
  'institution-langara-full-arms-policy-source': {
    palette: 'ffffff cccdcd dbe3d2 d9e7d0 fefbd2 fbcdda f1cfd0',
    isolate: undefined, size: 1630, dust: 6, tolerance: .4, underlay: true
  },
  'cha-345-flag-3': {
    palette: 'cdae51 0065aa 010101 052e51', dust: 14
  },
  'cha-113-badge-1': {
    palette: 'ffffff 082700 e20101 0e0d8d f2b238 00b9fe d17a00 b50901 315881 0d0b10 0405a2 777572 cacac8 fde6a4',
    size: 1400, dust: 6, neutral: 29
  },
  'cha-474-flag-2': {
    palette: 'ffffff f91a0c 956423 151017 051398 ffe558 101135',
    size: 980, dust: 12
  },
  'cha-474-badge-3': {
    palette: 'ffffff 101017 f90b08 a07b39 fff65a 0c137e 780706 ff4424 aabad5 ffc1b4',
    size: 910, dust: 9
  },
  'cha-756-arms-1': scroll('cha-756-arms-1',
    'ffffff fee63d fffe79 ffa801 db6800 864014 040300 008544 005231 022810 02baa6 7de5c4 b6feed 769e8c fefec4'),
  'cha-1663-arms-1': scroll('cha-1663-arms-1',
    'ffffff eae4d5 003267 11121e 001450 38598b d2ccbd a8a9a3 394556 491c0d 856053 7791ae 623c2d'),
  'cha-1541-arms-1': scroll('cha-1541-arms-1',
    'ffffff d4a766 160a08 2a4575 7d0101 003d00 cec5ba 460501 f1eada 6d6165 814100 939298 ae752a 092e62 d6ba8a 000031 592500'),
  'cha-1707-arms-1': scroll('cha-1707-arms-1',
    'ffffff 150e0d 970707 0d155f b1b9c6 005a00 ddd9d5 71655d 4d0000 002d00 a16800 c29656 42352d 080d38 9e9289'),
  'cha-507-arms-1': scroll('cha-507-arms-1',
    'ffffff e6e3db c12d2a 263681 d6d1be 5972b9 262625 c8a24d b3b1a2 edce7a 598976 7d4f36 3d519d 2d564a 85928d faf5b5 71120e', 1040),
  'cha-1353-arms-1': {
    palette: 'ffffff 21140d 564438 0041c9 0c2982 162769 cc9052 dcad61 9b6c3b 714123 1b7333 48a050 182c23 9caeb9 536677 b4b9c7 f0d56c 805b97 723714 ffebac',
    size: 1350, dust: 8, isolate: image => { removePaper(image); clearLetters('cha-1353-arms-1', image) }
  },
  'cha-1104-arms-1': {
    palette: 'ffffff 262421 4a3932 534d4b 818482 c3c6c8 e7ebeb 004b2c 008047 449951 756237 c09546 f1d781',
    size: 1320, dust: 6, isolate: image => { removePaper(image); clearLetters('cha-1104-arms-1', image) }
  },
  'vancouver-1969-official-mono': { colours: 3, dust: 3 }
}

export function armFit(item, side) {
  const { kind, id } = item
  const { palette, ...options } = variants[id] ?? {}
  const simple = kind === 'flag' || kind === 'badge'
  return {
    colours: simple ? 11 : 17, separation: 44, cutoff: 2.5,
    size: Math.round(Math.min(1370, Math.max(760, side * 1.92))),
    dust: side > 640 ? 8 : 5, tolerance: 0.49,
    ...(item.original?.endsWith('.jpg') || item.original?.endsWith('.jpeg') ? { isolate: removePaper } : {}),
    ...(palette ? { inks: palette.split(' ').map(c => '#' + c) } : {}),
    ...options
  }
}
