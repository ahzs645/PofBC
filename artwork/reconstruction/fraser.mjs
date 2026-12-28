// Simon Fraser University. The two register paintings and the banner
// share charges. Each impression has its own layout in source pixels.
import { inscription } from './arm-scrolls.mjs'

const body = '#241d1b', rule = '#52321f'
const size = n => +n.toFixed(5)
const place = (x, y, width, height) => `translate(${x} ${y}) scale(${size(width / 100)} ${size(height / 100)})`

function charges(red) {
  // A cinquefoil with five creased petals. The small grey lines run
  // into a white roundel. Each coronet has five pointed rays.
  const petal = 'M50 49C31 41 27 25 38 13Q47 6 50 0C56 8 70 11 67 29Q65 41 50 49Z'
  return `<defs>
    <linearGradient id="page" x2="0" y2="100%">
      <stop stop-color="#ffffff"/><stop offset=".5" stop-color="#f7f7f9"/><stop offset=".9" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="cloth" x2="80%" y2="37%">
      <stop stop-color="#4c79c5"/><stop offset=".14" stop-color="#1354ac"/>
      <stop offset=".54" stop-color="#1a4c9a"/><stop offset=".86" stop-color="#06387c"/>
      <stop offset="1" stop-color="#0e53ab"/>
    </linearGradient>
    <g id="fraise">
      <g fill="#ffffff" stroke="#1a2542" stroke-width="5" stroke-linejoin="round">
        ${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 50 54)" d="${petal}"/>`).join('\n        ')}
      </g>
      <g stroke-width="2" stroke="#b6bac1" fill="#fff">
        ${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 50 54)" d="${petal}"/>`).join('\n        ')}
        <circle cx="50" cy="54" r="14.5" fill="#f9fafb"/>
      </g>
    </g>
    <g id="coronet" stroke="#87321e" stroke-linejoin="round" stroke-width="2.4">
      <path fill="${red}" d="M5 74L0 6L20 49L25 2L40 47L50 0L62 49L76 0L81 49L100 7L93 77Z"/>
      <path fill="#a43622" d="M5 65Q49 61 94 66L92 87C80 104 22 105 5 86Z"/>
      <path fill="#c05336" d="M6 85C20 75 78 76 92 86Q53 112 6 85Z"/>
    </g>
    <g id="book" stroke="${rule}" stroke-width="1.8" stroke-linejoin="round">
      <path fill="#d3a34d" d="M0 4L50 22L99 4L100 99L62 88Q51 103 38 88L1 99Z"/>
      <path fill="#c48d38" d="M9 87V16L16 2H84L92 16V87L50 77Z"/>
      <path fill="#d8d9e1" d="M33 73Q50 91 66 73L50 59Z"/>
      <path fill="#fff" d="M15 62Q14 79 9 87L41 77L50 68L58 77L92 87Q86 78 85 62Z"/>
      <path fill="url(#page)" d="M15 2C25 18 37 -9 50 8C59 -8 72 16 85 1V73C71 82 64 54 50 68C37 55 28 80 15 72Z"/>
      <path d="M50 8V68" fill="none"/>
    </g>
    <path id="cross" fill="#d5ae57" stroke="${rule}" stroke-width="3" d="M44 0H56V10H69V20H56V32H73V23H85V32H99V43H85V55H73V43H56V90L50 100L44 90V43H28V55H16V43H1V32H16V23H28V32H44V20H32V10H44Z"/>
  </defs>`
}

function repeat(shape, sizes) {
  return sizes.map(box => `  <use href="#${shape}" transform="${place(...box)}"/>`).join('\n')
}

function ornaments(first, flag) {
  const flowers = flag
    ? [[78, 96, 29, 27], [112, 95, 33, 29], [96, 122, 29, 29], [162, 158, 31, 28], [198, 157, 32, 30], [179, 184, 31, 28]]
    : first
      ? [[102, 157, 61, 52], [171, 153, 58, 56], [135, 204, 61, 58], [254, 287, 52, 56], [309, 287, 58, 54], [255, 350, 55, 56]]
      : [[94, 156, 66, 56], [165, 154, 63, 54], [132, 210, 58, 56], [250, 291, 54, 57], [309, 291, 56, 57], [254, 355, 54, 56]]
  const crowns = flag
    ? [[160, 99, 32, 26], [199, 99, 31, 26], [179, 127, 32, 24], [76, 157, 33, 27], [115, 159, 33, 26], [95, 187, 32, 24]]
    : first
      ? [[263, 159, 62, 52], [336, 162, 62, 50], [296, 217, 62, 48], [128, 295, 52, 45], [190, 296, 49, 44], [181, 359, 53, 47]]
      : [[260, 160, 62, 52], [335, 166, 60, 48], [294, 222, 63, 48], [123, 302, 54, 43], [184, 304, 52, 42], [176, 367, 56, 43]]
  const books = flag
    ? [[63.5, 39, 55, 45], [126.5, 39, 57, 45], [189, 39, 57, 45.5]]
    : first
      ? [[174, 31, 142, 106]]
      : [[66, 42, 112, 91], [190, 42, 112, 90], [315, 41, 110, 91]]
  return '<g id="charges">\n' + [
    repeat('book', books),
    first ? repeat('cross', [[69, 30, 83, 109], [342, 29, 84, 110]]) : '',
    repeat('fraise', flowers), repeat('coronet', crowns)
  ].join('\n') + '\n</g>'
}

function shield(first, blue, red) {
  const edge = first
    ? 'M50.7 18H444V177C444 284.4 390.1 419.7 246 489C172 458.6 50.7 354.5 50.7 177Z'
    : 'M42.2 16H445V177C445 322 367 441 246 497C123.7 441.6 42.2 318.8 42.2 177Z'
  const inner = first
    ? 'M85 148H412V177C412 278.7 352 400 246 451C227 444 85 361.8 85 177Z'
    : 'M77.5 148H411V177C411 265.5 380 381.3 246 459C143.4 402.2 77.5 302.3 77.5 177Z'
  const mid = first ? 278.5 : 281.5
  const split = `M246 148V513H0V${mid}H490V148Z`
  return `<clipPath id="outer"><path d="${edge}"/></clipPath>
