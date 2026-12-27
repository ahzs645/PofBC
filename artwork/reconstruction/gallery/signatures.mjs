import { contour } from '../contours.mjs'

// Detail of the 960 × 300 Delta Heritage Airpark header, five drawing units
// per source pixel. The long, thin ellipse is the propeller on the left.
const plane = `<g id="taildragger" transform="translate(165 95) scale(.2)">
  <path id="propeller" d="M42 28Q51 92 41 143L41 177Q41 265 31 291Q20 266 31 177L19 171L20 151L34 146Q28 62 42 28Z"/>
  <path id="fuselage" d="M49 119Q50 105 61 104L111 100L107 225L47 215Z
    M118 101Q176 100 220 84Q248 93 258 126L459 130L498 97Q510 106 530 107L686 121
    L670 136Q667 154 733 152L793 151L792 198L765 208L770 216A15 15 0 1 1 761 220L757 212
    C681 202 530 237 397 242L380 193Q291 151 231 186L175 207Q151 228 188 239L117 248Z
    M549 186H620L584 135Z"/>
  <path id="cockpit" d="M229 82L255 59V105ZM262 55L268 56L267 124H321V58H327V126H385V62H390V128H450V66H455V128H263Z
    M274 57L316 60V119H274ZM332 60L380 62V120H332ZM395 63L444 65V123H395ZM461 68Q481 76 495 93L461 118Z"/>
  <path id="strut-and-wheel" d="M248 185Q284 168 354 188H255Z
    M244 187L252 196L209 236Q162 233 177 214ZM260 196H277L248 239L215 236ZM284 197H290L269 240H254Z
    M297 197H329L339 225H386L390 240H275ZM338 198L373 200L382 219H342Z
    M218 242L232 245L224 273A34 34 0 1 1 211 269Z"/>
  <path id="fin" d="M699 122Q717 112 784 30L789 45H796V65L781 69L794 75L793 112L804 118L794 124V135Z
    M790 24C812 4 828 5 836 25L872 158Q877 179 857 183L800 197V151L832 147V142L801 137L800 126L810 121V114L800 109V51L814 48V39L791 36Z
    M677 138Q692 123 811 143Q693 150 677 138Z"/>
</g>`

// The museum strip has a row of log ends, two central false fronts, a
// cross-braced barn door and five open windows. Space between the boards
// belongs to the ground, including on the alternate display.
const cabins = `<g id="museum-buildings" transform="translate(31 10) scale(.25)" fill="#ffffff">
  <path id="roofs" d="M33 115L62 79H95V91H110V79H188L158 115Z
    M177 115L223 60H257V71H273V60H361L334 94V115Z
    M357 91L418 16L485 91ZM438 16H560L500 89ZM518 92L579 18L640 92ZM561 44V86H596V44ZM576 56H582V75H576Z
    M650 83L670 60H807L767 110H663L662 95ZM799 89L819 65L840 89ZM851 79H897V89H912V79H940L963 110H878Z"/>
  <path id="planks" d="M27 130H193V136H27ZM27 151H193V157H27ZM27 171H193V177H27ZM27 192H193V198H27ZM27 213H193V219H27Z
    M663 151H763V157H663ZM663 171H763V177H663ZM663 192H763V198H663ZM663 213H763V219H663Z
    M664 125H677V136H664ZM685 125H698V136H685ZM707 125H720V136H707ZM728 125H741V136H728ZM749 125H762V136H749Z
    M884 125H973V136H951V148H973V157H951V170H973V178H884ZM884 192H973V198H884ZM884 213H973V219H884Z"/>
  <path id="fronts" d="M205 129H334V219H319V139H267V219H205ZM218 139H257V197H218ZM233 152H243V185H233ZM280 153H306V216H280Z
    M347 105H495V219H481V139H426V219H347V212H364V198H347V192H364V178H347V171H364V157H347V150H364V137H347V130H364V116H347Z
    M378 139H415V197H378ZM391 152H402V185H391ZM439 153H467V216H439Z
    M506 105H652V136H636V150H652V157H636V171H652V178H636V192H652V198H636V212H652V219H506V212H522V198H506V192H522V178H506V171H522V157H506V150H522V137H506V130H522V116H506Z
    M533 139H571V197H533ZM546 152H557V185H546ZM586 139H624V197H586ZM599 152H610V185H599Z
    M775 116L802 89V146H840V89L872 116V219H852V152H790V219H775ZM815 104H826V134H815ZM798 180H821L798 201ZM817 208L839 187V208Z"/>
</g>`

export const signatures = {
  'airport-cak3-website-header': {
    fill: '#003466',
    notes: 'Delta Heritage Airpark. The left-facing propeller plane, cockpit, strut and wheels follow the aircraft between the two lines of type.',
    fidelityNote: 'The blue letter outlines follow the arch on the airfield photograph. The propeller and thin window dividers are approximate at this size.',
    async body({ drawing: { native } }) {
      const letters = await contour(native, (r, g, b, x, y) => {
        if (y > 99 && y < 162) return 0
        if (y < 99) return (218 - r) / 217
        return (158 - r) / 157
      }, { id: 'delta-heritage-airpark', fill: '#003466', dust: 32 })
      return plane + '\n' + letters
    }
  },
  'heritage-park-museum-2015': {
    notes: 'The individual roofs, log construction, window openings and barn door follow the white strip above HERITAGE PARK MUSEUM.',
    fidelityNote: 'The type follows the three lines of the published sign. A few of the smallest gaps in the log ends and window frames are unclear.',
    async body({ drawing: { native } }) {
      const letters = await contour(native, (r, g, b, x, y) => y > 74 ? (g - 7) / 142 : 0,
        { id: 'heritage-park-museum', fill: '#859584' })
      return cabins + '\n' + letters
    }
  }
}
