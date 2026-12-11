import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ROUTE_TYPE_LABELS } from './courtsModel.js'

const NODE_WIDTH = 224
const NODE_HEIGHT = 96
const ROW_GAP = 188
const tiers = ['national', 'appeal', 'superior', 'provincial', 'tribunal', 'decision']
const tierLabels = {
  national: 'Final appeal court', appeal: 'Appeal courts', superior: 'Superior courts',
  provincial: 'Provincial / trial courts', tribunal: 'Tribunals', decision: 'Decision and review bodies'
}
const kindLabels = { court: 'Court', tribunal: 'Tribunal', 'administrative-body': 'Decision / review body' }
const graphRouteLabels = { appeal: 'Appeal', 'judicial-review': 'Judicial review', 'internal-review': 'Internal review', 'administrative-review': 'Administrative review', 'statutory-appeal': 'Statutory appeal', 'stated-case': 'Stated case' }

/** Display ranks are a layout aid. They do not create legal routes or infer a chain of appeals. */
export const layoutCourtsGraph = (nodes, routes) => {
  const rows = []
  for (const tier of tiers) {
    const group = nodes.filter((node) => node.tier === tier)
    for (let offset = 0; offset < group.length; offset += 3) rows.push({ tier, nodes: group.slice(offset, offset + 3), first: offset === 0 })
  }
  const other = nodes.filter((node) => !tiers.includes(node.tier))
  for (let offset = 0; offset < other.length; offset += 3) rows.push({ tier: 'decision', nodes: other.slice(offset, offset + 3), first: offset === 0 })
  const width = rows.some((row) => row.nodes.length > 2) ? 1010 : 800
  const positioned = []
  rows.forEach((row, rowIndex) => {
    const totalWidth = row.nodes.length * NODE_WIDTH + (row.nodes.length - 1) * 68
    row.nodes.forEach((node, index) => positioned.push({ ...node, x: (width - totalWidth) / 2 + index * (NODE_WIDTH + 68), y: 64 + rowIndex * ROW_GAP, row: rowIndex }))
  })
  const byId = new Map(positioned.map((node) => [node.id, node]))
  const groups = new Map()
  for (const route of routes) {
    if (!byId.has(route.from) || !byId.has(route.to)) continue
    const key = `${route.from}:${route.to}`
    if (!groups.has(key)) groups.set(key, { id: key, from: byId.get(route.from), to: byId.get(route.to), routes: [] })
    groups.get(key).routes.push(route)
  }
  const edges = [...groups.values()].map((edge, index) => {
    const { from, to } = edge
    const sx = from.x + NODE_WIDTH / 2
    const sy = from.y
    const tx = to.x + NODE_WIDTH / 2
    const ty = to.y + NODE_HEIGHT
    let d, labelX, labelY
    if (from.id === to.id) {
      const x = from.x + NODE_WIDTH / 2
      const y = from.y + NODE_HEIGHT
      d = `M ${x + 45} ${y} C ${x + 95} ${y + 65}, ${x - 95} ${y + 65}, ${x - 45} ${y}`
      labelX = x
      labelY = y + 46
    } else if (from.row === to.row) {
      const direction = tx > sx ? 1 : -1
      const startX = sx + direction * NODE_WIDTH / 2
      const endX = tx - direction * NODE_WIDTH / 2
      const y = from.y + NODE_HEIGHT / 2
      d = `M ${startX} ${y} C ${startX} ${y + 86}, ${endX} ${y + 86}, ${endX} ${y}`
      labelX = (startX + endX) / 2
      labelY = y + 60
    } else if (Math.abs(from.row - to.row) > 1) {
      const lane = index % 2 === 0 ? 76 : width - 76
      const above = from.row > to.row
      const startY = above ? sy : from.y + NODE_HEIGHT
      const endY = above ? ty : to.y
      const turn = above ? -1 : 1
      d = `M ${sx} ${startY} C ${sx} ${startY + turn * 38}, ${lane} ${startY + turn * 38}, ${lane} ${startY + turn * 72} L ${lane} ${endY - turn * 72} C ${lane} ${endY - turn * 38}, ${tx} ${endY - turn * 38}, ${tx} ${endY}`
      labelX = lane
      labelY = (startY + endY) / 2
    } else {
      const above = from.row > to.row
      const startY = above ? sy : from.y + NODE_HEIGHT
      const endY = above ? ty : to.y
      const midY = (startY + endY) / 2
      d = `M ${sx} ${startY} C ${sx} ${midY}, ${tx} ${midY}, ${tx} ${endY}`
      labelX = (sx + tx) / 2 + (Math.abs(sx - tx) < 20 ? 105 : 0)
      labelY = midY
    }
    const types = [...new Set(edge.routes.map((route) => route.type))]
    const label = edge.routes.length === 1 ? graphRouteLabels[edge.routes[0].type] || ROUTE_TYPE_LABELS[edge.routes[0].type] : `${edge.routes.length} routes`
    return { ...edge, d, labelX, labelY, label, type: types.length === 1 ? types[0] : 'mixed' }
  })
  return { width, height: Math.max(270, rows.length * ROW_GAP + 48), nodes: positioned, edges, rows }
}