<clipPath id="inner"><path d="${inner}"/></clipPath>
<g id="shield" stroke="${body}" stroke-width="2.45" stroke-linejoin="round">
  <path fill="#fff" d="${edge}"/>
  <path fill="${red}" clip-path="url(#outer)" d="M0 0H490V148H0Z${split}"/>
  <path fill="#fff" d="${inner}"/>
  <path fill="${blue}" clip-path="url(#inner)" d="M0 148H246V${mid}H490V480H246V${mid}H0Z"/>
  <path fill="none" d="${inner}"/>
  <path clip-path="url(#outer)" d="M0 148H490M0 ${mid}H490M246 148V513"/>
  <path fill="none" stroke-width="9.5" d="${edge}"/>
</g>`
}

function banner(blue, red) {
  return `<g id="banner" stroke="${body}" stroke-width="1.25" stroke-linejoin="round">
  <path fill="${red}" d="M49 26.8H257.3V235.5H49Z"/>
  <path fill="#fff" d="M49 92H154.5V153.5H49ZM154.5 153.5H257.3V235.5H154.5Z"/>
  <path fill="#fff" d="M68.4 92H237V215H68.4Z"/>
  <path fill="${blue}" d="M68.4 92H154.5V153.5H68.4ZM154.5 153.5H237V215H154.5Z"/>
  <path fill="#e3e2df" d="M37.8 233H48V275L37.8 292Z"/>
  <path fill="#777776" stroke="none" d="M45 235H47V275L45 278Z"/>
  <path fill="#fff" d="M36.3 26H49V234H36.3Z"/>
  <path stroke="#bdbcb7" d="M46.8 27V232M38 30V232"/>
  <path fill="#aaa9a7" d="M34.8 24.6L43.5 5L50 24.6ZM34.8 21H49L50 24.6H34.8Z"/>
  <path fill="#fff" stroke="none" d="M37 20L43 8L42 20Z"/>
</g>`
}

function ribbon(first, red) {
  // The tips, lower ends and baseline move independently in the regrant.
  const edge = first ? '#483534' : '#513e32'
  const fold = first
    ? 'M17 470L23 461Q51 459 43 438C26 409 105 406 121 421Q122 455 151 455L156 465L130 511Q96 534 97 608Q55 575 65 496ZM476 469L469 461Q438 455 450 435C464 403 367 402 367 424Q370 455 344 458L332 470L362 520Q401 548 384 615Q432 582 421 501Z'
    : 'M12 475L21 462Q41 461 38 439C29 409 112 409 118 423Q122 462 146 460L155 472L126 518Q93 534 96 615Q51 574 63 501ZM476 480L471 466Q441 465 449 445C457 413 376 409 370 423Q374 463 339 469L332 478L359 523Q397 547 392 618Q431 592 421 505Z'
  const returnPath = first
    ? 'M60 429Q87 417 109 425L90 461ZM433 426Q401 417 379 426L395 465Z'
    : 'M54 431Q82 420 108 429L84 462ZM439 435Q408 421 380 428L400 470Z'
  const surface = first
    ? 'M60 429C151 553 348 548 433 426Q475 417 447 441Q442 453 468 461L476 469C367 609 129 614 17 470L24 460Q52 455 43 439Q37 420 60 429Z'
    : 'M54 431C145 555 341 559 439 435Q448 431 447 447Q442 464 470 466L476 480C364 621 126 620 12 475L21 462Q40 460 38 439Q34 420 54 431Z'
  return `<g id="scroll" stroke="${edge}" stroke-linejoin="round" stroke-width="3.5">
  <path fill="url(#cloth)" d="${fold}"/>
  <path fill="${red}" stroke="#f6f1ea" stroke-width="10" d="${returnPath}"/>
  <path fill="none" stroke-width="4" d="${returnPath}"/>
  <path fill="${first ? '#174ca3' : '#195ab7'}" d="${surface}"/>
</g>
${inscription(first ? 'sfu12' : 'sfu13', '#f8f5fc', .5)}`
}

export function simonFraser(id) {
  if (!['cha-1147-arms-1', 'cha-1393-arms-1', 'cha-1393-flag-2'].includes(id)) return
  const first = id === 'cha-1147-arms-1', flag = id === 'cha-1393-flag-2'
  const blue = first ? '#0340a0' : '#033fa0'
  const red = first ? '#a4342a' : '#ac3427'
  return { full: [charges(red), flag ? banner(blue, red) : shield(first, blue, red),
    ornaments(first, flag), flag ? '' : ribbon(first, red)].join('\n') }
}
