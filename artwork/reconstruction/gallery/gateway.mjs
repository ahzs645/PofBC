import { inscribe } from './type-on-curve.mjs'

// The second view shows the two ends of the sign, the raised centre panel
// and the whole first line. Coordinates are in the levelled sign plane.
// Keep the original's unequal gaps and fit the lines on independent arcs.
const lines = [
  ['YOU ARE NOW ENTERING THE', [
    [148,52,-14,16,19],[165,48.5,-12.5,16,19],[183.5,45,-11.6,14,19],
    [214,41,-10.7,17,19],[233,38,-8.7,15.5,19],[249.5,35.5,-7.5,14,19],
    [279,33,-7.3,14.8,19],[297.5,31.5,-4,16.5,19],[318,30.5,-3.9,22.3,19],
    [353,30,-.4,14,19],[369,30.4,-.4,15,19],[385.7,31,2.3,15.5,19],[402.2,31.7,2.6,14,19],
    [420,33,3.9,16,19],[431.9,33.8,5.3,5.4,19],[444.2,35,4.8,14.7,19],[463,37,7,17,19],
    [494,42.5,9.4,16.4,19],[512,45.3,10.2,15,19],[529,48.6,11.4,14,19],
  ]],
  ['WORLD FAMOUS', [
    [182,77,-11.8,33.8,26],[215,73,-8.9,27.4,26],[245,70,-8.3,24,26],[270,67.7,-7.2,21,26],[295,66,-4.8,24,26],
    [349,64,-1.1,21,26],[372,65,.8,28.8,26],[403,66,1.1,29.7,26],[436,68,3.9,28.4,26],[466,70,5.2,24,26],[493,73.5,8.5,25,26],
  ]],
  ['ALASKA HIGHWAY', [
    [74.5,157,-18.5,39,49],[119,143.5,-15,29,49],[162,132.8,-13,40,49],[207,124,-9,35,49],
    [256,118.6,-6.5,38,49],[301,116,-3.5,41,49],[366,115,1,34,49],[400,116.5,2,10.8,49],
    [434,119.5,5,38,49],[481,126,7,36,49],[531,136.5,11,51,49],[578.4,148,14,40,49],[618,161,17,42,49],
  ]],
  ['DAWSON CREEK B.C.', [
    [235,174,-8,12.8,20],[249.5,172,-7,13.9,20],[266,170,-6.5,18.1,20],
    [282.7,169,-4,13.9,20],[298,168,-4,14.5,20],[313.5,167.5,-4,12.8,20],
    [336,167,-1.2,14,20],[352,167.5,-.8,14,20],[367,168,.5,12.3,20],[381,168.5,1.4,12,20],
    [396,169.5,3,14.2,20],[416,171.7,4.2,13,20],[425,180.3,4,3.8,4],[438,174,5.7,14,20],[447,183,5,3.8,4],
  ]],
]

function sign() {
  const words = lines.map(([label, positions], i) => inscribe(label, positions, {
    id: 'line-' + (i+1), fill: i === 0 || i === 3 ? '#d9373e' : '#115b93', type: 'arimo-700',
  }))
  return `<g fill="#ffffff" stroke="#534b43" stroke-width="1.1" stroke-linejoin="round">
  <path id="town" d="M210 157Q339 136 468 157V195Q339 174.6 210 195Z"/>
  <path id="gateway" d="M22.8 137.6Q67 120 113 106V41.6Q340 -20 572 41.6V106Q622 119.3 675.8 137.8L655 208.2Q353 93.8 41.3 206.8Z"/>
</g>
${words.join('\n')}
<path id="arrow" d="M253 230L299 203V219H365L376 203H413L392 230L413 258H376L365 241H299V258Z" fill="#ee4852" stroke="#fff" stroke-width="3" stroke-linejoin="miter"/>`
}

export const gateway = {
  'alaska-highway-gateway-sign-photo-2013': {
    notes: 'The Dawson Creek guide shows the whole arch and the left-pointing arrow. The 2013 photograph supplies the daylight colours, the B.C. punctuation and the white edge of the arrow.',
    fidelityNote: 'The curved boards and Arimo Bold lettering are estimates from the photographs. The sign is level in the drawing. The comparison restores the camera angle. Poles, flags and chains remain in the photographs.',
    body: sign,
  },
}
