const CREAM = '#efe9d9'
const INK = '#14130f'
const TRACE = 'barkerville-gold-rush-miner'

export default {
  id: 'barkerville-gold-rush-miner',
  title: 'Barkerville gold panner',
  place: 'Barkerville',
  topic: 'towns',
  listings: ['115299399565'],
  kind: 'round',
  size: [300, 300], mm: 50, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A crouching gold panner under the arched name of the Cariboo’s most famous gold rush town.',
  about: ['Barkerville boomed on Williams Creek in the 1860s and is still there to walk through today. Its button goes back to the start of the story: one prospector crouched over a pan.', 'The whole badge is one colour, black on cream, laid out like an old mining company’s trademark.'],
  details: [
    { part: 'Panner', label: 'The gold panner', words: 'Hat, hunched back and pan are all one black shape.' },
    { part: 'Hills', label: 'The hills', words: 'Two lines of hills run behind, drawn with a loose pen.' },
    { part: 'Tools', label: 'Wheel, pick and shovel', words: 'The miner’s tools are crossed behind a wheel at the top of the diamond.' },
    { part: 'Name', label: 'Barkerville', words: 'The name bends over the diamond in tall letters with a line cut down each stem.' }
  ],
  links: [],
  backSeen: true,
  draw(k) {
    const own = (name) => k.p(k.traced(TRACE, name), INK)
    const dots = (x1, y1, x2, y2, n) => k.repeat(n, (i) => { const [x, y] = [x1 + (x2 - x1) * i / (n - 1), y1 + (y2 - y1) * i / (n - 1)]; const s = Math.hypot(x2 - x1, y2 - y1); const [u, v] = [(x2 - x1) / s * 1.2, (y2 - y1) / s * 1.2]; return k.l(`M${(x - u).toFixed(1)} ${(y - v).toFixed(1)}L${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`, INK, 1.5) })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), CREAM)),
      k.layer('Diamond', k.l('M99.1 67.6L149.3 19.4L197.5 62.9', INK, 3.4), k.l('M55.6 140.6L108.5 198.9', INK, 5), k.l('M237.1 136.6L172.8 198.9', INK, 5), k.l('M123.2 216.3L140 235L157.4 216.3', INK, 5),
        dots(70, 133, 116, 196, 17), dots(65, 134, 110, 196, 17), dots(228, 131, 168, 196, 19), dots(233, 133, 174, 196, 18), dots(106, 64, 127, 45, 7), dots(110, 67, 129, 49, 6), dots(170, 47, 186, 62, 6), dots(133, 217, 140, 225, 3), dots(147, 217, 141, 225, 3)),
      k.layer('Tools', own('tools')),
      k.layer('Hills', own('hills')),
      k.layer('Panner', own('miner')),
      k.layer('Name', k.p(k.traced(TRACE, 'name'), INK, INK, 0.7)),
      k.layer('British Columbia', k.p('M60.9 228.7L52.9 221.7L36.8 230.4L43.5 235.7L42.2 244.8C46.2 242.1 54.4 236.7 60.3 233.7C66.2 230.7 73.8 228.3 77.7 227L64.3 229.7L60.9 228.7Z', CREAM, INK, 1), k.p('M223.7 217C227.2 217.7 234.2 219.1 239.4 222C244.6 224.8 251.6 231 255.1 234L248.8 238.4L247.8 248.4C244.5 245.2 237.9 238.8 231 235C224.1 231.2 212.2 227.5 206.2 225.7L219.6 229L223.7 217Z', CREAM, INK, 1), k.p('M64.3 229.7L77.7 227L77.7 225Z', INK), k.p('M206.2 225.7L219.6 229L206.9 223.7Z', INK),
        k.p('M60.3 214.3C69.1 211 86.8 204.5 100.4 201.6C114.1 198.7 128.3 196.8 142.3 196.9C156.2 196.9 170.4 199 184.2 201.9C197.9 204.8 216 211.1 225 214.3L220 229.7C211.2 226.7 193.7 220.8 180.8 218C167.9 215.2 155.4 212.9 142.3 212.9C129.2 212.9 115.1 215.2 102.1 218C89.1 220.8 72.6 226.7 64.3 229.7L60.3 214.3Z', CREAM, INK, 1.1),
        k.pathText('BRITISH  COLUMBIA', { along: 'M67 222.3C74.5 219.8 89.6 214.7 102.1 212.3C114.7 209.9 129.2 207.9 142.3 207.9C155.4 207.9 168.2 209.9 180.8 212.3C193.4 214.7 209.5 219.8 217.6 222.3', h: 9.4, w: 134, font: 'tinos-700', fill: INK }))
    ]
  }
}
