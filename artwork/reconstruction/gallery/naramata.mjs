import { contour } from '../contours.mjs'
import { capitals } from './lettering.mjs'

const name = () => {
  const a = 'M0 27L11.9 1.7L10.8 0H20.1L19 1.7L31.4 27H22.7L23.6 25.6L21.4 20.3H9.6L7.3 25.6L8.5 27ZM11.2 16.1H19.6L15.3 6.6Z'
  return `<g id="naramata" aria-label="NARAMATA" transform="translate(0 252)">
<path d="M64 0H73.5L72.7 1.1L89.1 18.2V1.6L87.8 0H96L94.8 1.6V25.6L96 27H86.9L87.5 25.9L70.7 8.7V25.6L72.4 27H63.8L65.1 25.6V1.6Z"/>
${[111.9,203.8,301.2,380.2].map(x => '<path transform="translate(' + x + ' 0)" d="' + a + '"/>').join('\n')}
<path d="M159.1 0H179Q188.1 0 188.1 8.2Q188.1 14.1 181.1 15.9L189.1 27H179.9L180.8 25.6L174.6 16.6H167.6V25.6L168.9 27H159L160.5 25.6V1.6ZM167.6 4.7V11.8H177Q181.8 11.8 181.8 8.3T177 4.7Z"/>
<path d="M251.6 27L253 25.5V1.6L251.8 0H261.7L261.1 1.7L269.2 16.3L276.9 1.7L276.3 0H286.1L284.8 1.6V25.4L286.1 27H277L278.3 25.4V9.1L268.8 27L259 9.1V25.4L260.2 27Z"/>
<path d="M343.3 -1L344.5 0H370.1L371.4 -1V6.5L370.1 5.4H360.9V25.6L362.1 27H352.5L353.9 25.6V5.4H344.5L343.3 6.5Z"/>
</g>`
}

const location = () => [
  capitals('OKANAGAN VALLEY', 288, 7.6,
    '64-72 74-81 82-90 92-100 102-110 111-119 121-129 131-139 146-154 155-163 165-171 174-180 183-189 191-198', 'arimo-700'),
  capitals('BRITISH COLUMBIA', 288, 7.6,
    '210-217 220-226 229.5-231.5 234-241 243-245 248-255 258-265 272-280 281-290 292-299 301-309 312-320 323-331 333-335 338-346', 'arimo-700'),
  capitals('CANADA', 288, 7.6, '357-364 366-374 376-383 386-393 395-403 404-412', 'arimo-700'),
  '<path d="M199 293.2H201.8V295L199.9 297.4H198.9L200 295.2H199ZM347 293.2H349.8V295L347.9 297.4H346.9L348 295.2H347Z"/>',
].join('\n')

function scene() {
  return `<defs>
<clipPath id="oval"><ellipse cx="238" cy="181.8" rx="182" ry="140.9"/></clipPath>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#55c3ef"/><stop offset=".54" stop-color="#a9e5f6"/><stop offset=".8" stop-color="#fcfaf0"/><stop offset="1" stop-color="#f9f6db"/></linearGradient>
<linearGradient id="water" x2=".13" y2="1"><stop stop-color="#a1ecd8"/><stop offset=".13" stop-color="#9ef4ec"/><stop offset=".4" stop-color="#3ab2dd"/><stop offset="1" stop-color="#2789b0"/></linearGradient>
<linearGradient id="mountains" x1="0" x2=".9" y2=".35"><stop stop-color="#f4e6a6"/><stop offset=".23" stop-color="#afc287"/><stop offset=".44" stop-color="#80acb0"/><stop offset=".58" stop-color="#648ac1"/><stop offset=".75" stop-color="#9bb499"/><stop offset="1" stop-color="#345781"/></linearGradient>
<linearGradient id="fir" x2=".85" y2=".35"><stop stop-color="#faf39a"/><stop offset=".48" stop-color="#c3cc5b"/><stop offset=".69" stop-color="#72921c"/><stop offset="1" stop-color="#325411"/></linearGradient>
<linearGradient id="vineyard" x2=".95" y2=".25"><stop stop-color="#d4ea69"/><stop offset=".52" stop-color="#d3cfad"/><stop offset="1" stop-color="#d998c1"/></linearGradient>
</defs>
<rect y="38" width="422" height="129" fill="url(#sky)"/>
<g stroke="#344c51" stroke-width="1" stroke-linejoin="round">
<path fill="#7db5c6" d="M54 138C94 111 106 148 199 139L294 137C390 154 384 111 429 137V172H49Z"/>
<path fill="#9ab684" d="M58 148L92 142L125 151Q163 143 197 150L317 148L358 152L393 143L426 156V172H58Z"/>
<path fill="url(#mountains)" d="M84 163L106 154L123 150Q142 127 166 138L209 151L240 153L251 166Z"/>
<path fill="url(#mountains)" d="M163 158L188 152L208 145L229 129L233 119L246 117L267 124L285 126Q304 125 316 137L341 152L342 166H165Z"/>
<path fill="#abba71" d="M61 166C79 153 119 166 144 160Q181 151 207 158L241 153L267 157Q297 148 328 158L382 151L422 155V175H61Z"/>
<path fill="#f1e4b7" stroke="none" d="M83 162L107 163L152 161L173 164L204 166L241 162L278 163L313 159L380 169L384 179H75Z"/>
<path fill="url(#water)" d="M54 169L121 168L163 169L202 171H287L354 172L427 175V352H54Z"/>
</g>
<g fill="#233e45" id="pier">
<path d="M267 189L283 188L336 194V199L284 191L270 192Z"/>
<path d="M269 191V196H271V191ZM276 190V197H278V190ZM285 190V197H287V190ZM292 192V198H294V192ZM299 193V199H301V193ZM307 194V200H309V194ZM314 195V201H316V195ZM321 196V202H324V196Z"/>
<path fill="#9bb6ae" d="M267 189L283 187L331 193L326 194L283 189Z"/>
</g>
<g fill="#ffffff" stroke="#596e6f" stroke-width=".7" id="boats">
<path d="M190.9 162.7L190.5 172.5L186 175L182.3 174Q188.6 169 190.9 162.7Z"/>
<path d="M213.5 161.6Q215.1 180 204 177L201.7 176Q210 171 213.5 161.6Z"/>
</g>
<path fill="url(#vineyard)" d="M215 336Q225 171 426 204L426 339Z"/>
<path fill="#2f5717" d="M49 154L98 202L122 215L142 220L155 251L56 254Z"/>
<path fill="#ecd496" d="M107 223L138 221L148 241H116Z"/>
<path fill="#a9c169" d="M52 187L80 190L111 209L120 251L53 252Z"/>
<path fill="#82a556" d="M61 217L61 197L74 171L77 143L82 171L94 186L99 165L111 193L126 226Z"/>
<g fill="url(#fir)">
<path d="M320 205L327 169L335 132L341 162L347 204Z"/>
<path d="M349 205L354 187L364 176L367 199Z"/>
<path d="M361 205L370 161L379 119L389 176L381 201Z"/>
<path d="M388 201L397 155L402 131L414 199Z"/>
</g>`
}

