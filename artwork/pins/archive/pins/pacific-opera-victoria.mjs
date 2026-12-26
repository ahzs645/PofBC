const INK = '#17140d'
const BRASS = '#ab8d52'

// The word, drawn stroke by stroke; the first O is an outline with the tail's thin line across it.
const OPERA = [
  'M490 8C545 8 562 80 560 150C556 270 500 400 455 465C430 500 400 527 368 525C300 522 268 440 268 350C268 230 330 100 385 50C420 18 455 8 490 8ZM488 26C450 26 415 65 395 110C360 190 333 290 333 368C370 362 405 345 440 305C490 240 526 150 526 95C526 55 515 26 488 26ZM530 150C522 205 495 270 462 312C430 350 380 380 324 392C324 450 340 508 378 508C398 508 420 485 440 450C490 370 532 250 530 150Z',
  'M84 228C92 228 96 240 97 255C115 310 160 366 270 374L272 394C170 390 95 330 74 245C72 234 76 228 84 228Z',
  'M578 214H612Q620 214 617 230L538 533Q536 541 528 541H495Q489 541 491 533L570 222Q572 214 578 214Z',
  'M598 300C615 270 632 254 648 254C672 254 674 280 668 312L648 420C645 440 655 440 668 432V446C655 464 640 470 626 470C604 470 598 452 604 424L624 318C627 300 626 290 618 290C608 290 598 305 590 322Z',
  'M776 262C720 262 680 340 680 405C680 445 700 470 735 470C790 470 835 370 858 294L845 290C815 385 785 445 752 448C735 448 720 430 722 400C760 385 800 350 805 305C808 280 800 262 776 262ZM776 276C788 276 790 290 787 306C780 345 750 372 724 382C728 340 752 276 776 276Z',
  'M842 235C842 215 850 209 860 209C872 210 874 222 872 240C872 262 880 272 893 276C898 290 894 310 888 335L868 425C866 440 876 440 900 428L905 440C890 462 870 470 850 470C828 468 828 450 834 425L856 330C860 312 858 300 850 296L843 290C850 270 845 250 842 235Z',
  'M1018 268H1064Q1070 268 1068 280L1036 424C1034 440 1044 440 1058 430L1062 440C1050 462 1034 470 1018 470C1004 470 996 462 996 446C982 462 966 470 950 470C924 470 914 448 914 412C914 340 955 264 1010 264ZM1014 284C985 284 956 360 956 415C956 436 962 446 970 444C985 440 996 415 1002 390L1022 300C1024 288 1022 284 1014 284Z',
  'M1098 364C1104 366 1102 374 1098 380C1092 395 1086 412 1076 426L1070 422C1080 402 1084 385 1088 372Z'
]

export default {
  id: 'pacific-opera-victoria',
  title: 'Pacific Opera Victoria', place: 'Victoria',
  topic: 'festivals',
  listings: ['325670920250'],
  kind: 'enamel', enamel: 'printed', metal: 'brass',
  size: [300, 300], mm: 19, sizeFrom: 'ruler', ground: BRASS,
  blurb: 'The opera’s name takes a bow in black on brushed brass.',
  about: ['Pacific Opera Victoria put its wordmark on a small square of brushed brass, with nothing else to share the stage.', 'Two calm lines of capitals sit above and below. Between them the word Opera sweeps in with a great looping O.'],
  details: [
    { part: 'Opera', label: 'Opera', words: 'The O breaks through both rules, and its tail swings out to the left like a conductor’s arm.' },
    { part: 'Capitals', label: 'Pacific, Victoria', words: 'Plain round capitals, spread wide between thin black rules.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true, backStory: 'The post stands on a clear plastic disc glued to the plain brass plate.',
  cut: 'M60 0H240Q300 0 300 60V240Q300 300 240 300H60Q0 300 0 240V60Q0 0 60 0Z',
  draw(k) {
    const rule = (x, y, w) => k.p(k.rect(w, 4.6, 0, x, y), INK)
    const caps = (words, y) => k.text(words, { x: 161, y, h: 33, w: 248, font: 'jost-700', track: words === 'PACIFIC' ? 0.42 : 0.13, fill: INK, stroke: INK, strokeWidth: 1.2 })
    return [
      k.layer('Ground', k.p(this.cut, BRASS)),
      k.layer('Rules', rule(37, 26.700, 248), rule(40, 90, 59), rule(142.500, 90, 143), rule(42, 201, 31), rule(146, 201, 139.500), rule(44, 261, 242)),
      k.layer('Capitals', caps('PACIFIC', 77), caps('VICTORIA', 251)),
      k.layer('Opera', ...OPERA.map((d) => k.p(k.shift(d, { y: 80, sx: 300 / 1168, sy: 0.25 }), INK)))
    ]
  }
}
