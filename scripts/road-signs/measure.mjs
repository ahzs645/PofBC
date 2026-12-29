// Executed in Chromium. Keep the two colour thresholds and histogram bins in sync with
// sheetmetalsigns/scripts/road-overlay.mjs. Both renders use exactly the same page and box.
export async function measure({ picture, drawings }) {
  const load = async (src) => {
    const image = new Image()
    image.src = src
    await image.decode()
    return image
  }
  const page = await load(picture)
  const results = []
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  for (const { id, box: [x,y,w,h], old, current, registered, regions } of drawings) {
    canvas.width = w
    canvas.height = h
    const pixels = (...args) => {
      ctx.fillStyle = '#fff'
      ctx.fillRect(0,0,w,h)
      ctx.drawImage(...args)
      return ctx.getImageData(0,0,w,h).data
    }
    const source = registered ? pixels(await load(registered),0,0,w,h) : pixels(page,x,y,w,h,0,0,w,h)
    const bins = new Map()
    for (let i = 0; i < source.length; i += 4) {
      const bin = (source[i]>>5)*64 + (source[i+1]>>5)*8 + (source[i+2]>>5)
      bins.set(bin,(bins.get(bin) ?? 0)+1)
    }
    const [[bin]] = [...bins].sort((a,b) => b[1]-a[1])
    const [r,g,b] = [bin>>6, (bin>>3)&7, bin&7].map(v => v*32+16)
    const distance = (data,i,r,g,b) => Math.abs(data[i]-r)+Math.abs(data[i+1]-g)+Math.abs(data[i+2]-b)
    const ink = new Uint8Array(w*h)
    const compare = async (svg) => {
      const drawn = pixels(await load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)),0,0,w,h)
      let union = 0, common = 0
      for (let j = 0; j < ink.length; j++) {
        const i = j*4
        const a = distance(source,i,r,g,b) > 150, c = distance(drawn,i,r,g,b) > 150
        const same = a && c && distance(source,i,drawn[i],drawn[i+1],drawn[i+2]) < 190
        if (a || c) union++
        if (same) common++
        ink[j] = same ? 1 : a && c ? 4 : a ? 2 : c ? 3 : 0
      }
      const ratio = (n,d) => d ? +(n/d).toFixed(5) : null
      const details = regions.map(({ name, box: [left,top,right,bottom] }) => {
        let hit = 0, total = 0
        for (let y = Math.max(0,Math.floor(top*h)); y < Math.min(h,Math.ceil(bottom*h)); y++)
          for (let x = Math.max(0,Math.floor(left*w)); x < Math.min(w,Math.ceil(right*w)); x++) {
            const v = ink[y*w+x]
            if (v) total++
            if (v === 1) hit++
          }
        return { name, match: ratio(hit,total) }
      })
      return { score: ratio(common,union), common, union, details }
    }
    const before = old ? await compare(old) : null
    const after = await compare(current)
    // The difference map is diagnostic only. It never enters the SVG or PNG artwork.
    const palette = [[255,255,255],[29,46,65],[216,58,48],[0,131,195],[152,64,190]]
    const map = ctx.createImageData(w,h)
    for (let i=0; i<ink.length; i++) {
      const color = palette[ink[i]]
      map.data[i*4] = color[0]
      map.data[i*4+1] = color[1]
      map.data[i*4+2] = color[2]
      map.data[i*4+3] = 255
    }
    ctx.putImageData(map,0,0)
    results.push({ id, before, after, image: canvas.toDataURL().split(',')[1] })
  }
  return results
}
