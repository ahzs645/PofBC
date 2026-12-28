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

// Small ornaments and faint outlines need different colour separation
// and island limits from the larger, plainly painted fields.
const impressions = {
  'cha-1321-flag-3': {"inkCodes":"345bce fffffe 1e2e4d afa7a1 ffaae1 1a1818 c1c7d2 252636 9aa4b5 352c2b 5d7441 32862a 648552 f2b6db 90a06d","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1458-arms-1': {"inkCodes":"ffffff 2d568a cda271 af3439 ceddc6 001112 7ea581 29523e 714e39 a57551 878686 000509 4b5860 7d8392 8e9b7f d7e1f0","size":1110,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1501-flag-2': {"inkCodes":"fefefe 000075 8e8783 000115 cec1b5 c59c40 80713a 000034 001648 063a89 001a96 403936 2c349c","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-1502-arms-1': {"inkCodes":"ffffff 000041 d6b176 000000 9d0201 72716e 4e0100 d5cec5 9d601e a5a199 494a4a 003425 074216 233828 303037","size":1110,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1507-flag-2': {"inkCodes":"f1ede2 1a598a 000156 868da2 878686 cd9c50 e6b94e b39362 b7afa1 053967 140c04 372b27 a98331","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-1508-flag-1': {"inkCodes":"00497e f1ede2 858699 396996 cd9c50 e6b94e b39362 b7afa1 022957 140c04 372b27 a98331","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-1541-flag-2': {"inkCodes":"f8f3e8 314e7d 000000 d1aa62 6d4316 9daab4 f9f6ef 1c315a 242325 81612b b1a599 496790 c99757 442c14","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-1564-arms-1': {"inkCodes":"ffffff 06211a cd9245 2e4192 f9e2ac 6e5959 a59699 761d01 422f30 e9c177 36714a 111111 233c35","size":1110,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1606-flag-2': {"inkCodes":"ffffff 012169 a59f9a 4d0501 516e5d 1a1818 cdcdce 005726 b66142 375797 304461 6b331d","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1644-badge-3': {"inkCodes":"ffffff b94201 220000 ad823d f2b28e 6e3d00 1a1818 be733d efbb91 874315 97380a 812200 6e2e02 b49c64","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1644-badge-4': {"inkCodes":"ffffff b94200 edae8a e2a98a 9d310d 812101 501d09 b4460b f4c8b3","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1707-badge-3': {"inkCodes":"ffffff 000100 b18200 ca99a5 a10159 6a0100 aa5672 878686 efad8e d05377 5e0c1d c86b83 951822 673622","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-1739-arms-1': {"colours":19,"cutoff":1,"separation":31,"neutral":0,"dust":4,"size":1290,"keepGreys":false,"paperLimit":244,"inkCodes":"004e27 fffefe c9a25e 000000 f6dda6 000a69 ae6500 bab9aa e9be7d 7d998e 012e09 f6eed2 651e00 00417a 000035 c58132 564e45 d1cab9 b6914a 777369 e0dfd3 3a3831"},
  'cha-1739-flag-2': {"colours":13,"cutoff":4,"separation":48,"neutral":0,"dust":4,"size":1190,"keepGreys":false,"paperLimit":242,"inkCodes":"004e27 ffffff d1aa66 000100 7a0101 b67200 598164 d9d5c5 b2aaa2 b18a51 355e3e 777369 e2dfd7 3b3831"},
  'cha-1831-arms-1': {"inkCodes":"ffffff c12e39 213da6 d1aa7a 162a2a 656a71 b6b6b5 662129 2d624d b57151 c9e3ee 919191 17191a","size":1110,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-1844-flag-2': {"inkCodes":"b9a24d 427d3d feffff 1e69b2 1a1818 878686 efebcf 367695 31456f f5eee4 fbd95f 12618f","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-2023-badge-3': {"inkCodes":"d12632 015631 ebefed c19649 552a21 1a1818 878686 ac1e22 831a21 680f18 e6352a b92f22 045c40 006042 04703e 254836 469b60","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-2209-badge-3': {"inkCodes":"ffffff 0f2778 232a86 442918 181518 cc9b53 d7aa61 8a4c1b e3b761 c11b0d 752011 675533 031b4e b2aa9e fbdc8c 615339","size":1180,"dust":5,"cutoff":3,"accuracy":0.69},
  'cha-2209-flag-2': {"inkCodes":"222d96 010001 fffeed be9146 878686 f9f8ed fffefe 222b87 353168 696173 a91e28 583f22 d2bb8a 22316e 65542a 15153e","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-2277-badge-3': {"inkCodes":"01559e 010000 c19142 dabe01 428eca 002259 5c491a d6eeff 878686 523707 522911 89612b 014179 3380ad cc9445 6e4e2f","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-2277-flag-2': {"inkCodes":"015da9 fefffe 010000 ba8d41 c2c9c5 878686 372114 b0853c d0973e 154967 2793ac 826331 674313 512200 ae7214","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-350-badge-2': {"size":1270,"dust":4,"cutoff":4,"accuracy":0.7,"inkCodes":"ffffff 130f16 cbaa60 2465b2 aa2512 c8becc 562f30 867570 10441f 267038 92b77c e0bd76 9b5734 07347a f3dd9f cab259"},
  'cha-350-flag-1': {"inkCodes":"ffffff 2463b1 170f17 d2a96b 164e2e 09367c 8b4a3c 8a7f72 7391c0 060e22 2464bc 3d2920 d2c7cb f4d27b","size":989,"cutoff":3,"dust":4,"accuracy":0.65},
  'cha-357-arms-1': {"inkCodes":"ffffff 0e4aa4 aa1a09 5e5561 d2d1d2 010001 d1a246 39323e 86818a c18925 264629 878b48 f2d38e 541913 643815 012657 e6e8ea","accuracy":0.71,"dust":5,"cutoff":4,"size":1180},
  'cha-357-badge-3': {"inkCodes":"ffffff 0e4aa4 aa1a09 103226 20512c 477938 d1ad61 c2bec1 655f6a 1a1818 e9c680 a46f3d 371110 bcb284 886437 f4e2ae 002262","accuracy":0.71,"dust":5,"cutoff":4,"size":1180},
  'cha-587-arms-1': {"inkCodes":"ffffff 000100 0101d9 f1de3a 6e0101 31c220 01016d e9d0ad 955437 fffe82 4473f5 eb0500 d47b00 853525 efb68a 86a642 dbd4c3 334f19","accuracy":0.71,"dust":5,"cutoff":4,"size":1180},
  'cha-610-badge-3': {"inkCodes":"005ab9 fffffe 211a16 ffc747 a21e09 ffe998 676256 b67932 985729","dust":6,"size":1150},
  'cha-621-arms-1': {"inkCodes":"f0efea 297a9d b59a55 aa3619 6d7d75 a2aaa1 152126 395251 becdce 005282 714635 6698ad 171718 615749 747681 2e4d5f","size":1130,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-675-badge-3': {"inkCodes":"ffffff 000100 ff2d53 fafe2c 764a0d 878686 694424 91683a ca996d d0ad81 341d09 61370f fbc935 538e1e","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-675-flag-2': {"inkCodes":"ffffff 000100 e5ca4d 2e4dcd 764e25 21963e 878686 64412e 8b5836 967258 c29d79 321e11 e4c18a","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-686-flag-1': {"inkCodes":"ffffff 0609a1 b58921 887677 1a1818 a68f88 371c15 19182b d1c0bf 001c77","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-756-flag-2': {"inkCodes":"00823a ffee45 fffefe 002e00 52dfc1 b45600 1a1818 463826 aa7d53 e8cf92 fbf7d3","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-822-flag-2': {"inkCodes":"ffffff 010000 1612b6 d5b149 912200 7e8e9b 0a0e5e ffee81 878686 057a08 003c08 61521d","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-914-badge-2': {"inkCodes":"1146d5 fffeff d1a24a 000115 7d4e01 878686 161519 43270f 514023 eecb9a","size":964,"dust":4,"accuracy":0.74,"paperLimit":240,"neutral":0,"keepGreys":false},
  'cha-925-flag-2': {"inkCodes":"005e2d fefffe d2a13d 012202 697976 1951c5 7e4602 1a1818 e7b351 3e2711 3b1f06","size":920,"dust":4,"accuracy":0.78,"paperLimit":231,"neutral":0,"keepGreys":false},
  'cha-94-arms-1': {"neutral":0,"inkCodes":"fafaf9 0545a5 111626 7bb1b5 115162 297f91 c5cdda dda983 878686 181819 2e79ad bba38e","dust":4,"size":1240},
  'institution-unbc-full-arms-colour-source': {"size":1480,"accuracy":0.77,"colours":15,"cutoff":9,"separation":56,"dust":7,"paperLimit":243,"inkCodes":"fffefe 0135fe 42710d fefe7a c53e01 fda649 7d8aa5 2e2221 911a01 3e92fe c6fafe aeb4c3 384062 fdeec5 fed03a c18f56 303c20 ad6508 e8b680"}
}

export function curveArmFit(item, side) {
  const { id, kind } = item
  const settings = armFit(item, side)
  const registered = id.startsWith('cha-')
  if (!settings.inks && registered) {
    const detailed = kind === 'arms'
    Object.assign(settings, {
      colours: detailed ? 13 : 8, separation: detailed ? 62 : 69,
      accuracy: detailed ? .82 : .7, cutoff: detailed ? 7 : 13,
      dust: Math.max(6, Math.floor(Math.min(side / 63 + 2, 13))),
      size: Math.round(Math.min(detailed ? 1200 : 1030, Math.max(770, side * 1.82)))
    })
  }
  if (id === 'cha-345-badge-4') Object.assign(settings, { inks: ['#050404', '#ca9c48', '#733901'], accuracy: .6 })
  if (id === 'institution-ufv-full-arms-colour-2019-source') {
    settings.inks = 'fefefe 359744 fec62f 292929 5a99c9 8e423a b1bdd6 22356a 6b7483 dadde6 76c566 9199a5 515152 729246 db423d cda99a 2a693e'.split(' ').map(i => '#' + i)
  }
  if (!settings.inks && registered) settings.keepGreys = true
  if (id === 'cha-1353-arms-1' || id === 'cha-1104-arms-1') settings.accuracy = .84
  const { omitPaper, inkCodes, paperLimit, ...rest } = impressions[id] ?? {}
  if (omitPaper) delete settings.isolate
  if (paperLimit) settings.isolate = image => removePaper(image, [], paperLimit)
  if (inkCodes) settings.inks = inkCodes.split(' ').map(c => '#' + c)
  return Object.assign(settings, rest)
}
