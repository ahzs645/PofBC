// These guides describe the printed structure, which changes with the design.
// Outlying lettering, illustrations and ownership stamps may cross a guide.
import measurements from '../../research/publications/handbook-margins.json'

const guides = {
  panels: 'Title rule, illustration sides and imprint rule',
  frame: 'Outer frame',
  waves: 'Wave ornaments',
  foot: 'First line and lower rule',
  divider: 'First line, divider ends and foot imprint'
}

export const measurementFor = code => measurements[code]

export const MarginGuides = ({ data }) => {
  const [left, top, right, bottom] = data.svg
  return (
    <svg className="pub-art__guides" viewBox="0 0 1000 1400" preserveAspectRatio="none" aria-hidden="true">
      <rect x={left} y={top} width={1000 - right - left} height={1400 - top - bottom} vectorEffect="non-scaling-stroke" />
      <path d={'M0 ' + data.first[1] + 'h1000'} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export const MarginTable = ({ data }) => (
  <div className="pub-art__measure">
    <table aria-label="Front cover measurements">
      <thead><tr><th>Proof</th><th>Left</th><th>Top</th><th>Right</th><th>Base</th><th>Text</th><th>Gap</th></tr></thead>
      <tbody>
        {['photo', 'svg'].map((key, i) => (
          <tr key={key}>
            <th scope="row">{i ? 'SVG' : 'Source'}</th>
            {[...data[key], data.first[i], data.gap[i]].map((n, j) => <td key={j}>{n ?? '—'}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
    <p>{guides[data.layout]} on a 1,000 × 1,400 frame. The solid line marks the first text. Gap is measured from the {data.guide}.{data.guide !== 'top trim' && ' Its inner edge is at ' + data.border[0] + ' on the source and ' + data.border[1] + ' on the SVG.'}{data.photo.includes(null) && ' A dash means no recorded measurement.'}</p>
  </div>
)
