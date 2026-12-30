// Schematic plates with incomplete or scanned lettering. Measurements in mm.
// The printed heading on manual page 2.27 restores the missing words on R-58.
// Two surviving lines and fragments of the last two locate the baselines.
import { black, white, drawing, label, plate } from '../drawings/parts.js'

const signs = {
  '1994-towing': () => drawing(2400,1200,plate(2400,1200,white,black,150,0,25) +
    label('VEHICLE TOWING',1200,87.5,1944,200,black,'c',{space:.6}) +
    label('2 TRAILERS UNDER',1200,362.5,2038,200,black,'c') +
    label('11 000 kg',851,637.5,1035,200,black,'c') +
    label('G.V.W.',1891,637.5,580,200,black,'c') +
    label('PROHIBITED IN B.C.',1200,912.5,2138,200,black,'c')),
  '2000-R-58': () => drawing(450,300,plate(450,300,white,black,40,12,10) +
    label('NO',225,37,72,56) + label('TRESPASSING',225,111,378,56) +
    label('MINISTRY OF TRANSPORTATION',225,193,360,25,black,'b') +
    label('AND HIGHWAYS',225,237,180,21,black,'b'))
}

export default function reconstruct(id) {
  return signs[id]()
}
