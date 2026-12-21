// The Money flows mode's parts (MoneyFlowsView.jsx): the rows of a perspective (with their ribbons
// on a wide screen), the coverage of what is behind them, the evidence for one row, the complete
// table, the comparison of two years and the organization's accounts.
//
// One rule runs through every part: choosing a row shows its detail (the evidence); the detail's
// main action goes to the organization. The arrow at the end of a row is the shortcut for going
// there directly, and looks like a different control because it is one.
//
// A band too thin to see at its diagram's scale is drawn as a dashed line in its row's colour and
// said so once beside the diagram, rather than fattened into a band that would look to scale.
//
// Every part keeps the feature's five data rules visible: each figure says what it is (cash paid,
// revenue recognized, expense recorded), each total says its scope, each relationship stands alone
// (nothing is traced through an organization), each schedule keeps its own period and printed
// names, and what is not collected or not matched is said in words and never drawn as a band.

import { datesInText, formatDate } from '../site/dates.js'
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { holdScrollFrom } from '../site/holdScroll.js'
import { CATEGORY_LABELS } from './MoneyParts.jsx'
import {
  CONTROL_LABELS, FIGURE_KINDS, KIND_LABELS, RELATIONSHIP_LABELS, REVIEW_LABELS, RELATIONSHIP_TEXT, coverageReading, edgeKey, figureKind, formatCompact, formatDollars, formatPerHundred,
  basisSource, decisionDates, decisionOf, formatThousands, fromJoinText, nameOf, periodText, perHundred, scopeLabel, sortRows, toJoinText, typeLabel
} from './moneyFlows.js'
import { barSizes, hubHeightFor, layoutRibbons, layoutStacks } from './moneyFlowsLayout.js'

export { scopeLabel }

/** The width of an element, followed as it changes. */
export const useWidth = () => {
  const ref = useRef(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return undefined
    setWidth(element.clientWidth)
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => setWidth(element.clientWidth))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [ref, width]
}

/** A click the keyboard made (Enter or Space on a button) rather than a pointer: its evidence takes the focus. */
const byKeyboard = (event) => event?.detail === 0

/**
 * One Tab stop for a group of controls (a toolbar, a segmented control): Left and Right, Home and
 * End move between them, and Tab leaves the group. Each control is marked `data-roving={key}`;
 * `available` are the keys of those that can take focus now (not disabled), and `fallback` the one
 * Tab lands on before any has been focused.
 */
export const useArrowGroup = (fallback, available) => {
  const [current, setCurrent] = useState(null)
  const stop = available.includes(current) ? current : fallback
  const onKeyDown = (event) => {
    if (event.target?.dataset?.roving === undefined) return
    const step = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' }[event.key]
    if (!step) return
    const items = [...event.currentTarget.querySelectorAll('[data-roving]')].filter((item) => !item.disabled && item.getClientRects().length)
    const at = items.indexOf(event.target)
    const next = step === 'first' ? items[0] : step === 'last' ? items.at(-1) : items[Math.max(0, Math.min(items.length - 1, at + step))]
    if (!next) return
    event.preventDefault()
    next.focus()
  }
  const onFocus = (event) => { const key = event.target?.dataset?.roving; if (key !== undefined) setCurrent(key) }
  return { onKeyDown, onFocus, tabIndexFor: (key) => (key === stop ? 0 : -1) }
}

/** An amount, or its share of $100 of the scope's total when that display is on. */
export const shownAmount = (amount, { per100, base }) => (per100 ? `${formatPerHundred(perHundred(amount, base))} per $100` : formatCompact(amount))

// ── Small marks ─────────────────────────────────────────────────────────────────────────────────

/**
 * A row's kind as a shape as well as a colour, so the kinds are told apart without colour: a
 * ministry or office square, a public body round, a related body a triangle, a reporting entity a
 * diamond, a payee not joined to a site organization an empty dashed ring, the remainder hatched.
 */
export const KindMark = ({ type, other = false }) => {
  const hatch = useId().replace(/:/g, '')
  const kind = other ? 'other' : type ?? 'unjoined'
  return (
    <svg className="gov-flows__kind" data-type={kind} viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">
      {kind === 'ministry' || kind === 'office'
        ? <rect x="1" y="1" width="10" height="10" rx="1.5" />
        : kind === 'related'
          ? <path d="M6 1 11 11H1Z" />
          : kind === 'entity'
            ? <path d="M6 0.5 11.5 6 6 11.5 0.5 6Z" />
            : kind === 'other'
              ? <>
                <defs><pattern id={hatch} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.4" height="3" /></pattern></defs>
                <rect x="1" y="1" width="10" height="10" rx="1.5" fill={`url(#${hatch})`} className="gov-flows__kind-ring" />
              </>
              : kind === 'unjoined'
                ? <circle cx="6" cy="6" r="4.5" className="gov-flows__kind-ring" strokeDasharray="2 1.6" />
                : <circle cx="6" cy="6" r="5" />}
    </svg>
  )
}

// A row's counterpart by its type (an entity outside the atlas by its own legal form), and a row
// that is not a payment for goods or services by what it is: "The Province · remittance".
const kindWord = (row) => (row.other
  ? 'Matched rows not listed one by one'
  : `${row.id ? typeLabel(row.type, row.entityKind) : 'Not joined to a site organization'}${row.rel ? ` · ${(RELATIONSHIP_LABELS[row.rel] ?? row.rel).toLowerCase()}` : ''}`)

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** The shortcut to another organization: a separate, visibly different control at the end of a row. */
export const HopButton = ({ name, onHop, tabIndex }) => (
  <button type="button" className="gov-flows__hop" onClick={onHop} aria-label={`Explore ${name}`} title={`Explore ${name}`} tabIndex={tabIndex}>
    <ArrowIcon />
  </button>
)

// ── Rows and ribbons ────────────────────────────────────────────────────────────────────────────

/** Roving focus through a list of row buttons: arrow keys move, Home and End jump, Right reaches the row's arrow. */
const useRoving = (keys, preferred) => {
  const [focusKey, setFocusKey] = useState(null)
  const current = keys.includes(focusKey) ? focusKey : keys.includes(preferred) ? preferred : keys[0]
  const onKeyDown = (event) => {
    const list = event.currentTarget
    const buttons = [...list.querySelectorAll('[data-row-main]')]
    const at = buttons.indexOf(document.activeElement)
    const hop = document.activeElement?.closest('[data-row]')?.querySelector('.gov-flows__hop')
    const go = (index) => {
      const target = buttons[Math.max(0, Math.min(buttons.length - 1, index))]
      if (!target) return
      event.preventDefault()
      setFocusKey(target.dataset.rowMain)
      target.focus()
    }
    if (event.key === 'ArrowDown') go(at < 0 ? 0 : at + 1)
    else if (event.key === 'ArrowUp') go(at < 0 ? 0 : at - 1)
    else if (event.key === 'Home') go(0)
    else if (event.key === 'End') go(buttons.length - 1)
    else if (event.key === 'ArrowRight' && at >= 0 && hop) { event.preventDefault(); hop.focus() }
    else if (event.key === 'ArrowLeft' && document.activeElement?.classList.contains('gov-flows__hop')) {
      event.preventDefault()
      document.activeElement.closest('[data-row]')?.querySelector('[data-row-main]')?.focus()
    }
  }
  return { current, setFocusKey, onKeyDown }
}

const STRIP_MIN = 170

/**
 * Where a list's rows landed, for the ribbons drawn to them: `items` (`{ key, amount }`) are the rows
 * that get a ribbon, each an item of the list marked `data-slot={key}`. Measured again whenever the
 * list's size changes (a name wraps differently, the width changes).
 */
