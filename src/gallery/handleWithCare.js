// British Columbia — Handle with care. Constructed from the CIPO specimen and the clearer
// print on the April 1990 recycling report. See artwork/initiatives/handle-with-care/.
//
// The sun ends at a narrow arc parallel to the descending ridge. The gap is open to the
// paper, as are the gaps between the foothills and the wave. No white overprinting.
const landscape = `
  <g data-part="landscape">
    <path data-part="sun" d="M471.5 95.5 C482 76 501.5 65.5 523 65.5
      C561 65.5 589.5 94.5 589.5 130.5 C589.5 158.5 570.5 184 543.5 192
      Q507 136 471.5 95.5Z"/>
    <path data-part="mountains" d="M144 329 C144 325 145 322 148 317
      C204 228 293 133 389.5 60.5 Q395 56 404 56
      C429 56 466 90 549 217
      C586 191 616 177.5 643 177.5 C673 177.5 703 225 754 306
      C758 312 764 312 764 320 C764 330 756 333 734 341.5
      Q720 346 716 335 C680 259 648 220 633 220 Q619 218 570.5 248
      C570.5 259 579 263 579 273 C579 283 571 288 558.5 288
      C539 288 532 279 520.5 260 C473 183 418 113 403 113
      Q399 113 396 116 C308 198 235 274 185 359
      Q181 368 169 362 C155 354 144 341 144 329Z"/>
    <path data-part="water" d="M119 404 L120 364 Q120 355 125 363
      Q139 387 162 387 C207 387 248 342 295 342 C335 342 377 378 402 378
      C429 378 446 353 476 353 C507 353 529 381 555 381
      C580 381 602 351.5 630 351.5 C663 351.5 685 383 711 383
      C737 383 767 350.5 790 350.5 Q804 350.5 813 359
      C817 362 813 386 806 406 Q803 414 795 413.5
      C781 413 773 409 762 419 C743 438 730 448 714 448
      C682 448 665 416.5 639 416.5 C614 416.5 594 443.5 558 443.5
      C526 443.5 501 417.5 476 417.5 C452 417.5 432 443 398 443
      C365 443 334 404 294 404 C254 404 226 447 183 447
      C156 447 119 424.5 119 404Z"/>
  </g>`