async function badge({ drawing: { native } }) {
  const inside = (x,y) => ((x-238)/179)**2 + ((y-181.5)/137)**2 < 1
  const title = await contour(native, (r,g,b,x,y) =>
    x > 100 && x < 375 && y > 58 && y < 127 ? (134-g)/215 : 0,
    { id: 'discover', fill: '#300d17', scale: 6, corner: .86, dust: 95, tolerance: .5 })
  const washes = [
    ['sunlit-slopes', '#f1e39c', .57, (r,g,b) => (Math.min(r,g) - b - 12) / 75],
    ['hills', '#517144', .51, (r,g,b) => Math.min((g-b+16)/44,(174-r)/75)],
    ['distant-peaks', '#5e6cb8', .52, (r,g,b,x,y) => y < 168 ? (b-g+4) / 45 : 0],
    ['rows', '#385b13', .82, (r,g,b) => (Math.min(127-r,130-g,98-b))/52],
    ['pen', '#0e2613', .88, (r,g,b) => (96 - (r+2*g+b)*.25)/45],
  ]
  const details = await Promise.all(washes.map(async ([id,fill,opacity,weight]) => {
    const part = await contour(native, (r,g,b,x,y) =>
      inside(x,y) && y > 126 && y < 234 ? weight(r,g,b,x,y) : 0,
    { id, fill, scale: 3, dust: 25, tolerance: .58 })
    return `<g opacity="${opacity}">${part}</g>`
  }))
  return `<g clip-path="url(#oval)">
${scene()}
${details.join('\n')}
<path d="M221 323L226 300M228 323L233 301M264 323L268 300M271 323L275 303" stroke="#344719" stroke-width="1.5"/>
<path d="M247 323L251 303H268L264 323Z" fill="#e196c0"/>
${title}
</g>
<ellipse cx="238" cy="181.8" rx="190.7" ry="146.1" stroke="#094a08" stroke-width="14.7" fill="none"/>
<ellipse cx="238" cy="181.8" rx="190.7" ry="146.1" stroke="#a4c49b" stroke-width="7.8" fill="none"/>
<rect x="41.4" y="236.3" width="393.3" height="74.3" fill="#faebc6" stroke="#044905" stroke-width="2.6"/>
<rect x="44.9" y="239.8" width="386.3" height="67.3" fill="none" stroke="#044905" stroke-width="2.6"/>
<g fill="#300f19">${name()}
<g id="location" aria-label="OKANAGAN VALLEY, BRITISH COLUMBIA, CANADA">
${location()}
</g></g>`
}

export const naramata = {
  'discover-naramata-illustrated-badge': {
    notes: 'Two sailboats, the pier, shoreline, vineyards and double green border follow the illustrated badge. The Naramata banner uses a repeated A. The location line is fitted in Arimo Bold.',
    fidelityNote: 'The sky, mountain washes, water and trees are simplified into flat shapes and gradients. See the printed illustration for brushwork and the soft shadow.',
    body: badge,
  },
}