const useSlots = (listRef, items, enabled, width) => {
  const [slots, setSlots] = useState([])
  useLayoutEffect(() => {
    if (!enabled || !listRef.current) { setSlots([]); return undefined }
    const measure = () => {
      const list = listRef.current
      if (!list) return
      const found = new Map([...list.querySelectorAll(':scope > [data-slot]')].map((item) => [item.dataset.slot, item]))
      const next = items.map((item) => found.get(item.key)).every(Boolean)
        ? items.map((item) => { const element = found.get(item.key); return { key: item.key, amount: item.amount, top: element.offsetTop, height: element.offsetHeight } })
        : []
      setSlots((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [listRef, items, enabled, width])
  // Slots measured for another list are never drawn to this one's rows.
  return slots.length === items.length && slots.every((slot, at) => slot.key === items[at].key) ? slots : []
}

/**
 * The ribbons between an organization's bar (or a statement's stack) and its rows, as laid out by
 * `layoutRibbons`. A band too thin to see is a dashed line in the row's own colour, with a wide
 * invisible edge to catch the pointer; it thickens and turns solid while its row is pointed at,
 * focused or chosen. `items` are the rows the ribbons go to, in the flow's order; `paint(item)` gives
 * the data attributes that colour one. `segmented` draws the far bar as a stack of the rows' own
 * colours (a statement's column) rather than one organization's bar.
 */
const RibbonStrip = ({ flow, strip, items, paint, active, isSelected, onEnter, onLeave, onChoose, segmented = false }) => {
  const hatch = useId().replace(/:/g, '')
  return (
    <svg className="gov-flows__ribbons" width={strip} height={flow?.height ?? 0} viewBox={`0 0 ${strip} ${flow?.height ?? 0}`} aria-hidden="true" data-active={active ? '' : undefined}>
      <defs>
        <pattern id={hatch} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" className="gov-flows__hatch-ground" />
          <line x1="0" y1="0" x2="0" y2="6" className="gov-flows__hatch" />
        </pattern>
      </defs>
      {flow && (
        <>
          {flow.rows.map((row, at) => {
            const item = items[at]
            const chosen = isSelected(item)
            const common = {
              ...paint(item),
              'data-on': active === row.key || chosen ? '' : undefined,
              'data-selected': chosen ? '' : undefined,
              onPointerEnter: () => onEnter(row.key),
              onPointerLeave: onLeave,
              onClick: () => onChoose(item)
            }
            return row.thin
              ? (
                <g key={row.key} className="gov-flows__thin" data-thin="" {...common}>
                  <path className="gov-flows__thin-hit" d={row.line} />
                  <path className="gov-flows__thin-line" d={row.line} />
                </g>
                )
              : <path key={row.key} className="gov-flows__band" d={row.path} {...common} />
          })}
          {flow.rows.map((row, at) => !row.thin && (
            <rect key={`${row.key}-bar`} className="gov-flows__cbar" {...paint(items[at])}
              x={row.x} y={row.y} width={flow.node} height={Math.max(1, row.size)} rx="1.5"
              style={paint(items[at])['data-type'] === 'other' ? { fill: `url(#${hatch})` } : undefined} />
          ))}
          {segmented
            ? flow.rows.map((row, at) => (
              <rect key={`${row.key}-segment`} className="gov-flows__segment" {...paint(items[at])}
                data-on={active === row.key || isSelected(items[at]) ? '' : undefined}
                x={flow.hub.x} y={row.hubY} width={flow.node} height={Math.max(1, row.size)} />
            ))
            : <rect className="gov-flows__focus" x={flow.hub.x} y={flow.hub.y} width={flow.node} height={Math.max(1, flow.hub.size)} rx="2" />}
        </>
      )}
    </svg>
  )
}

/** Said once, beside a diagram that has any line too thin to draw to scale. */
const ThinNote = ({ remainder = false }) => (
  <p className="gov-flows__thin-note">
    <svg viewBox="0 0 28 8" width="28" height="8" aria-hidden="true" focusable="false"><path d="M1 4H27" className="gov-flows__thin-key" /></svg>
    <span>Dashed lines: amounts too small to draw to scale.{remainder ? ' Dash and dot: the remainder.' : ''}</span>
  </p>
)

/**
 * One group's rows. On a wide figure, each row is drawn to with a ribbon from the organization's bar
 * (the row's label, amount and band are one target); on a narrow one, the rows are a ranked list,
 * each with a bar to the scale of the largest. Choosing a row shows its evidence; its arrow goes
 * to that organization. The remainder row expands the list in place.
 */
export const FlowRows = ({ group, focusName, shown, other, per100, selected, onSelect, onHop, onExpand, ribbons }) => {
  const [figureRef, width] = useWidth()
  const listRef = useRef(null)
  const [active, setActive] = useState(null)
  const into = group.direction === 'in'
  const rows = useMemo(() => [
    ...shown,
    ...(other ? [{ ...other, key: 'other', name: `${other.count} other ${other.count === 1 ? 'organization' : 'organizations'}`, other: true, type: null }] : [])
  ], [shown, other])
  const base = group.total
  const money = (amount) => formatDollars(amount, group.cents)
  const max = Math.max(1, ...rows.filter((row) => !row.other).map((row) => row.amount), ...(other ? [0] : []))
  const hubHeight = hubHeightFor(rows.length)
  const sizes = useMemo(() => barSizes(rows, hubHeight), [rows, hubHeight])
  const strip = ribbons ? Math.max(STRIP_MIN, Math.min(380, Math.round(width * 0.4))) : 0
  const isSelected = (row) => (row.other ? false : row.edges?.some((edge) => edgeKey(edge) === selected))
  const keys = rows.map((row) => row.key)
  const selectedKey = rows.find(isSelected)?.key
  const roving = useRoving(keys, selectedKey)

  // The rows are laid out by the page (their names wrap as they need to); the ribbons are drawn to
  // where they landed.
  const slots = useSlots(listRef, rows, ribbons, width)
  const flow = ribbons && slots.length && strip > 0
    ? layoutRibbons({ slots, side: group.direction, width: strip, hubHeight })
    : null
  const describe = (row) => (row.other
    ? `${row.name}, ${money(row.amount)}: the sum of the matched rows not listed one by one. Show them all.`
    : `${into ? `${row.name} to ${focusName}` : `${focusName} to ${row.name}`}: ${money(row.amount)}${per100 ? `, ${formatPerHundred(perHundred(row.amount, base))} per $100 of this total` : ''}. ${kindWord(row)}. Show the evidence.`)
  const choose = (row, event) => { roving.setFocusKey(row.key); if (row.other) onExpand(); else onSelect(row, { keyboard: byKeyboard(event) }) }
  const paint = (row) => ({ 'data-type': row.other ? 'other' : row.type ?? 'unjoined' })

  return (
    <div className="gov-flows__figure" ref={figureRef} data-ribbons={ribbons ? '' : undefined} data-side={group.direction} style={ribbons ? { '--strip': `${strip}px` } : undefined}>
      {ribbons && (
        <div className="gov-flows__figure-head" aria-hidden="true">
          <span>{into ? 'Paid by' : focusName}</span>
          <span>{into ? focusName : 'Paid to'}</span>
        </div>
      )}
      {ribbons && (
        <RibbonStrip
          flow={flow} strip={strip} items={rows} paint={paint} active={active} isSelected={isSelected}
          onEnter={setActive} onLeave={() => setActive(null)} onChoose={(row) => choose(row)}
        />
      )}
      <ol className="gov-flows__rows" ref={listRef} onKeyDown={roving.onKeyDown} aria-label={`${focusName}: ${scopeLabel(group)}`}>
        {rows.map((row, at) => {
          const on = isSelected(row)
          const focusable = roving.current === row.key
          return (
            <li
              key={row.key} className="gov-flows__row" data-row="" data-slot={row.key} data-type={row.other ? 'other' : row.type ?? 'unjoined'}
              data-selected={on ? '' : undefined} data-on={active === row.key ? '' : undefined}
              style={ribbons ? { minHeight: `${Math.max(40, Math.ceil(sizes[at]) + 8)}px` } : undefined}
              onPointerEnter={() => setActive(row.key)} onPointerLeave={() => setActive(null)}
            >
              <button
                type="button" className="gov-flows__row-main" data-row-main={row.key} tabIndex={focusable ? 0 : -1}
                aria-pressed={row.other ? undefined : on} aria-expanded={row.other ? false : undefined}
                aria-label={describe(row)}
                onClick={(event) => choose(row, event)} onFocus={() => { setActive(row.key); roving.setFocusKey(row.key) }} onBlur={() => setActive(null)}
              >
                <KindMark type={row.type} other={row.other} />
                <span className="gov-flows__row-text">
                  <span className="gov-flows__row-name">{row.name}</span>
                  <span className="gov-flows__row-meta">
                    <strong className="gov-flows__num">{shownAmount(row.amount, { per100, base })}</strong>
                    <span className="gov-flows__row-kind"> · {row.other ? 'show them all' : kindWord(row)}</span>
                  </span>
                  {!ribbons && (
                    <span className="gov-flows__row-track" aria-hidden="true">
                      <span className="gov-flows__row-bar" style={{ width: `${Math.max(0.6, (Math.min(row.amount, max) / max) * 100)}%` }} />
                    </span>
                  )}
                </span>
              </button>
              {row.id && !row.other
                ? <HopButton name={row.name} onHop={() => onHop(row.id)} tabIndex={focusable ? 0 : -1} />
                : <span className="gov-flows__hop-space" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
      {flow?.rows.some((row) => row.thin) && <ThinNote remainder={flow.rows.some((row, at) => row.thin && rows[at].other)} />}
    </div>
  )
}

/**
 * One counterparty: a ribbon would only fill the width, so the relationship is drawn as itself —
 * who paid, the amount, who was paid — with what share of the printed total it is. It is the same
 * row as in the list: choosing it shows its evidence, and its arrow explores the counterparty.
 */
export const OneFlow = ({ group, row, focusName, per100, selected, onSelect, onHop }) => {
  const into = group.direction === 'in'
  const on = row.edges?.some((edge) => edgeKey(edge) === selected)
  const money = formatDollars(row.amount, group.cents)
  // Its share of the group's printed total: all of it, or a part, the rest published but not matched.
  const share = group.total > 0 ? row.amount / group.total : null
  const whole = share !== null && Math.abs(share - 1) < 0.0005
  const percent = share === null ? null : `${(share * 100).toFixed(share < 0.1 ? 1 : 0)}%`
  const shareText = share === null ? null : whole ? 'all of the printed total' : `${percent} of the printed total; the rest is not matched to a site organization`
  const counterpart = (
    <span className="gov-flows__one-party" data-side={into ? 'from' : 'to'}>
      <span className="gov-flows__one-name"><KindMark type={row.type} /> {row.name}</span>
      <span className="gov-flows__one-kind">{kindWord(row)}</span>
    </span>
  )
  const focus = (
    <span className="gov-flows__one-party" data-side={into ? 'to' : 'from'} data-focus="">
      <span className="gov-flows__one-name"><span className="gov-flows__one-focus" aria-hidden="true" /> {focusName}</span>
      <span className="gov-flows__one-kind">This organization</span>
    </span>
  )
  return (
    <ol className="gov-flows__rows gov-flows__one-list" aria-label={`${focusName}: ${scopeLabel(group)}`}>
      <li className="gov-flows__row gov-flows__one" data-row="" data-slot={row.key} data-type={row.type ?? 'unjoined'} data-selected={on ? '' : undefined}>
        <button
          type="button" className="gov-flows__row-main gov-flows__one-main" data-row-main={row.key} aria-pressed={on}
          aria-label={`${into ? `${row.name} to ${focusName}` : `${focusName} to ${row.name}`}: ${money}${shareText ? `, ${shareText}` : ''}. ${kindWord(row)}. Show the evidence.`}
          onClick={(event) => onSelect(row, { keyboard: byKeyboard(event) })}
        >
          {into ? counterpart : focus}
          <span className="gov-flows__one-link" aria-hidden="true">
            <strong className="gov-flows__num gov-flows__one-amount">{per100 ? '$100.00 per $100' : money}</strong>
            <span className="gov-flows__one-arrow" />
            {share !== null && <span className="gov-flows__one-share">{whole ? 'All of the total' : `${percent} of the total`}</span>}
          </span>
          {into ? focus : counterpart}
        </button>
        {row.id
          ? <HopButton name={row.name} onHop={() => onHop(row.id)} tabIndex={0} />
          : <span className="gov-flows__hop-space" aria-hidden="true" />}
      </li>
    </ol>
  )
}

// ── Coverage (rule E) ───────────────────────────────────────────────────────────────────────────

const STATE_LABELS = {
  matched: 'Collected and matched',
  unmatched: 'Published, not matched',
  aggregate: 'In a printed aggregate line',
  threshold: 'Below the threshold',
  published: 'Published total',
  'not-collected': 'Not collected',
  none: 'Collected, nothing matched',
  note: 'Reconciliation'
}

/** A state's amount as the schedule prints it: in cents where it prints cents, in thousands where it prints thousands. */
const stateAmount = (state) => (state.thousands !== undefined ? formatThousands(state.thousands) : formatDollars(state.amount, state.scope?.cents))

const StateList = ({ states, per100 }) => (
  <ul className="gov-flows__states">
    {states.map((state, at) => (
      <li key={`${state.state}-${at}`} data-state={state.state}>
        <span className="gov-flows__swatch" data-state={state.state} aria-hidden="true" />
        <span>
          <strong>{STATE_LABELS[state.state]}</strong>
          {state.amount !== undefined && state.amount !== null && <> · <span className="gov-flows__num">{stateAmount(state)}</span></>}
          {state.rows !== undefined && <span className="gov-muted"> · {state.rows.toLocaleString('en-CA')} {state.rows === 1 ? 'row' : 'rows'}</span>}
          {per100 && state.state === 'matched' && state.amount > 0 && <span className="gov-muted"> · the $100 the per-$100 figures divide</span>}
          <br /><span className="gov-flows__state-text">{state.text}</span>
          {state.parts && <UnmatchedParts parts={state.parts} />}
        </span>
      </li>
    ))}
  </ul>
)

/**
 * What the rows not drawn are, class by class (research/finance/transfers/unmatched.csv): each with
 * its amount and rows, program totals with their programs. Never a payee's name.
 */
export const UnmatchedParts = ({ parts }) => (
  <ul className="gov-flows__unmatched">
    {parts.map((part) => (
      <li key={part.key} data-class={part.key}>
        <span className="gov-flows__num">{formatCompact(part.amount)}</span> <span className="gov-muted">· {part.rows.toLocaleString('en-CA')} {part.rows === 1 ? 'row' : 'rows'}</span>
        {' '}{part.label}{part.programs.length > 0 && <>: {part.programs.map((program) => `${program.name} ${formatCompact(program.amount)}`).join('; ')}</>}
      </li>
    ))}
  </ul>
)

/** Consecutive states of one scope form a block (one schedule's, never summed with another's); states with no scope stand together. */
export const coverageBlocks = (states) => {
  const blocks = []
  for (const state of states) {
    const key = state.scope?.key ?? ''
    if (blocks.at(-1)?.key === key) blocks.at(-1).states.push(state)
    else blocks.push({ key, scope: state.scope ?? null, states: [state] })
  }
  return blocks
}

/** One block: the strip of the published whole (matched, not matched, under the threshold), its reading in one line, and its states on request. */
const CoverageBlock = ({ scope, states, per100, titled, repeat = false }) => {
  const known = states.filter((state) => ['matched', 'unmatched', 'aggregate', 'threshold'].includes(state.state) && state.amount > 0)
  const whole = known.reduce((sum, state) => sum + state.amount, 0)
  const showStrip = known.length > 1 && known.some((state) => state.state !== 'matched')
  const approximate = known.some((state) => state.thousands !== undefined)
  return (
    <div className="gov-flows__coverage-block">
      {titled && scope && <h3 className="gov-flows__coverage-title">{KIND_LABELS[scope.kind] ?? scope.label} <span className="gov-muted">· {scope.label.split(' · ').slice(1).join(' · ')}</span></h3>}
      {showStrip && (
        <div className="gov-flows__strip" role="img" aria-label={`Of ${approximate ? 'about ' : ''}${formatDollars(whole, scope?.cents)} this schedule accounts for: ${known.map((state) => `${STATE_LABELS[state.state].toLowerCase()} ${stateAmount(state)}`).join('; ')}.`}>
          {known.map((state) => <span key={state.state} data-state={state.state} style={{ flexGrow: state.amount, flexBasis: 0 }} title={`${STATE_LABELS[state.state]}: ${stateAmount(state)}`} />)}
        </div>
      )}
      {!repeat && <p className="gov-flows__reading">{coverageReading(states)}</p>}
      <Disclosure className="gov-flows__details" summary="What is and is not counted">
        <StateList states={states} per100={per100} />
      </Disclosure>
    </div>
  )
}

/**
 * What is and is not behind the perspective: one block per schedule, each read in one line, the
 * states one click away. Folded to a single line where room is short (a phone's header).
 */
export const Coverage = ({ states, per100, folded = false }) => {
  const blocks = coverageBlocks(states)
  if (!blocks.length) return null
  // Each block is titled when there are several, or when it is a grants schedule's: a grant is never read as a supplier payment.
  const titled = blocks.filter((block) => block.scope).length > 1 || blocks.some((block) => block.scope?.kind === 'grant')
  // A reading the block before has already given (the same words for each schedule that lists it) is not repeated.
  const readings = blocks.map((block) => coverageReading(block.states))
  const body = blocks.map((block, at) => <CoverageBlock key={`${block.key}-${at}`} scope={block.scope} states={block.states} per100={per100} titled={titled} repeat={readings.indexOf(readings[at]) < at} />)
  if (folded) {
    return (
      <Disclosure className="gov-flows__coverage gov-flows__coverage--folded" summary="Coverage: what is and is not counted" hint={coverageReading(blocks[0].states)}>
        {body}
      </Disclosure>
    )
  }
  return <section className="gov-flows__coverage" aria-label="Coverage">{body}</section>
}

// ── Evidence ────────────────────────────────────────────────────────────────────────────────────

const pdfLink = (url, page) => (page ? `${url}#page=${page}` : url)
const locatorText = (schedule, edge) => (schedule.locator === 'page'
  ? `PDF page ${edge.page}, row ${edge.row} of the schedule in printed order`
  : `Row ${edge.row} of the catalogue CSV, as a spreadsheet shows the file`)
const thresholdText = (schedule) => (schedule.kind === 'transfer'
  ? `Payees paid ${formatDollars(schedule.threshold)} or more in the year are listed; smaller payees are not.`
  : schedule.coverage?.printed?.unit === 'thousands'
    ? `Suppliers paid ${formatDollars(schedule.threshold)} or more in the year are listed; the rest only as one total, printed in thousands.`
    : schedule.kind === 'grant'
      ? `Grants and contributions over ${formatDollars(schedule.threshold)} are listed; the rest only as a printed total, if one is printed.`
      : `Suppliers paid more than ${formatDollars(schedule.threshold)} are listed; the rest only as a printed total, if one is printed.`)
const WHAT_IT_IS = {
  transfer: 'A government transfer: a ministry’s payment to an organization, from the Province’s Government Transfers schedule.',
  'supplier-payment': 'A payment to a supplier for goods or services, from the payer’s own schedule of payments to suppliers.',
  grant: 'A grant or contribution, from the payer’s own schedule of grants and contributions: not a payment for goods or services, and not part of its supplier payments.'
}

/**
 * The panel's head: the way back to the organization on a wide screen; in the sheet, which has its
 * own close, only the title for assistive technology. The heading names what the evidence is for,
 * and takes the focus when a row is chosen from the keyboard (so the evidence and its action are
 * next in the Tab order); Escape gives it back to the row.
 */
const EvidenceHead = ({ onClose, backLabel, name }) => {
  const title = <>Evidence{name && <span className="gov-flows__sr">: {name}</span>}</>
  return backLabel
    ? (
      <div className="gov-flows__evidence-head">
        <button type="button" className="gov-flows__back" onClick={onClose}><span aria-hidden="true">←</span> {backLabel}</button>
        <h2 className="gov-flows__evidence-title" id="money-evidence-title" tabIndex={-1}>{title}</h2>
      </div>
      )
    : <h2 className="gov-flows__sr" id="money-evidence-title" tabIndex={-1}>{title}</h2>
}

/** The hand decision a join rests on: its reason, its dates, its source, and where it is recorded. */
const Decision = ({ decision }) => (
  <span className="gov-flows__decision">
    <span className="gov-flows__how">Decision: {datesInText(decision.note)}{decisionDates(decision) ? ` Holds ${decisionDates(decision)}.` : ''}</span>
    <span className="gov-flows__how">
      Recorded in <code>research/finance/{decision.file}</code>
      {decision.source && <> · <a href={decision.source.url} target="_blank" rel="noreferrer">{decision.source.title}<span aria-hidden="true"> ↗</span></a></>}
    </span>
  </span>
)

const Party = ({ label, printed, id, data, join, extra, decision, place, focusId }) => (
  <>
    <dt>{label}</dt>
    <dd>
      <q>{printed || '(printed blank)'}</q> as printed
      {id ? <> · <strong>{nameOf(id, data)}</strong> <span className="gov-muted">({typeLabel(data.nodes?.[id]?.type, data.nodes?.[id]?.kind).toLowerCase()}, <code>{id}</code>)</span></> : <> · <strong>not joined to a site organization</strong></>}
      {/* An entity outside the atlas says how it stands to government: being paid public money makes nothing a provincial body. */}
      {id && CONTROL_LABELS[data.nodes?.[id]?.control] && <span className="gov-flows__how">{CONTROL_LABELS[data.nodes[id].control]}</span>}
      <span className="gov-flows__how">{join}{extra ? ` ${extra}` : ''}</span>
      {decision && <Decision decision={decision} />}
      {id && id !== focusId && place(id) && <SiteLink className="gov-flows__atlas" to={place(id)}>Atlas record and history →</SiteLink>}
    </dd>
  </>
)

/**
 * The evidence for one reported row: what the figure is, who paid whom (the names as printed beside
 * the site's, and how each was joined), the source and where in it, then the schedule's period,
 * threshold and reading. Its main action goes to the other organization. This is the panel a
 * researcher cites from.
 */
export const EdgeEvidence = ({ edge, schedule, data, row, focusId, focusName, place, onSelectNode, onPickEdge, onClose, inSheet = false }) => {
  const payer = schedule.payers?.find((each) => each.name === edge.fromName)
  const others = row?.edges?.length > 1 ? row.edges : []
  const counterpart = edge.from === focusId ? edge.to : edge.to === focusId ? edge.from : edge.to
  const fromName = edge.from ? nameOf(edge.from, data) : edge.fromName
  const toName = nameOf(edge.to, data)
  return (
    <section className="gov-card gov-flows__evidence" aria-labelledby="money-evidence-title" tabIndex={-1}>
      <EvidenceHead onClose={onClose} backLabel={inSheet ? null : focusName} name={`${fromName || 'printed blank'} to ${toName}, ${formatDollars(edge.amount, schedule.cents)}`} />
      {/* The amount, what kind of figure it is, and the way on first: all three inside a phone's half-open sheet. */}
      <p className="gov-flows__evidence-amount">{formatDollars(edge.amount, schedule.cents)}</p>
      <p className="gov-flows__evidence-figure"><span className="gov-chip">{figureKind(schedule)}</span>{edge.rel && <> <span className="gov-chip">{RELATIONSHIP_LABELS[edge.rel] ?? edge.rel}</span></>} {KIND_LABELS[schedule.kind] ?? schedule.kind}, {schedule.period.label}, {schedule.status === 'actual' ? 'as first published' : schedule.status}</p>
      {counterpart && counterpart !== focusId && (
        <button type="button" className="gov-button gov-button--primary gov-flows__explore" onClick={() => onSelectNode(counterpart)}>
          Explore {nameOf(counterpart, data)} <ArrowIcon />
        </button>
      )}
      <p className="gov-flows__evidence-parties">
        <span>{fromName || '(printed blank)'}</span>
        <span className="gov-flows__evidence-arrow" aria-label="paid">→</span>
        <span>{toName}</span>
      </p>
      <div className="gov-flows__source">
        <a href={pdfLink(schedule.source.url, schedule.locator === 'page' ? edge.page : null)} target="_blank" rel="noreferrer">{schedule.source.title}<span aria-hidden="true"> ↗</span></a>
        {schedule.source.dataset && <> · <a href={schedule.source.dataset} target="_blank" rel="noreferrer">dataset</a></>}
        <span className="gov-flows__how">{locatorText(schedule, edge)}.</span>
      </div>
      <dl className="gov-flows__facts">
        <dt>What it is</dt>
        <dd>{edge.rel ? RELATIONSHIP_TEXT[edge.rel] ?? edge.rel : WHAT_IT_IS[schedule.kind] ?? schedule.kind}</dd>
        {basisSource(schedule) && <>
          <dt>Measure</dt>
          <dd>{figureKind(schedule)}. <span className="gov-flows__how">{basisSource(schedule)}</span></dd>
        </>}
        <Party label="Paid by" printed={edge.fromName} id={edge.from} data={data} join={fromJoinText(edge.fromJoin)} extra={edge.fromWhy ? null : payer?.note} decision={decisionOf(data, edge.fromWhy)} place={place} focusId={focusId} />
        <Party label="Paid to" printed={edge.toName} id={edge.to} data={data} join={toJoinText(edge.toJoin)} decision={decisionOf(data, edge.toWhy)} extra={schedule.kind === 'transfer' ? 'Transfer payees are matched by name without a check that the body stood in the year.' : data.nodes?.[edge.to]?.type === 'entity' ? 'An organization outside the atlas: the site records no dates for it to be checked against.' : 'The payee was checked to stand during the period.'} place={place} focusId={focusId} />
        {edge.review && <>
          <dt>Dates</dt>
          <dd>
            <span className="gov-chip">{REVIEW_LABELS[edge.review.status] ?? edge.review.status}</span>
            <span className="gov-flows__how">{datesInText(edge.review.note)} <a href={edge.review.source.url} target="_blank" rel="noreferrer">{edge.review.source.title}<span aria-hidden="true"> ↗</span></a></span>
          </dd>
        </>}
        <dt>Period</dt>
        <dd>{periodText(schedule.period)}{schedule.kind === 'transfer' ? ', the Province’s fiscal year' : ', the schedule’s own period and label'}</dd>
        <dt>Schedule</dt>
        <dd>{schedule.title}</dd>
        <dt>Threshold</dt>
        <dd>{thresholdText(schedule)}</dd>
        <dt>Read by</dt>
        <dd>{schedule.method}{schedule.checked ? `, checked ${formatDate(schedule.checked)}` : ''}{data.release ? ` · data release ${data.release}` : ''}{data.checked ? `, checked ${formatDate(data.checked)}` : ''}</dd>
        {schedule.source.version && <>
          <dt>File read</dt>
          <dd>
            <span title={schedule.source.version.sha256}>SHA-256 <code>{schedule.source.version.sha256.slice(0, 12)}…</code></span>, {schedule.source.version.bytes.toLocaleString('en-CA')} bytes{schedule.source.version.retrieved ? `, read ${schedule.source.version.retrieved}` : ''}.
            {schedule.source.version.archive
              ? schedule.source.version.archiveStatus === 'same'
                ? <> <a href={schedule.source.version.archive} target="_blank" rel="noreferrer">Archived copy<span aria-hidden="true"> ↗</span></a>, the same file.</>
                : <> An <a href={schedule.source.version.archive} target="_blank" rel="noreferrer">archived copy<span aria-hidden="true"> ↗</span></a> exists; {schedule.source.version.archiveStatus === 'different' ? 'it is a different version.' : 'it has not been compared with the file read.'}</>
              : ' If the file at the link has changed since, its hash will differ.'}
          </dd>
        </>}
      </dl>
      {others.length > 0 && (
        <div className="gov-flows__evidence-rows">
          <h3 className="gov-flows__subheading">{others.length} printed rows between these two</h3>
          <ul>
            {others.map((each) => (
              <li key={edgeKey(each)}>
                <button type="button" className="gov-link-button" aria-current={each === edge ? 'true' : undefined} onClick={() => onPickEdge(edgeKey(each))}>
                  {formatDollars(each.amount, schedule.cents)} · <q>{schedule.kind === 'transfer' ? each.fromName : each.toName}</q> · {schedule.locator === 'page' ? `page ${each.page}, ` : ''}row {each.row}
                </button>
              </li>
            ))}
          </ul>
          <p className="gov-muted">Added only within this schedule; each stays a separate printed row.</p>
        </div>
      )}
      {schedule.note && (
        <Disclosure className="gov-flows__note" summary="The schedule’s note" hint="As recorded in the research, with the document’s own words on its basis">
          <p>{datesInText(schedule.note)}</p>
        </Disclosure>
      )}
      <p className="gov-flows__caveat">One reported relationship: not traced onward, and not added into any total of government spending.</p>
    </section>
  )
}

/** The evidence for the remainder: what it sums, and every row in it (for an old link that names it). */
export const OtherEvidence = ({ other, group, focusName, onPickEdge, onExpand, onClose, inSheet = false }) => (
  <section className="gov-card gov-flows__evidence" aria-labelledby="money-evidence-title" tabIndex={-1}>
    <EvidenceHead onClose={onClose} backLabel={inSheet ? null : focusName} name={`${other.count} other organizations, ${formatDollars(other.amount, group.cents)}`} />
    <p className="gov-flows__evidence-amount">{formatDollars(other.amount, group.cents)}</p>
    <button type="button" className="gov-button gov-button--primary" onClick={onExpand}>List all {other.count} one by one</button>
    <p>The sum of the {other.count} collected, matched rows not listed one by one: {scopeLabel(group)}. It is not a recipient, and it holds nothing published but not matched.</p>
    <ul className="gov-flows__other-list">
      {other.rows.map((row) => (
        <li key={row.key}><button type="button" className="gov-link-button" onClick={() => onPickEdge(edgeKey(row.edges[0]))}>{row.name}</button> <span className="gov-flows__num">{formatDollars(row.amount, group.cents)}</span></li>
      ))}
    </ul>
  </section>
)

/** The evidence for one line of a statement of operations: an accounting category, not a recipient. */
export const LineEvidence = ({ line, side, breakdown, focusName, onClose, inSheet = false }) => (
  <section className="gov-card gov-flows__evidence" aria-labelledby="money-evidence-title" tabIndex={-1}>
    <EvidenceHead onClose={onClose} backLabel={inSheet ? null : focusName} name={`${line.label}, ${formatDollars(line.amount)}, ${side === 'revenue' ? 'revenue recognized' : 'expense recorded'}`} />
    <p className="gov-flows__evidence-amount">{formatDollars(line.amount)}</p>
    <p className="gov-flows__evidence-figure"><span className="gov-chip">{side === 'revenue' ? FIGURE_KINDS.revenue : FIGURE_KINDS.expense}</span> Statement of operations, {breakdown.year}</p>
    <p className="gov-flows__evidence-parties"><q>{line.label}</q></p>
    <div className="gov-flows__source">
      <a href={`${breakdown.url}#page=${breakdown.page.pdf}`} target="_blank" rel="noreferrer">Audited financial statements<span aria-hidden="true"> ↗</span></a>
      <span className="gov-flows__how">PDF page {breakdown.page.pdf}{breakdown.page.printed ? `, printed page ${breakdown.page.printed}` : ''}. Printed in {breakdown.unit === 'thousands' ? '$ thousands' : breakdown.unit}; shown here in dollars.</span>
    </div>
    <dl className="gov-flows__facts">
      <dt>Line as printed</dt><dd><q>{line.label}</q></dd>
      {side === 'revenue' && <><dt>Category</dt><dd>{CATEGORY_LABELS[line.category] ?? line.category} <span className="gov-flows__how">This site’s grouping of the statement’s lines; the statement’s own label is kept above.</span></dd></>}
      <dt>Statement</dt><dd>{breakdown.title || 'Statement of operations'}, fiscal year {breakdown.year}</dd>
      {breakdown.checked && <><dt>Checked</dt><dd>{formatDate(breakdown.checked)}</dd></>}
    </dl>
    <p className="gov-flows__caveat">An accounting category of one organization’s accrual statement, not a payment to or from any organization. Revenue recognized need not equal the cash ministries paid it in the year.</p>
  </section>
)

// ── The complete table ──────────────────────────────────────────────────────────────────────────

/**
 * Every row of one group — listed or not — sortable, with each printed row's locator. It is the
 * flow's equivalent for a keyboard or a screen reader. On a phone the secondary columns fold under
 * the name, so the table fits without scrolling sideways; it never scrolls inside itself.
 */
export const FlowTable = ({ group, focusName, per100, selected, onSelect, onHop }) => {
  const [sort, setSort] = useState({ column: 'amount', ascending: false })
  const headers = [['name', 'Organization'], ['amount', 'Amount'], ['locator', 'Where printed']]
  const toggle = (column) => setSort((current) => ({ column, ascending: current.column === column ? !current.ascending : column === 'name' }))
  const ariaSort = (column) => (sort.column === column ? (sort.ascending ? 'ascending' : 'descending') : 'none')
  const locator = (row, schedule) => row.edges.map((edge) => (schedule.locator === 'page' ? `p. ${edge.page}, row ${edge.row}` : `row ${edge.row}`)).join('; ')
  const joins = (row) => [...new Set(row.edges.map((edge) => `${edge.fromJoin} → ${edge.toJoin}`))].join('; ')
  return (
    <table className="gov-money__table gov-flows__table">
      <caption className="gov-flows__sr">{focusName}: {scopeLabel(group)}</caption>
      <thead>
        <tr>
          {headers.map(([column, label]) => (
            <th key={column} scope="col" aria-sort={ariaSort(column)} data-column={column}>
              <button type="button" className="gov-flows__sort" onClick={() => toggle(column)}>{label}<span aria-hidden="true">{sort.column === column ? (sort.ascending ? ' ↑' : ' ↓') : ''}</span></button>
            </th>
          ))}
          {per100 && <th scope="col" data-column="per100">Per $100</th>}
          <th scope="col" data-column="join">Joined: payer → payee</th>
        </tr>
      </thead>
      <tbody>
        {sortRows(group.rows, sort.column, sort.ascending).map((row) => {
          const schedule = group.schedules.find((each) => each.id === row.schedule)
          const on = row.edges.some((edge) => edgeKey(edge) === selected)
          return (
            <tr key={row.key} data-selected={on ? '' : undefined}>
              <th scope="row" data-column="name">
                <span className="gov-flows__cell-name">
                  <KindMark type={row.type} />
                  <button type="button" className="gov-link-button" aria-pressed={on} onClick={(event) => onSelect(row, { keyboard: byKeyboard(event) })} aria-label={`${row.name}, ${formatDollars(row.amount, group.cents)}: show the evidence`}>{row.name}</button>
                  {row.id ? <HopButton name={row.name} onHop={() => onHop(row.id)} /> : <span className="gov-muted"> (not joined)</span>}
                </span>
                <span className="gov-money__tag">{row.printed.map((name) => `“${name}”`).join(', ')}{group.schedules.length > 1 ? ` · ${schedule.title}` : ''}</span>
                <span className="gov-money__tag gov-flows__cell-folded">{locator(row, schedule)} · {joins(row)}{per100 ? ` · ${formatPerHundred(perHundred(row.amount, group.total))} per $100` : ''}</span>
              </th>
              <td data-column="amount">
                <span className="gov-flows__num">{formatDollars(row.amount, group.cents)}</span>
                {row.edges.length > 1 && <span className="gov-money__tag">{row.edges.length} printed rows</span>}
              </td>
              <td data-column="locator">{locator(row, schedule)}</td>
              {per100 && <td data-column="per100">{formatPerHundred(perHundred(row.amount, group.total))}</td>}
              <td className="gov-flows__join" data-column="join">{joins(row)}</td>
            </tr>
          )
        })}
        <tr className="gov-budget__total">
          <th scope="row" data-column="name">Total <span className="gov-money__tag">{scopeLabel(group)}</span></th>
          <td className="gov-flows__num" data-column="amount">{formatDollars(group.total, group.cents)}</td>
          <td data-column="locator" />
          {per100 && <td data-column="per100">$100.00</td>}
          <td data-column="join" />
        </tr>
      </tbody>
    </table>
  )
}

// ── Comparing two years ─────────────────────────────────────────────────────────────────────────

const STATUS_LABELS = { grew: 'Grew', shrank: 'Shrank', unchanged: 'Unchanged', appeared: 'Later year only', disappeared: 'Earlier year only', 'not-collected': 'Not collected' }

/**
 * Two years row by row, in one stable order: each counterpart keeps its slot in both years, with
 * paired bars on one scale, the change, and a note wherever an identity differs between the years.
 * Choosing a year's amount shows its evidence; the arrow goes to the organization.
 */
export const CompareRows = ({ rows: every, aYear, bYear, onSelectNode, onPickEdge, focusNote, all = false, onToggleAll, selected, per100 = false, bases = null }) => {
  // Per $100: each year's amount as a share of that year's own total (`bases`), so two years of
  // different size compare by share; bars then use the per-$100 figures on one scale.
  const scaled = per100 && bases ? (side, amount) => perHundred(amount, bases[side]) ?? 0 : (side, amount) => amount
  const max = Math.max(1, ...every.flatMap((row) => [scaled('a', row.a?.amount ?? 0), scaled('b', row.b?.amount ?? 0)]))
  // The largest rows first, the rest on request: the order is the same either way, so no row moves.
  const limit = 12
  const rows = all || every.length <= limit + 1 ? every : every.slice(0, limit)
  const width = (amount) => `${Math.max(0, (amount / max) * 100)}%`
  const year = (row, side, label) => {
    const entry = row[side]
    const key = entry?.edges?.[0] ? edgeKey(entry.edges[0]) : null
    // A missing side is either a schedule held with no matched row for this counterpart, or a
    // schedule not collected at all: the two are never both read as "none".
    const uncollected = row.status === 'not-collected'
    const missing = uncollected ? 'schedule not collected' : 'not listed or not matched in the schedule'
    return (
      <button type="button" className="gov-flows__pair" disabled={!key} aria-pressed={key ? selected === key : undefined} onClick={() => key && onPickEdge(key)}
        aria-label={`${(row.a ?? row.b).name}, ${label}: ${entry ? formatDollars(entry.amount, entry.cents) : missing}${entry && per100 && bases ? `, ${formatPerHundred(perHundred(entry.amount, bases[side]))} per $100 of ${label}’s total` : ''}${key ? '. Show the evidence.' : ''}`}>
        <span className="gov-flows__pair-year">{label}</span>
        <span className="gov-flows__pair-track"><span className="gov-flows__pair-bar" data-year={side} style={{ width: width(scaled(side, entry?.amount ?? 0)) }} /></span>
        <span className="gov-flows__num" data-missing={entry ? undefined : uncollected ? 'not-collected' : 'none'}>{entry ? shownAmount(entry.amount, { per100: per100 && Boolean(bases), base: bases?.[side] }) : uncollected ? 'not collected' : 'not listed'}</span>
      </button>
    )
  }
  return (
    <div className="gov-flows__compare">
      {focusNote}
      <div className="gov-flows__compare-key" aria-hidden="true">
        <span><i className="gov-flows__key" data-year="a" />{aYear}</span>
        <span><i className="gov-flows__key" data-year="b" />{bYear}</span>
        <span className="gov-muted">{per100 && bases ? `Per $100 of each year’s own total (${formatCompact(bases.a)}; ${formatCompact(bases.b)}); ` : ''}One scale; rows keep their place in both years.</span>
      </div>
      <ol className="gov-flows__compare-rows">
        {rows.map((row) => {
          const shown = row.a ?? row.b
          const reorganized = row.reorganized?.length > 0
          return (
            <li key={row.key} className="gov-flows__compare-row">
              <div className="gov-flows__compare-name">
                <KindMark type={shown.type} />
                <span className="gov-flows__compare-label">{shown.name}</span>
                {shown.kind === 'grant' && <span className="gov-chip">Grant</span>}
                <span className="gov-chip" data-status={reorganized && !(row.a && row.b) ? 'reorganized' : row.status}>
                  {reorganized && !(row.a && row.b) ? 'Reorganized' : STATUS_LABELS[row.status]}
                </span>
                {shown.id && <HopButton name={shown.name} onHop={() => onSelectNode(shown.id)} />}
              </div>
              {year(row, 'a', aYear)}
              {year(row, 'b', bYear)}
              {row.change !== null && row.change !== 0 && <p className="gov-flows__change">{aYear} against {bYear}: {row.change > 0 ? '+' : '−'}{formatDollars(Math.abs(row.change), row.a?.cents || row.b?.cents)}{per100 && bases && row.a && row.b ? ` · ${formatPerHundred(perHundred(row.a.amount, bases.a))} against ${formatPerHundred(perHundred(row.b.amount, bases.b))} per $100` : ''}</p>}
              {row.identity && <p className="gov-flows__identity">Paid under a different ministry identity in {bYear}: <strong>{row.identity.name}</strong> (printed {row.identity.printed.map((name) => `“${name}”`).join(', ') || 'as above'}). The atlas’s lineage joins the two as a rename; they are shown side by side, not merged.</p>}
              {reorganized && !row.identity && <p className="gov-flows__identity">Reorganized: in {row.a ? bYear : aYear} the lineage leads to {row.reorganized.join(', ')}. A split or merger is not paired, so this is not read as {row.a ? 'a new payment' : 'a cut'}.</p>}
            </li>
          )
        })}
      </ol>
      {every.length > limit + 1 && onToggleAll && (
        <button type="button" className="gov-flows__more" aria-expanded={all} onClick={(event) => { if (all) holdScrollFrom(event); onToggleAll() }}>{all ? `Show the largest ${limit}` : `Show all ${every.length} rows`}</button>
      )}
    </div>
  )
}

// ── Organization accounts ───────────────────────────────────────────────────────────────────────

const UNIT_DIVISOR = { dollars: 1, thousands: 1000, millions: 1000000 }

const lineKey = (side, at) => `${side === 'revenue' ? 'rev' : 'exp'}:${at}`
const lineLabel = (line, side) => `${line.label}: ${formatDollars(line.amount)}, ${side === 'revenue' ? 'revenue recognized' : 'expense recorded'}${line.amount > 0 ? '' : ', not drawn'}. Show the evidence.`

/** One stack of a statement: its lines as rows, each drawn to its segment of the stack by a ribbon. */
const AccountsStack = ({ side, title, lines, total, year, scale, strip, selected, active, setActive, roving, onPick, per100 = false }) => {
  const listRef = useRef(null)
  const headingId = useId()
  const keyed = useMemo(() => lines.map((line, at) => ({ ...line, key: lineKey(side, at) })), [lines, side])
  const drawn = useMemo(() => keyed.filter((line) => line.amount > 0), [keyed])
  const slots = useSlots(listRef, drawn, true, strip)
  const flow = slots.length ? layoutRibbons({ slots, side: 'out', width: strip, scale, align: 'top', node: 14 }) : null
  const choose = (line, event) => { roving.setFocusKey(line.key); onPick(line.key, { keyboard: byKeyboard(event) }) }
  const paint = (line) => ({ 'data-category': side === 'revenue' ? line.category : 'expense' })
  return (
    <section className="gov-flows__stack" data-stack={side} aria-labelledby={headingId}>
      <h3 className="gov-flows__subheading" id={headingId}>{title} <span className="gov-muted">· {formatDollars(total.amount)} printed total</span></h3>
      <div className="gov-flows__figure" data-ribbons="" data-side="out" style={{ '--strip': `${strip}px` }}>
        <RibbonStrip
          segmented flow={flow} strip={strip} items={drawn} paint={paint} active={active} isSelected={(line) => selected === line.key}
          onEnter={setActive} onLeave={() => setActive(null)} onChoose={(line) => choose(line)}
        />
        <ol className="gov-flows__rows" ref={listRef} aria-label={`${title}, ${year}: lines of the statement, not organizations`}>
          {keyed.map((line) => {
            const on = selected === line.key
            const size = line.amount > 0 ? line.amount * scale : 0
            return (
              <li
                key={line.key} className="gov-flows__row" data-row="" data-slot={line.amount > 0 ? line.key : undefined}
                data-category={side === 'revenue' ? line.category : 'expense'}
                data-selected={on ? '' : undefined} data-on={active === line.key ? '' : undefined}
                style={{ minHeight: `${Math.max(40, Math.ceil(size) + 8)}px` }}
                onPointerEnter={() => setActive(line.key)} onPointerLeave={() => setActive(null)}
              >
                <button
                  type="button" className="gov-flows__row-main" data-row-main={line.key} tabIndex={roving.current === line.key ? 0 : -1} aria-pressed={on}
                  aria-label={lineLabel(line, side)}
                  onClick={(event) => choose(line, event)} onFocus={() => { setActive(line.key); roving.setFocusKey(line.key) }} onBlur={() => setActive(null)}
                >
                  <i className="gov-flows__line-mark" aria-hidden="true" />
                  <span className="gov-flows__row-text">
                    <span className="gov-flows__row-name">{line.label}</span>
                    <span className="gov-flows__row-meta">
                      <strong className="gov-flows__num">{shownAmount(line.amount, { per100, base: total.amount })}</strong>
                      <span className="gov-flows__row-kind"> · {side === 'revenue' ? CATEGORY_LABELS[line.category] ?? line.category : 'expense line'}{line.amount > 0 ? '' : ' · not drawn: not positive as printed'}</span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/**
 * A statement of operations on a wide screen, in the flow's pattern: the lines are rows, each drawn
 * by a ribbon to its segment of a stacked column. Two stacks, never joined: revenue recognized
 * (segments by revenue category) and expense recorded (the statement's own lines), at one money
 * scale so their heights compare; no ribbon runs from one to the other, and their totals and the
 * surplus or deficit are stated in words, not drawn as a balance. The rows are accounting
 * categories, not organizations: square marks and no arrow.
 */
export const AccountsFlow = ({ breakdown, selected, onPick, per100 = false }) => {
  const [ref, width] = useWidth()
  const [active, setActive] = useState(null)
  const sides = [['revenue', 'Revenue recognized', breakdown.revenue, breakdown.revenueTotal], ['expense', 'Expense recorded', breakdown.expense, breakdown.expenseTotal]]
  const keys = sides.flatMap(([side, , lines]) => lines.map((_, at) => lineKey(side, at)))
  const roving = useRoving(keys, selected)
  // Side by side where both fit, one above the other otherwise; either way two separate figures.
  const split = width >= 760
  const half = split ? (width - 32) / 2 : width
  const strip = Math.round(Math.max(90, Math.min(split ? 150 : 220, half * 0.3)))
  const count = Math.max(...sides.map(([, , lines]) => lines.filter((line) => line.amount > 0).length))
  const { scale } = layoutStacks({ revenue: breakdown.revenue, expense: breakdown.expense, columnHeight: hubHeightFor(count, { per: 34, max: 380 }), top: 0 })
  const thin = sides.some(([, , lines]) => lines.some((line) => line.amount > 0 && line.amount * scale < 2))
  return (
    <div className="gov-flows__accounts-flow" ref={ref} data-split={split ? '' : undefined} onKeyDown={roving.onKeyDown}>
      <p className="gov-flows__scale-note">Two separate stacks at one scale, so their heights compare; no revenue line is tied to an expense line. Each row is a line of the statement, an accounting category, not an organization.</p>
      {width > 0 && (
        <div className="gov-flows__stacks">
          {sides.map(([side, title, lines, total]) => (
            <AccountsStack key={side} side={side} title={title} lines={lines} total={total} year={breakdown.year} scale={scale} strip={strip}
              selected={selected} active={active} setActive={setActive} roving={roving} onPick={onPick} per100={per100} />
          ))}
        </div>
      )}
      {thin && <ThinNote />}
    </div>
  )
}

/**
 * The statement's lines as two ranked lists, for a phone: each line a row with its amount and a bar
 * at one scale for both sides. Square marks and no arrow: these are categories, not organizations.
 */
export const AccountsRows = ({ breakdown, selected, onPick, per100 = false }) => {
  const max = Math.max(1, ...[...breakdown.revenue, ...breakdown.expense].map((line) => line.amount))
  const keys = [...breakdown.revenue.map((_, at) => `rev:${at}`), ...breakdown.expense.map((_, at) => `exp:${at}`)]
  const roving = useRoving(keys, selected)
  return (
    <div className="gov-flows__accounts-rows" onKeyDown={roving.onKeyDown}>
      {[['revenue', 'Revenue recognized', breakdown.revenue, breakdown.revenueTotal], ['expense', 'Expense recorded', breakdown.expense, breakdown.expenseTotal]].map(([side, title, lines, total]) => (
        <section key={side} className="gov-flows__accounts-side" aria-label={`${title}, ${breakdown.year}`}>
          <h3 className="gov-flows__subheading">{title} <span className="gov-muted">· {formatCompact(total.amount)} printed total</span></h3>
          <ol className="gov-flows__rows">
            {lines.map((line, at) => {
              const key = `${side === 'revenue' ? 'rev' : 'exp'}:${at}`
              return (
                <li key={key} className="gov-flows__row" data-row="" data-category={side === 'revenue' ? line.category : 'expense'} data-selected={selected === key ? '' : undefined}>
                  <button type="button" className="gov-flows__row-main" data-row-main={key} tabIndex={roving.current === key ? 0 : -1} aria-pressed={selected === key}
                    onClick={(event) => { roving.setFocusKey(key); onPick(key, { keyboard: byKeyboard(event) }) }}
                    aria-label={`${line.label}: ${formatDollars(line.amount)}, ${side === 'revenue' ? 'revenue recognized' : 'expense recorded'}. Show the evidence.`}>
                    <i className="gov-flows__line-mark" aria-hidden="true" />
                    <span className="gov-flows__row-text">
                      <span className="gov-flows__row-name">{line.label}</span>
                      <span className="gov-flows__row-meta"><strong className="gov-flows__num">{shownAmount(line.amount, { per100, base: total.amount })}</strong>{side === 'revenue' && <span className="gov-flows__row-kind"> · {CATEGORY_LABELS[line.category] ?? line.category}</span>}</span>
                      <span className="gov-flows__row-track" aria-hidden="true"><span className="gov-flows__row-bar" style={{ width: `${Math.max(0.6, (Math.max(0, line.amount) / max) * 100)}%` }} /></span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}

/** The statement's lines as tables, in dollars, with the printed unit said. */
export const AccountsTables = ({ breakdown, selected, onPick, per100 = false }) => {
  const divisor = UNIT_DIVISOR[breakdown.unit] ?? 1
  const printed = (amount) => (amount / divisor).toLocaleString('en-CA')
  const rows = (side, lines, total) => lines.map((line, at) => {
    const key = `${side === 'revenue' ? 'rev' : 'exp'}:${at}`
    return (
      <tr key={key} data-selected={selected === key ? '' : undefined}>
        <th scope="row">{side === 'revenue' && <i className={`gov-money__swatch gov-money__seg--${line.category}`} />} {line.label}{side === 'revenue' && <span className="gov-money__tag">{CATEGORY_LABELS[line.category] ?? line.category}</span>}</th>
        <td><button type="button" className="gov-link-button gov-flows__num" onClick={(event) => onPick(key, { keyboard: byKeyboard(event) })}>{formatDollars(line.amount)}</button></td>
        <td className="gov-muted" data-column="printed">{printed(line.amount)}</td>
        {per100 && <td data-column="per100">{formatPerHundred(perHundred(line.amount, total.amount))}</td>}
      </tr>
    )
  })
  const unit = breakdown.unit === 'thousands' ? '$ thousands' : breakdown.unit === 'millions' ? '$ millions' : '$'
  return (
    <div className="gov-flows__accounts-tables">
      {[['revenue', 'Revenue recognized', breakdown.revenue, breakdown.revenueTotal], ['expense', 'Expense recorded', breakdown.expense, breakdown.expenseTotal]].map(([side, title, lines, total]) => (
        <table key={side} className="gov-money__table gov-flows__table">
          <caption className="gov-flows__caption-row">{title} (accrual), {breakdown.year}</caption>
          <thead><tr><th scope="col">Line as printed</th><th scope="col">Dollars</th><th scope="col" data-column="printed">As printed, {unit}</th>{per100 && <th scope="col" data-column="per100">Per $100</th>}</tr></thead>
          <tbody>
            {rows(side, lines, total)}
            <tr className="gov-budget__total"><th scope="row">{/^\(total/.test(total.label) ? `Total ${side}` : total.label} <span className="gov-money__tag">printed total of this statement</span></th><td className="gov-flows__num">{formatDollars(total.amount)}</td><td className="gov-muted" data-column="printed">{printed(total.amount)}</td>{per100 && <td data-column="per100">$100.00</td>}</tr>
            {side === 'expense' && breakdown.surplus && <tr className="gov-budget__total"><th scope="row">{breakdown.surplus.label}</th><td className="gov-flows__num">{formatDollars(breakdown.surplus.amount)}</td><td className="gov-muted" data-column="printed">{printed(breakdown.surplus.amount)}</td>{per100 && <td data-column="per100">—</td>}</tr>}
          </tbody>
        </table>
      ))}
    </div>
  )
}

// ── The organization ────────────────────────────────────────────────────────────────────────────

/** The organization's mark where the site holds one, by the gallery's own resolution; nothing otherwise. */
export const useLogo = (id, theme) => {
  const [logo, setLogo] = useState(null)
  useEffect(() => {
    let live = true
    setLogo(null)
    if (!id) return undefined
    import('../gallery/galleryLogos.js')
      .then(({ logosFor }) => { if (live) setLogo(logosFor(id, theme, 1)) }, () => {})
    return () => { live = false }
  }, [id, theme])
  return logo
}

/** A logo tile, linked to its page in Logos. */
export const Mark = ({ logo, className = '' }) => {
  const entry = logo?.entries?.[0]
  if (!entry) return null
  return (
    <SiteLink className={`gov-flows__logo ${className}`} to={{ view: 'gallery', logos: entry.collection, mark: entry.id }} aria-label={`${entry.label} in Logos`}>
      <span className="gallery__art gov-logos__art" data-ground={entry.ground} data-image={entry.image || undefined}
        // Built by the gallery's own renderers; every value is escaped where written.
        dangerouslySetInnerHTML={{ __html: entry.html }} />
    </SiteLink>
  )
}
