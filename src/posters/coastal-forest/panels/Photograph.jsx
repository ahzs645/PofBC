import { Facts, Item, Reveal } from '../../ui/Reveal.jsx'
import creditDetail from '../credit_detail.png'

export function Photograph() {
  return (
    <Reveal>
      <Item as="p" className="pv-eyebrow">Photograph</Item>
      <Item as="h2">Light through a coastal stand</Item>
      <Item as="p" className="pv-lede">Mist, backlit conifers and a low sun. The copy beneath describes this forest: Douglas fir, Sitka spruce, western hemlock and western red cedar, in stands averaging sixty metres tall.</Item>
      <Item as="p">The original photograph is embedded at its full resolution and cropped slightly at the bottom.</Item>
      <Facts rows={[
        ['Source image', '1122 × 1402 pixels'],
        ['Window', '2085 × 2459 units, rounded corners, thin cream keyline'],
        ['At 24 × 36 in', 'about 54 pixels per inch'],
        ['Credit', 'PHOTO: ALAN McONIE/IMAGE FINDERS']
      ]} />
      <Item as="h3">The credit line</Item>
      <Item as="p">The credit was transcribed from a close-up of the print. It sits in the black margin below the photograph.</Item>
      <Facts rows={[
        ['Set in', 'Bookman BT Roman, 13 units'],
        ['Anchored', 'right edge at x = 2232, baseline y = 2646'],
        ['In the drawing', 'its own layer, outlines in the master'],
        ['Standing', 'transcribed from the close-up, not verified authorship']
      ]} />
      <Item as="figure" className="pv-figure">
        <img src={creditDetail} alt="Enlarged crop of the poster below the photograph, showing the credit line in small capitals at the right" loading="lazy" />
        <figcaption>The credit as it now stands, enlarged from the vector master. On a 24 × 36 inch print its capitals stand about two and a half millimetres tall.</figcaption>
      </Item>
      <Item as="div" className="pv-note"><p>The credit records the printed wording. The photographer’s identity has not been independently verified.</p></Item>
    </Reveal>
  )
}