// Shared hand-lettered sorts. The line is 102 units from the top of a capital to the
// baseline, 69 to the lower case. The h, l and d rise a little above the capitals.
const letters = {
  B: `M0 -102H36 C58 -102 69 -93 69 -78 Q69 -60 49 -55
      Q73 -50 73 -27 C73 -9 61 0 40 0H0V-4 Q10 -5 10 -12V-90 Q10 -98 0 -98Z
      M28 -96V-56H33 C45 -56 51 -64 51 -77 C51 -89 46 -97 34 -97 Q30 -97 28 -96Z
      M28 -51V-12 Q28 -5 37 -5 C50 -5 54 -13 54 -28 C54 -44 47 -51 35 -51Z`,
  r: `M0 0V-4 Q8 -5 8 -12V-49 Q8 -56 0 -59V-62L24 -70V-57
      C29 -65 34 -70 39 -70 C45 -70 49 -65 49 -58 C49 -52 46 -48 42 -48
      C36 -48 36 -56 32 -56 Q28 -56 24 -47V-12 Q24 -5 33 -4V0Z`,
  i: `M18 -102 C30 -102 30 -80 18 -80 C6 -80 6 -102 18 -102Z
      M0 0V-4 Q10 -5 10 -12V-49 Q10 -56 0 -59V-62L26 -70V-12 Q26 -5 35 -4V0Z`,
  t: `M0 -59V-60 Q15 -75 22 -94H24V-69H41L38 -59H24V-21
      Q24 -8 31 -8 Q37 -8 40 -16L43 -15 Q39 1 24 1 Q8 1 8 -18V-59Z`,
  s: `M40 -64V-45H37 Q33 -65 20 -65 Q12 -65 12 -57
      C12 -42 44 -46 44 -23 Q44 1 21 1 Q10 1 0 -5V-27H3
      Q8 -4 21 -4 Q33 -4 33 -14 C33 -30 1 -24 1 -49
      Q1 -70 22 -70 Q32 -70 40 -64Z`,
  h: `M0 0V-4 Q9 -5 9 -12V-90 Q9 -96 0 -99V-102L25 -109V-58
      Q36 -70 46 -70 Q61 -70 61 -50V-12 Q61 -5 69 -4V0H37V-4
      Q45 -5 45 -12V-49 Q45 -60 37 -60 Q32 -60 25 -53V-12 Q25 -5 33 -4V0Z`,
  C: `M74 -102V-61H70 Q64 -98 45 -98 C28 -98 21 -80 21 -52
      C21 -22 28 -4 45 -4 Q64 -4 71 -41H75V2H71 Q70 -7 64 -4
      Q52 2 43 2 C18 2 0 -19 0 -51 C0 -81 18 -104 43 -104
      Q52 -104 63 -98 Q70 -94 70 -102Z`,
  o: `M30.5 -70 C48 -70 61 -55 61 -35 C61 -14 48 1 30.5 1
      C13 1 0 -14 0 -35 C0 -55 13 -70 30.5 -70Z
      M30.5 -66 C21 -66 17 -54 17 -35 C17 -15 22 -3 30.5 -3
      C40 -3 44 -15 44 -35 C44 -54 40 -66 30.5 -66Z`,
  l: `M0 0V-4 Q9 -5 9 -12V-90 Q9 -96 0 -99V-102L25 -109V-12 Q25 -5 35 -4V0Z`,
  u: `M0 -59V-62L25 -70V-20 Q25 -10 32 -10 Q38 -10 44 -17V-49
      Q44 -56 35 -59V-62L60 -70V-18 Q60 -12 69 -9V-6L44 2V-11
      Q35 1 24 1 Q9 1 9 -19V-49 Q9 -56 0 -59Z`,
  m: `M0 0V-4 Q9 -5 9 -12V-49 Q9 -56 0 -59V-62L25 -70V-59
      Q34 -70 44 -70 Q55 -70 57 -59 Q68 -70 77 -70 Q91 -70 91 -51
      V-12 Q91 -5 99 -4V0H68V-4 Q75 -5 75 -12V-49 Q75 -60 69 -60
      Q64 -60 58 -53V-12 Q58 -5 65 -4V0H35V-4 Q42 -5 42 -12V-49
      Q42 -60 36 -60 Q31 -60 25 -53V-12 Q25 -5 32 -4V0Z`,
  b: `M9 1V-90 Q9 -96 0 -99V-102L25 -109V-60 Q34 -70 43 -70
      C58 -70 68 -56 68 -37 C68 -16 54 1 37 1 Q26 1 19 -5 Q14 -9 11 1Z
      M25 -54V-18 Q25 -3 36 -3 C46 -3 51 -13 51 -31
      C51 -48 45 -59 35 -59 Q29 -59 25 -54Z`,
  a: `M31 -42V-56 Q31 -66 25 -66 Q19 -66 16 -52 C14 -43 11 -40 7 -40
      Q1 -40 1 -48 C1 -58 19 -70 31 -70 Q47 -70 47 -52V-15
      Q47 -8 50 -8 Q53 -8 56 -12L59 -10 Q54 1 44 1 Q34 1 32 -9
      Q23 1 14 1 Q0 1 0 -13 C0 -27 12 -32 31 -42Z
      M31 -37 Q16 -30 16 -18 Q16 -9 22 -9 Q27 -9 31 -15Z`,
  H: `M0 0V-4 Q10 -5 10 -12V-90 Q10 -97 0 -98V-102H38V-98 Q28 -97 28 -90
      V-56H57V-90 Q57 -97 47 -98V-102H85V-98 Q75 -97 75 -90V-12 Q75 -5 85 -4
      V0H47V-4 Q57 -5 57 -12V-50H28V-12 Q28 -5 38 -4V0Z`,
  n: `M2 0V-4 Q9 -5 9 -12V-49 Q9 -56 0 -59V-62L25 -70V-58
      Q36 -70 46 -70 Q61 -70 61 -50V-12 Q61 -5 69 -4V0H37V-4
      Q45 -5 45 -12V-49 Q45 -60 37 -60 Q32 -60 25 -53V-12 Q25 -5 33 -4V0Z`,
  d: `M42 -90V-67 Q37 -70 31 -70 C15 -70 0 -52 0 -29
      C0 -11 10 1 23 1 Q33 1 42 -10V2L66 -6V-9 Q58 -12 58 -18V-109L32 -102V-99
      Q42 -96 42 -90Z
      M42 -16V-52 Q42 -66 32 -66 C22 -66 17 -56 17 -37 C17 -21 23 -10 32 -10 Q37 -10 42 -16Z`,
  e: `M15 -36 C16 -21 23 -13 33 -13 Q44 -13 50 -26L53 -25
      Q47 1 27 1 C11 1 0 -12 0 -32 C0 -53 12 -70 28 -70 Q52 -70 52 -36Z
      M15 -42H36 Q36 -66 27 -66 Q17 -66 15 -42Z`,
  w: `M0 -69H61V-65 Q53 -65 56 -56L66 -28L74 -52
      Q77 -63 67 -65V-69H87V-65 Q83 -64 80 -55L60 1H57L44 -42L28 1H25L7 -55 Q4 -64 0 -65Z
      M35 -28L42 -49L39 -57 Q36 -65 30 -65 Q21 -65 25 -54Z`,
  c: `M51 -52 Q51 -38 43 -38 Q36 -38 36 -50 Q36 -66 28 -66
      C20 -66 15 -55 15 -41 C15 -24 22 -13 33 -13 Q45 -13 50 -25L53 -24
      Q47 1 28 1 C11 1 0 -12 0 -33 C0 -54 12 -70 30 -70 Q48 -70 51 -52Z`
}