/** Native buttons sit over a decorative SVG; every route is also available in the route list. */
export const CourtsGraph = ({ nodes, routes, selectedBodyId = '', selectedRouteId = '', onSelectBody, onSelectRoute, onShowRoutes }) => {
  const layout = useMemo(() => layoutCourtsGraph(nodes, routes), [nodes, routes])
  const viewport = useRef(null)
  const drag = useRef(null)
  const [width, setWidth] = useState(800)
  const [zoom, setZoom] = useState(1)
  const id = useId().replace(/:/g, '')
  const scale = Math.max(.68, Math.min(1, (width - 24) / layout.width)) * zoom

  useEffect(() => {
    if (!viewport.current) return undefined
    const measure = () => setWidth(viewport.current.clientWidth || 800)
    measure()
    if (!globalThis.ResizeObserver) return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(viewport.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setZoom(1)
    const fitScale = Math.max(.68, Math.min(1, (width - 24) / layout.width))
    viewport.current?.scrollTo?.({ left: Math.max(0, (layout.width * fitScale - width) / 2), top: 0 })
  }, [nodes.map((node) => node.id).join('|'), width, layout.width])

  const startDrag = (event) => {
    if (event.pointerType === 'touch' || event.button !== 0 || event.target.closest('button, a')) return
    drag.current = { x: event.clientX, y: event.clientY, left: viewport.current.scrollLeft, top: viewport.current.scrollTop }
    viewport.current.setPointerCapture?.(event.pointerId)
  }
  const moveDrag = (event) => {
    if (!drag.current) return
    viewport.current.scrollLeft = drag.current.left - event.clientX + drag.current.x
    viewport.current.scrollTop = drag.current.top - event.clientY + drag.current.y
  }

  return (
    <div className="courts-graph">
      <div className="courts-graph__tools">
        <p>Arrows point to the body that may review a decision.</p>
        <div role="group" aria-label="Graph zoom">
          <button type="button" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(.65, value - .2))} disabled={zoom <= .65}>−</button>
          <button type="button" onClick={() => { setZoom(1); viewport.current?.scrollTo?.({ left: Math.max(0, (layout.width * Math.max(.68, Math.min(1, (width - 24) / layout.width)) - width) / 2), top: 0 }) }} aria-label="Fit graph to width">Fit</button>
          <button type="button" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(2.4, value + .2))} disabled={zoom >= 2.4}>+</button>
        </div>
      </div>
      <div className="courts-graph__viewport" ref={viewport} tabIndex={0} role="region" aria-label="Courts and tribunals route graph. Scroll to explore; use the buttons to inspect bodies and routes."
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
        <div className="courts-graph__space" style={{ width: layout.width * scale, height: layout.height * scale }}>
          <div className="courts-graph__world" style={{ width: layout.width, height: layout.height, transform: `scale(${scale})` }}>
            <svg className="courts-graph__lines" width={layout.width} height={layout.height} aria-hidden="true" focusable="false">
              <defs>{[...Object.keys(ROUTE_TYPE_LABELS), 'mixed'].map((type) => (
                <marker key={type} id={`${id}-${type}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path className={`courts-graph__arrow courts-route--${type}`} d="M 0 0 L 10 5 L 0 10 z" /></marker>
              ))}</defs>
              {layout.rows.map((row, index) => row.first && <g key={`${row.tier}-${index}`} className="courts-graph__rank"><line x1="24" x2={layout.width - 24} y1={35 + index * ROW_GAP} y2={35 + index * ROW_GAP} /><text x="28" y={25 + index * ROW_GAP}>{tierLabels[row.tier]}</text></g>)}
              {layout.edges.map((edge) => <path key={edge.id} className={`courts-graph__edge courts-route--${edge.type}${edge.routes.some((route) => route.id === selectedRouteId) ? ' is-selected' : ''}`} d={edge.d} markerEnd={`url(#${id}-${edge.type})`} />)}
            </svg>
            {layout.edges.map((edge) => <button key={edge.id} type="button" className={`courts-graph__edge-label courts-route--${edge.type}`} style={{ left: edge.labelX, top: edge.labelY }}
              aria-label={`${edge.routes.length === 1 ? edge.routes[0].label : `${edge.routes.length} routes`}: ${edge.from.label} to ${edge.to.label}. Read conditions.`}
              aria-pressed={edge.routes.some((route) => route.id === selectedRouteId)} onClick={() => onSelectRoute(edge.routes[0].id)}>
              {edge.label}<span aria-hidden="true"> ↗</span>
            </button>)}
            {layout.nodes.map((node) => <button key={node.id} type="button" className={`courts-graph__node courts-graph__node--${node.kind}`} style={{ left: node.x, top: node.y, width: NODE_WIDTH, height: NODE_HEIGHT }}
              aria-label={`${node.label}. ${kindLabels[node.kind] ?? node.kind}. Show connected routes.`} aria-pressed={node.id === selectedBodyId} onClick={() => onSelectBody(node.id)}>
              <span className="courts-graph__kind">{kindLabels[node.kind] ?? node.kind}{node.jurisdiction === 'federal' ? ' · Federal' : ''}</span>
              <strong>{node.shortLabel || node.label}</strong>
              <span className="courts-graph__open" aria-hidden="true">↗</span>
            </button>)}
          </div>
        </div>
      </div>
      <div className="courts-graph__caption"><span>Each connection has its own conditions. Connected arrows do not imply an automatic onward appeal.</span><button type="button" onClick={onShowRoutes}>Read routes as a list</button></div>
    </div>
  )
}
