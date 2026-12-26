const BLACK = '#1b1c20'
const SKY = '#4187b0'
const WATER = '#3a78a2'
const GREEN = '#13805b'
const CREAM = '#efe6c1'
const RED = '#d32a37'
const OCHRE = '#b48d14'

export default {
  id: 'hells-gate-airtram',
  title: 'Hell’s Gate Airtram',
  place: 'Boston Bar',
  topic: 'towns',
  listings: ['137860760422'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [254, 300], mm: 20, sizeFrom: 'ruler', ground: '#c3c8cc',
  blurb: 'A red and cream gondola hangs over the Fraser at the narrowest point of its canyon.',
  about: ['The Airtram carries visitors down across the Fraser River at Hell’s Gate, where the canyon walls squeeze the whole river into a narrow slot.', 'The pin is shaped like a highway shield, and the cabin fills the middle of it with the river far below.'],
  details: [
    { part: 'Gondola', label: 'The gondola', words: 'The cabin hangs from one long cream arm, with a passenger at the window.' },
    { part: 'Canyon', label: 'The canyon', words: 'Green ridges fold down to the river, one behind another.' },
    { part: 'Walls', label: 'Stone walls', words: 'Courses of stone climb away on both sides, each block a separate chip of enamel.' },
    { part: 'Name', label: 'Hell’s Gate Airtram', words: 'Tall black capitals fill the panel across the top.' }
  ],
  links: [],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M16 0H238Q254 0 254 16V246Q254 259 242 263L127 300L12 263Q0 259 0 246V16Q0 0 16 0Z',
  draw(k) {
    const M = k.metal
    const panel = 'M17 77H230V249L124 287L17 247Z'
    const inside = (s) => `<clipPath id="panel"><path d="${panel}"/></clipPath><g clip-path="url(#panel)">${s}</g>`
    // Courses of blocks between two edges, each edge given by its ends.
    const wall = (ax, ay, bx, by, cx, cy, dx, dy, across, rows, fill) => k.repeat(rows, (r) => k.repeat(across + 1, (i) => {
      const at = (u, v) => { const s = Math.min(1, Math.max(0, u)); return [ax + (bx - ax) * s + (cx - ax + (dx - bx - cx + ax) * s) * v, ay + (by - ay) * s + (cy - ay + (dy - by - cy + ay) * s) * v] }
      const [a, b] = [(i - (r % 2 ? 0.5 : 0)) / across, (i + 1 - (r % 2 ? 0.5 : 0)) / across]
      const [g, t, l] = [0.016, (r + 0.16) / rows, (r + 0.84) / rows]
      return Math.min(1, b) - Math.max(0, a) < 0.06 ? '' : k.p(k.polygon(at(a + g, t), at(b - g, t), at(b - g, l), at(a + g, l)), fill)
    }))
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Border', k.p('M20 8H234Q246 8 246 20V243Q246 254 236 257.500L127 292L18 257.500Q8 254 8 243V20Q8 8 20 8Z', 'none', BLACK, 3.6), k.l('M8 62.500H246', BLACK, 3.2)),
      k.layer('Name', k.text('HELL’S GATE AIRTRAM', { x: 126, y: 54, h: 34, w: 217, track: 0.03, font: 'anton-400', fill: BLACK })),
      k.layer('Canyon', k.p(panel, SKY), inside(
        k.p('M13.4 91.1C22.1 88.7 39.6 83.9 50.2 83.7C60.8 83.5 71.6 87.6 77 89.7L77 194.2L13.4 130.6L13.4 91.1Z', GREEN, M, 3) + k.l('M13.4 96.4C16.9 99.4 23.9 105.4 28.5 108.8C33 112.3 38.2 115.6 40.8 117.2', M, 3) + k.l('M54.2 112.5L77 107.8', M, 3) + k.l('M13.4 123.2C18.9 122.7 29.9 121.7 36.8 119.9C43.8 118 48.5 111.9 55.2 112.2C61.9 112.4 72 118.3 77 121.2', M, 3) +
        k.p('M13.4 132.6C21.9 135.3 39.1 140.7 46.9 145.6C54.1 150.2 54.7 157.4 60.3 162.4C65.8 167.4 75.5 173 80.4 175.8L80.4 301.3L13.4 301.3L13.4 132.6Z', WATER, M, 3) +
        k.p('M93.7 89.1C100.3 87.3 113.3 83.7 123.9 84C134.5 84.4 144.5 90.6 157.4 91.1C170.2 91.6 187.5 87.3 200.9 87.1C214.3 86.8 229.9 88.8 237.7 89.7L237.7 334.8L200.9 274.6C199.9 270.1 198 261.2 192.5 254.5C186.7 247.2 171.9 237.7 165.7 231C160.5 225.3 159.3 220 155.7 214.3C152.1 208.6 146.7 200.8 144 196.9L93.7 167.4L93.7 89.1Z', GREEN, M, 3) +
        k.l('M93.7 100.4C96.4 99.5 101.7 97.7 106.5 99.4C112.6 101.7 124.3 110.1 130.6 113.8C135.9 117 137.8 122.9 144 121.9C152.3 120.5 170.5 109 180.8 105.5C190.5 102.1 196.4 99.5 205.9 100.4C215.4 101.4 230.3 107.9 237.7 111.2', M, 3) + k.l('M93.7 121.2C100.8 121.3 115 121.6 123.9 123.2C132.8 124.8 138.4 129.6 147.3 130.9C156.2 132.2 168.5 129.6 177.5 130.9C186.4 132.3 196.1 136.7 200.9 139', M, 3) + k.l('M199.2 200.9L237.7 206.9', M, 3) +
        k.p('M144 196.9C146.7 200.8 152.1 208.6 155.7 214.3C159.3 220 160.5 225.3 165.7 231C171.9 237.7 186.7 247.2 192.5 254.5C198 261.2 199.9 270.1 200.9 274.6L167.4 301.3L67 301.3L67 200.9L144 196.9Z', WATER))),
      k.layer('Walls', inside(k.p('M144 164.7L237.7 124.6L237.7 143.3L144 185.8Z', M) + wall(145, 165, 231, 128, 145, 185, 231, 143, 6, 4, GREEN) + k.p('M10 231L75.3 202.6L75.3 227L10 252.8Z', M) + wall(16, 230, 74, 204, 16, 250, 74, 226, 4, 3, SKY))),
      k.layer('Lookout', k.p('M177.5 180.8L198.2 180.8C199 183.5 200.4 188.8 200.9 194.2C201.5 201 199.9 215 201.6 221.7C203.1 227.8 207.9 228.8 210.9 234.4C213.9 240 217.7 250.1 219.6 255.1L203.6 259.8L171.4 233.7C171.8 227.4 172.4 214.7 172.8 207.6C173.1 200.9 172.7 195.3 173.4 190.8C174.2 186.6 176.4 182.7 177.5 180.8Z', OCHRE, M, 3), k.c(187.500, 168, 6, OCHRE, M, 3), k.l('M191.5 189.2L191.5 200.9', M, 4), k.l('M184.8 231L202.6 231', M, 3), k.l('M190.2 239.4L208.3 238.7', M, 3), k.l('M195.9 247.8L214.3 246.8', M, 3), k.l('M172.8 216L182.5 210.9', M, 3)),
      k.layer('Gondola', k.p('M77 77H92.500V128C93 141 99 147 108 149.500L137 151L131 167L77 170Z', CREAM, M, 3), k.l('M86 77V136C87 152 92 158 100 163', M, 3),
        k.p('M121.2 168.1L142.3 150.7L144.6 231L121.2 251.8Z', CREAM, M, 3), k.p('M123.2 231L144 205.9L144.6 231L121.2 251.8Z', RED, M, 3), k.l('M132.9 159L132.9 241.7', M, 3),
        k.p('M91.1 154.7L134.9 154L129.2 166.1L102.1 166.1Z', RED, M, 3), k.p('M105.5 158L117.2 158L114.5 162.7L107.8 162.7Z', M), k.p('M121.2 158L127.2 158L123.9 162.7L119.2 162.7Z', M),
        k.p('M73 170.1L121.9 168.1L121.2 251.8C111.3 252.2 91.6 253 83.7 251.8C78.8 251 75.3 249.1 73.7 244.4C71.9 239.3 73.1 230.4 73 221C72.9 208.6 73 182.9 73 170.1Z', CREAM, M, 3.4), k.p('M73.7 173.4L120.5 173.4L120.5 189.2L73.7 189.2Z', RED, M, 3), k.p('M74.3 230.4L120.5 230.4L120.5 250.4C110.8 250.8 91.3 251.6 83.7 250.4C79.4 249.8 76.6 247.1 75 243.7C73.4 240.4 74 233.7 74.3 230.4Z', RED, M, 3),
        k.p('M77.7 226.7C77.4 223 76.7 215.7 77.3 212.6C77.8 210.3 80.2 208.9 81.4 208.3C81.3 206.3 81.1 202.3 82 200.9C83 199.5 85.8 199.2 87.1 199.9C88.3 200.6 89.3 203.5 89.7 204.9C89.3 205.6 88.5 207 89.1 208.3C89.8 209.8 93.6 211.2 94.4 214.3C95.2 217.4 94.2 223.6 93.7 226.7L77.7 226.7Z', RED, M, 2.6)),
      k.layer('Frame', k.p(panel, 'none', M, 3))
    ]
  }
}
