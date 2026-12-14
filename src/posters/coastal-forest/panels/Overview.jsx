import { ORDER, PARTS } from '../parts.js'
import { Facts, Item, Reveal } from '../../ui/Reveal.jsx'
import { Connections } from '../../ui/Connections.jsx'
import referencePoster from '../reference_poster.jpg'

export function Overview({ onSelect }) {
  return (
    <Reveal>
      <Item as="p" className="pv-eyebrow">Ministry of Environment</Item>
      <Item as="h2">Coastal Forest</Item>
      <Item as="p" className="pv-lede">This reconstructed print presents the forest as a source of timber, wildlife habitat, recreation and water for fish.</Item>
      <Item as="ol" className="pv-contents">
        {ORDER.filter((id) => id !== 'overview').map((id, i) => (
          <li key={id}>
            <button type="button" onClick={() => onSelect(id)}>
              <span className="pv-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="pv-name">{PARTS[id].label}</span>
              <span className="pv-hint">{PARTS[id].hint}</span>
            </button>
          </li>
        ))}
      </Item>
      <Facts rows={[
        ['Page', '24 × 36 in, assumed'],
        ['Units', '2400 × 3600'],
        ['Ink', '#eee3c0 on #121411'],
        ['Date', 'not printed; its wording fits 1979–86 or 1988–91'],
        ['Photograph', 'the supplied image, embedded as it is; the rest is vector']
      ]} />
      <Item as="figure" className="pv-figure">
        <img src={referencePoster} alt="The framed original poster, photographed under glass with reflections of ceiling lights" width="1000" height="1333" loading="lazy" />
        <figcaption>The framed print. Glare and small type obscure some words. A separate close-up supplied the photo credit.</figcaption>
      </Item>
      <Connections poster="coastal-forest" />
    </Reveal>
  )
}
