import { contour } from '../contours.mjs'
import { published } from './native.mjs'

const original = 'source-recovered-forest-practices-board-2023-source-vector'

function mark(name, first, last, fit) {
  return published(original, name, {
    count: 25, grid: [900,304], fit,
    select: i => i === 0 || (i >= first && i <= last),
    colours: { '#5b1400': '#5b1300', '#0093d0': '#0093d1' },
    adapt(doc, paths) {
      if (first === 4) for (const path of paths.slice(4,24)) path.setAttribute('fill','#231f20')
    },
  })
}

const numerals = `<g id="thirty" fill="#2b2a29" stroke="#41b970" stroke-width="5">
  <path id="three" d="M225 283.8C236.2 285.2 253.1 284.2 253.1 292C253.1 299 225 299.3 204.9 299.3Q181 299.3 181 277.4C181 242 262 230.3 313.4 230.3C365.2 230.3 401 237.1 401 279.6C401 345 315 332.2 252.7 351.9C321.1 358.1 344.6 375.4 346.6 406.9C349 445.4 271.6 493.3 182.8 493.1C124.5 493.1 104.3 473.7 104.3 460C104.3 449.4 131.2 421.6 143 421.6C148.7 421.6 151 424.3 147.7 428.7L138.8 438.3Q159.7 447.8 182 447.8C235 447.8 314.3 416.1 314.3 399.6C314.3 377.2 253 375.3 225.3 375.3Q208 375.3 187.1 379.6Q171 382.7 172.5 374.6C177 344.1 188.3 332.3 216.4 330.8C263 327.5 368.6 306.6 368.6 282C368.6 267.4 350.8 265.8 323.2 265.8Q269 265.8 225 283.8Z"/>
  <path id="zero" d="M582 263.4C611 268.5 606.6 354 557.6 418.4C522.2 465.2 458.3 495.5 413 494.8C373.6 494.3 351.1 468.3 351 426.7C350.8 337 489 227.7 549.9 227.7C570.2 227.7 592.5 245.2 592.2 255.4C592 260.5 587 259.7 582 263.4ZM519.7 288.1C457.7 319 401 376 401 431.8C401 448.3 405.1 459.3 415.2 459.3C425.8 459.3 450 448.2 463.3 438.7L510.5 398.6C537.4 372.1 567.7 329.6 567.7 304.4C567.7 291.4 560.7 281.1 550.3 281.1C538.3 281.1 520.9 307.9 519.7 288.1Z"/>
</g>`

// The connecting hairlines in the script are narrower than a pixel.
const script = `<g id="years" fill="#231f20" stroke="#231f20" stroke-linecap="round" stroke-linejoin="round" stroke-width=".42">
  <path d="M548.7 445.1H552.1L542 459Q540 463 545.1 461.1L548 459C546 462 538.2 464 541.2 457.7ZM559.3 445H562.6L545.4 470.3Q539 480 531 481.3Q536.3 480.5 542.1 471.9Z"/>
  <path d="M568.4 452.9C581.2 450.7 581.7 444 579.9 444.4Q584 445 582.5 447.5Q581 451 568.4 452.9ZM570 461.7C556 461.1 567.1 446 579.7 444.2C573.6 445.4 559.3 461.7 570 461.7Z"/>
  <path d="M585.3 461.8C573.5 462 584.2 445 596.8 444C590 444.8 578 461.9 585.3 461.8ZM600.7 444.1H604L594.2 458.6Q593.3 461.8 596 461.7C587.2 461.8 599 446.8 600.7 444.1Z"/>
  <path d="M613 444.3C619.3 443.5 618.6 445.6 615 450L607.6 461.1H604.1L615 445.8Q616 444 613 444.3ZM618.7 451.7Q622.5 443.3 625.8 444.2Q626.8 445.3 618.7 451.7Z"/>
  <path d="M633 444Q633.5 442.2 638 438.9Q636.1 442.6 633 444C631 448 646.7 459.3 627.1 461.7C638.2 458.5 631.3 448 633 444ZM621.7 456.4C622.9 453.1 627.8 449.7 628 452.4Q627.8 454.9 621.7 456.4Z"/>
  <path stroke-width=".48" fill="none" d="M543.6 461.9Q549 459 558 446M568.6 453Q560.8 460.8 548.8 465C526.3 472.2 519.7 484.3 532.8 481.2M569 452.9Q584.7 450.4 582.7 445.8Q582 443.8 579 444.4M567.7 461.6Q573.4 462.3 584 451.5M595.8 444.3Q601.4 443.1 599 448Q588.5 462.4 585 461.8M596 461.7C601.4 461 610.3 443.7 614 444.3M613 452Q620 443.9 624.7 444.2M619.7 449.7Q614.8 458.1 622.1 455.9Q630.6 451.6 633.7 443.3M622.3 455.6Q619.6 462.1 629.1 461.5"/>
</g>`

async function thirtieth(native) {
  const forest = await contour(native, (r,g,b,x,y) => {
    if (x > 654 || y > 335) return 0
    return Math.min((g-r)/45,(255-r)/240)
  }, {id:'forest',fill:'#084326',scale:3,dust:18,tolerance:.49,corner:.84})
  return [
    forest,
    mark('peaks',1,1,[27.664304,43.457165,1.389921,1.386961]),
    numerals,
    mark('ridge',2,2,[82.195236,269.914045,1.118105,1.116154]),
    mark('river',3,3,[54.945278,212.756831,1.379892,1.379446]),
    script,
    '<path id="rule" fill="#231f20" d="M661 99H671V539H661Z"/>',
    mark('name',4,23,[-32.8778,92.508931,1.434067,1.433964]),
  ].join('\n')
}

export const forestBoard = {
  'source-recovered-forest-practices-board-30th': {
    notes: 'The board used the same peaks, ridge, river and three-line name as the report version. Each fits at a different scale around the anniversary numerals.',
    fidelityNote: 'The dark forest and 30 follow the anniversary PNG. The hairlines joining the letters in “years” are particularly faint.',
    body: ({ drawing: { native } }) => thirtieth(native),
  },
}