// Explicit optical positions keep the two lines aligned at the left and the lower
// line a little shorter on the right, including the tight ca and re pairs.
const line = (text, baseline, starts) => `<g aria-label="${text}" transform="translate(0 ${baseline})">\n` +
  [...text.replaceAll(' ', '')].map((letter, i) =>
    `      <path transform="translate(${starts[i]})" d="${letters[letter].replace(/\s+/g, ' ')}"/>`
  ).join('\n') + '\n    </g>'

const lettering = `
  <g data-part="lettering" fill-rule="evenodd">
    ${line('British Columbia', 624, [47, 118.5, 169, 198, 239, 276, 315, 404, 483, 540, 568, 638, 729, 794, 829.5])}
    ${line('Handle with care', 738, [49, 134.5, 189.5, 255, 319, 350, 413, 499, 527, 566, 653, 706, 762, 809])}
  </g>`

// The small signature in the 1996 Water Act footer sets the mountains to the left.
// Its scan has a narrower aspect ratio than the 1990 cover.
export const HANDLE_WITH_CARE = [
  {
    id: 'stacked', label: 'Stacked', ink: '#000000', viewBox: [47, 56, 841.5, 684],
    hint: 'The symbol sits above both lines, as in the Canadian Intellectual Property Office specimen.',
    body: landscape + lettering
  },
  {
    id: 'horizontal', label: 'Horizontal', ink: '#000000', viewBox: [0, 0, 1248, 292],
    hint: 'Ministry letterheads from 1992 and 1996 place the symbol beside the wording.',
    body: `<g transform="scale(.9 1)">
      <g transform="scale(.74) translate(-119 -56)">${landscape}</g>
      <g transform="translate(498 -448)">${lettering}</g>
    </g>`
  }
]
