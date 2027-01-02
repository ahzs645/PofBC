import outlines from './outlines.json' with { type: 'json' }

// Crowsnest heading. Cap height 1000, flat-ended wedges, a low crossbar,
// small counters and round O. The advances are independent of the face.
const heading = {
  C: [1030, 'M890 -690H808Q730 -893 564 -893C199 -893 201 -108 550 -108Q749 -108 854 -287L936 -222Q839 17 515 17C-101 17 -100 -1017 525 -1017Q720 -1017 821 -944L890 -993Z'],
  R: [929, 'M52 0V-92L135 -124V-875L52 -907V-1000H472Q849 -1000 849 -746Q849 -554 624 -493L837 -124L920 -85V0H634L402 -454H360V-121L451 -90V0ZM360 -576H429Q609 -576 609 -735Q609 -877 455 -877H360Z'],
  O: [1110, 'M54 -500C54 -1187 1056 -1187 1056 -500C1056 187 54 187 54 -500ZM296 -500C296 27 814 27 814 -500C814 -1027 296 -1027 296 -500Z'],
  W: [1370, 'M20 -1000H422V-913L331 -875L508 -343L646 -766L609 -874L535 -910V-1000H931V-910L844 -874L1015 -360L1175 -875L1078 -912V-1000H1360V-912L1293 -871L1001 5H907L707 -583L499 5H405L99 -871L20 -912Z'],
  S: [813, 'M688 -1005V-691H601Q566 -885 397 -885Q262 -885 262 -777C262 -594 752 -657 752 -298Q752 22 393 18Q230 18 144 -44L67 0V-329H164Q208 -115 400 -115Q542 -115 542 -239C542 -421 60 -376 60 -723Q60 -1016 376 -1016Q496 -1016 603 -962Z'],
  N: [1008, 'M60 -1000H370L750 -393V-874L645 -914V-1000H978V-914L890 -874V8H755L286 -712V-125L394 -88V0H57V-88L145 -125V-875L60 -911Z'],
  E: [808, 'M61 -1000H740V-742H661L596 -878H377V-578H537L570 -662H648V-358H570L537 -453H377V-127H606L681 -271H761V0H61V-93L145 -126V-875L61 -908Z'],
  T: [850, 'M32 -1000H818V-730H741L672 -875H541V-127L642 -91V0H208V-91L308 -127V-875H178L109 -730H32Z'],
  P: [880, 'M55 0V-88L140 -123V-875L55 -908V-1000H480Q840 -1000 840 -718Q840 -428 460 -428H367V-127L472 -91V0ZM367 -557H438Q601 -557 601 -720Q601 -873 446 -873H367Z'],
  A: [1065, 'M21 0V-90L105 -126L477 -1000H604L963 -126L1040 -90V0H610V-90L705 -126L653 -264H316L263 -126L363 -90V0ZM369 -389H606L493 -697Z'],
  ' ': [1050, '']
}

const metric = { cast: 714, title: 655, credit: 655, han: 900, heading: 1000 }
const round = v => Math.round(v * 100000) / 100000
const glyph = (font, c) => {
  const pair = font === 'heading' ? heading[c] : outlines[font][c] ?? outlines.cast[c]
  if (!pair) throw new Error('Missing plaque outline for ' + c)
  return pair
}

export function measure (s, font, cap, track = 0) {
  return [...s].reduce((v, c) => v + glyph(font, c)[0] / metric[font] * cap + track, -track)
}

// Construct the same layout in SVG and in the individual raised pieces.
// The old castings have a distinctly low x-height compared to modern type.
export function line (add, s, x, y, width, cap, opts = {}) {
  const { font = 'cast', align = 'centre', gap = 0.065, stretch = 1, justify = false, ink, z, h } = opts
  const track = gap * cap
  const natural = measure(s, font, cap, track)
  const ratio = Math.min(stretch, width / natural)
  const pad = justify && s.length > 1 ? Math.max(0, width - natural * ratio) / (s.length - 1) : 0
  const used = natural * ratio + pad * (s.length - 1)
  let cursor = x + (align === 'left' ? 0 : (width - used) / 2)
  const sy = cap / metric[font]
  for (const c of s) {
    const [a, d] = glyph(font, c)
    const lower = font === 'cast' && 'acemnorsuvwxzə'.includes(c)
    if (d) add(d, ink, z, h, [round(cursor), round(y), round(sy * ratio), round(sy * (lower ? 0.81 : 1))])
    cursor += (a * sy + track) * ratio + pad
  }
}

// Minimize squared variations in line length. This avoids a single word in a
// very short last line and never clips a long proper name.
export function wrap (text, count, font = 'cast', gap = 0.07) {
  const words = text.trim().split(/\s+/)
  const widths = words.map(w => measure(w, font, 1, gap))
  const space = measure(' ', font, 1) + gap * 2
  count = Math.min(count, words.length)
  const target = (widths.reduce((a, b) => a + b, 0) + space * (words.length - count)) / count
  let costs = [0]
  const cuts = []
  for (let row = 0; row < count; row++) {
    const next = Array(words.length + 1).fill(Infinity)
    const from = []
    for (let i = row; i < words.length; i++) {
      if (!Number.isFinite(costs[i])) continue
      let length = -space
      for (let j = i; j < words.length; j++) {
        length += widths[j] + space
        const score = costs[i] + (length - target) ** 2 * (j === words.length - 1 && length < target ? 0.35 : 1)
        if (score < next[j + 1]) { next[j + 1] = score; from[j + 1] = i }
        if (length > target * 1.65) break
      }
    }
    cuts.push(from)
    costs = next
  }
  const rows = []
  let end = words.length
  for (const from of cuts.reverse()) {
    if (from[end] == null) throw new Error('Cannot fit plaque ' + text.slice(0, 30))
    rows.unshift(words.slice(from[end], end).join(' '))
    end = from[end]
  }
  return rows
}
