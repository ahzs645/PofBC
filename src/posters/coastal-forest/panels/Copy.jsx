import { COPY_TEXT } from '../copyText.jsx'
import { SECTIONS } from '../parts.js'
import { Disclosure } from '../../../site/Disclosure.jsx'
import { Facts, Item, Reveal } from '../../ui/Reveal.jsx'

export function Copy({ focus, zoom, onFocus, onZoom }) {
  const dim = (key) => (focus && focus !== key ? { opacity: 0.45 } : undefined)
  return (
    <Reveal>
      <Item as="p" className="pv-eyebrow">Copy</Item>
      <Item as="h2">Six million hectares, <em>in four columns</em></Item>
      <Item as="p" className="pv-lede">The poster makes a case for “integrated management” of coastal forests. Select a section to zoom in.</Item>
      <Item as="div" className="pv-text-sections">
        {Object.entries(SECTIONS).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            className="pv-section-btn"
            aria-pressed={zoom === key}
            onMouseEnter={() => onFocus(key)}
            onMouseLeave={() => { if (zoom !== key) onFocus(zoom) }}
            onClick={() => { const next = zoom === key ? null : key; onZoom(next); onFocus(next) }}
          >{label}</button>
        ))}
      </Item>
      <Item as="div" className="pv-note"><p>Historical text. The readings <mark>goldback fern</mark> and <mark>25-storey</mark> are uncertain. The claims reflect the period of publication.</p></Item>
      <Item as="div" className="pv-copy-text">
        {COPY_TEXT.map(({ key, heading, paragraphs }) => (
          <div key={key} style={dim(key)} onMouseEnter={() => onFocus(key)} onMouseLeave={() => onFocus(zoom)}>
            {heading && <h4>{heading}</h4>}
            {paragraphs.map((p, i) => <p key={i} className={key === 'intro' ? 'pv-intro' : undefined}>{p}</p>)}
          </div>
        ))}
      </Item>
      <Disclosure className="pv-parts" summary="Transcription and type">
        <Facts rows={[
          ['Faces', 'Bookman BT Roman with Bookman Italic for the introduction'],
          ['Sizes', 'headings 27 · introduction 24 · body 20.1 units'],
          ['Columns', 'x = 164, 584, 1001, 1431, 1857'],
          ['Transcription', 'manual, from the photograph']
        ]} />
        <p>The first reconstruction used Nimbus Roman Bold. The supplied Bookman faces preserve the line breaks without stretching the letters.</p>
      </Disclosure>
    </Reveal>
  )
}
