import { renderDocumentArmsSvg } from '../documentArms/renderDocumentArmsSvg.js'

export default function DocumentArmsPreview({ lockup }) {
  const { svg, box } = renderDocumentArmsSvg({
    layout: lockup.documentLayout,
    markColor: lockup.documentMarkColor,
    textColor: lockup.documentTextColor,
    background: lockup.documentBackground,
    clearSpaceFactor: lockup.clearSpaceFactor,
    title: 'British Columbia historical document arms: reconstruction study'
  })
  return (
    <div
      className="current-lockup"
      style={{ aspectRatio: `${box.width} / ${box.height}` }}
      role="img"
      aria-label="Historical document arms reconstruction study"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
