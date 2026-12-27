// Exercise the actual lazy view with Vite's JSX/CSS handling, without needing the unrelated
// macOS font and vendor build pipelines used by the full publication site.
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { POLICE_RECORDS, POLICE_EVENTS, POLICE_FAMILIES, POLICE_SOURCES } from '../src/police/catalogue.js'
import { datesInText } from '../src/site/dates.js'

const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }[char]))
const records = new Map(POLICE_RECORDS.map((record) => [record.id, record]))
const sources = new Map(POLICE_SOURCES.map((source) => [source.id, source]))
const eventHref = (id) => `?view=police&police-mode=history&police-event=${encodeURIComponent(id)}`
const serviceHref = (id) => `?view=police&police=${encodeURIComponent(id)}`
const hasLink = (html, href) => html.includes(`href="${escapeHtml(href)}"`)
const eventCards = (html) => {
  const cards = [...html.matchAll(/<article\b[^>]*data-event-id="([^"]+)"[^>]*>[\s\S]*?<\/article>/g)]
  assert.equal(new Set(cards.map((match) => match[1])).size, cards.length, 'A transition must appear only once in a list')
  return new Map(cards.map((match) => [match[1], match[0]]))
}
const cardDate = (html) => {
  const match = html.match(/<time\b[^>]*datetime="([^"]+)"[^>]*>([^<]+)<\/time>/i)
  assert.ok(match, 'An event must expose its source date in a time element')
  return { date: match[1], label: match[2] }
}
const exportsDisabled = (html) => {
  for (const label of ['Download CSV', 'Download JSON']) {
    assert.ok(new RegExp(`<button\\b[^>]*disabled[^>]*>${label}<\\/button>`).test(html), `${label} must be disabled when no event is displayed`)
  }
}

const server = await createServer({
  configFile: false, plugins: [react()],
  server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] }
})
const previousLocation = Object.getOwnPropertyDescriptor(globalThis, 'location')
try {
  const { PoliceView } = await server.ssrLoadModule('/src/police/PoliceView.jsx')
  const { HistoryGuide } = await server.ssrLoadModule('/src/police/PoliceHistory.jsx')
  const render = (query) => {
    const url = new URL(`https://example.invalid/PofBC/?view=police&${query}`)
    Object.defineProperty(globalThis, 'location', { configurable: true, value: { href: url.href, search: url.search } })
    return renderToStaticMarkup(createElement(PoliceView))
  }
  const servicePages = new Map()
  for (const record of POLICE_RECORDS) {
    const html = render(`police=${encodeURIComponent(record.id)}`)
    assert.ok(html.includes('id="police-detail-title"'), record.id)
    assert.ok(!html.includes('Service not found'), record.id)
    assert.ok(html.includes('Sources'), record.id)
    servicePages.set(record.id, html)
  }
  assert.equal((render('police-category=municipal').match(/class="police__record"/g) ?? []).length, 12)
  assert.equal((render('').match(/class="police__record"/g) ?? []).length, 36)
  assert.ok(render('police=unknown').includes('Service not found'))
  assert.ok(render('police-query=zzzznonexistent').includes('No services match'))
  assert.ok(render('police=stlatlimx-tribal-police').includes('00017'))
  assert.ok(render('police=surrey-police').includes('2027'))
  assert.ok(render('police=rcmp-fort-nelson').includes('police=rcmp-northern-rockies'))
  assert.ok(render('police=sub-independent-investigations-office').includes('logos=collected-sub-independent-investigations-office'))

  assert.match(render('police-art=vector'), /7 entries/)
  assert.match(servicePages.get('abbotsford-police'), /Download SVG/)
  // The shared Select only renders its options when opened. Check the actual selected
  // filter and the badge in the record, independently of the menu contents.
  const heraldry = render('police-art=heraldry')
  assert.match(heraldry, /Heraldry only/)
  assert.match(heraldry, /data-record="delta-police"/)
  assert.match(servicePages.get('delta-police'), /Heraldic badge · reconstructed SVG/)
  assert.doesNotMatch(render(''), /Directory coverage/)
  assert.match(render('police-mode=history'), /id="police-tab-history"[^>]*aria-selected="true"/)
  assert.match(servicePages.get('vancouver-police'), /mark=vancouver-police-department-2018/)
  assert.match(servicePages.get('rcmp-hope'), /Shared RCMP identity/)
  assert.ok(hasLink(render('police-mode=map&area=m-119'), serviceHref('surrey-police')))
  assert.ok(hasLink(render('police-mode=map&area=r-08117'), serviceHref('stlatlimx-tribal-police')))
  assert.match(render('police-mode=map&area=m-107'), /No service link has been confirmed/)
  assert.match(render('police-mode=map&area=invalid'), /Unknown area/)
  assert.match(render('police-mode=map&area=m-145'), /Municipal source/)

  // Every deep link must expose that transition's evidence and participants, independently
  // of the list's pagination. Shared events must also be visible from each participant page.
  const statusLabels = { completed: 'Recorded change', proposed: 'Proposal / review', planned: 'Planned', 'not-adopted': 'Not adopted' }
  const eventPages = new Map()
  let participantVisits = 0
  for (const event of POLICE_EVENTS) {
    const html = render(`police-mode=history&police-event=${encodeURIComponent(event.id)}`)
    assert.ok(html.includes('id="police-history-heading"'), event.id)
    assert.ok(!html.includes('Transition not found'), event.id)
    const cards = eventCards(html)
    assert.deepEqual([...cards.keys()], [event.id], `${event.id}: a permalink must show one shared transition`)
    const card = cards.get(event.id)
    assert.ok(card.includes(escapeHtml(event.title)), `${event.id}: title`)
    assert.ok(card.includes(escapeHtml(event.area)), `${event.id}: affected area`)
    assert.ok(card.includes(escapeHtml(datesInText(event.summary))), `${event.id}: explanation`)
    assert.equal(cardDate(card).date, event.date, `${event.id}: date precision must not be invented`)
    assert.ok(statusLabels[event.status], `${event.id}: review the visible status contract for ${event.status}`)
    assert.ok(card.includes(`data-status="${event.status}">${statusLabels[event.status]}</span>`), `${event.id}: visible status`)
    if (event.status !== 'completed') {
      assert.ok(!card.includes('data-status="completed"'), `${event.id}: not a recorded completion`)
      assert.ok(!card.includes('aria-label="changed to"'), `${event.id}: must not depict a completed transfer`)
    }
    assert.ok(event.sourceIds.length > 0, `${event.id}: evidence required`)
    for (const sourceId of event.sourceIds) {
      const source = sources.get(sourceId)
      assert.ok(source, `${event.id}: unresolved evidence ${sourceId}`)
      assert.ok(hasLink(card, source.url), `${event.id}: missing source link ${sourceId}`)
      assert.ok(card.includes(escapeHtml(source.title)), `${event.id}: missing source title ${sourceId}`)
    }
    for (const participant of event.participants) {
      assert.ok(records.has(participant.id), `${event.id}: unknown participant ${participant.id}`)
      assert.ok(hasLink(card, serviceHref(participant.id)), `${event.id}: missing participant navigation ${participant.id}`)
      assert.ok(card.includes(escapeHtml(participant.label ?? records.get(participant.id).name)), `${event.id}: missing participant name ${participant.id}`)
      const detail = servicePages.get(participant.id)
      const shared = eventCards(detail).get(event.id)
      assert.ok(shared, `${participant.id}: shared transition ${event.id} is missing`)
      assert.equal(cardDate(shared).date, event.date, `${participant.id}: shared transition date differs`)
      assert.ok(hasLink(detail, eventHref(event.id)), `${participant.id}: shared transition has no permalink`)
      participantVisits += 1
    }
    eventPages.set(event.id, html)
  }

  // These examples exercise three distinct source precisions without deriving the expected
  // display through the UI's own formatter: no January 1 or first-of-month dates are invented.
  for (const [id, expected] of [
    ['bc-colonial-police-origins-1858', { date: '1858', label: '1858' }],
    ['ocabc-incorporation-1999', { date: '1999-03', label: 'March 1999' }],
    ['transit-police-operational-transfer-2005', { date: '2005-12-04', label: '4 December 2005' }]
  ]) assert.deepEqual(cardDate(eventCards(eventPages.get(id)).get(id)), expected, `${id}: human-readable source precision`)

  // Every connected history must identify itself and contain only its own events. Small
  // families are fully visible; larger ones need an explicit way to reveal the remaining events.
  for (const family of POLICE_FAMILIES) {
    const html = render(`police-mode=history&police-family=${encodeURIComponent(family.id)}`)
    assert.ok(new RegExp(`<h3\\b[^>]*>${escapeHtml(family.title).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}<\\/h3>`).test(html), `${family.id}: connected-history heading`)
    const shown = [...eventCards(html).keys()]
    assert.ok(shown.length > 0, `${family.id}: empty connected history`)
    assert.ok(shown.every((id) => family.eventIds.includes(id)), `${family.id}: contains an unrelated transition`)
    assert.ok(html.includes(`>${family.eventIds.length} ${family.eventIds.length === 1 ? 'event' : 'events'}</p>`), `${family.id}: result count`)
    if (shown.length === family.eventIds.length) assert.deepEqual(new Set(shown), new Set(family.eventIds), family.id)
    else assert.match(html, /Show \d+ more events/, `${family.id}: undisplayed events need pagination`)
  }

  const history = render('police-mode=history')
  assert.ok(history.includes('Connected police history'))
  // How the dates read is behind the "i" beside the heading, built when it is opened.
  assert.match(history, /<button[^>]*aria-haspopup="dialog"[^>]*aria-label="How to read the connections"/)
  assert.ok(renderToStaticMarkup(createElement(HistoryGuide, { gaps: [] })).includes('Year-only and month-only dates retain their source'))
  assert.match(history, /Show \d+ more events/)
  const initialEvents = [...eventCards(history).keys()]
  assert.ok(initialEvents.length > 0 && initialEvents.length < POLICE_EVENTS.length)
  const invalidFilters = render('police-mode=history&police-family=unknown&police-change=unknown&police-status=unknown')
  assert.deepEqual([...eventCards(invalidFilters).keys()], initialEvents, 'Unknown filter values must fall back to a usable history list')
  for (const status of ['proposed', 'planned', 'not-adopted']) {
    const html = render(`police-mode=history&police-status=${status}`)
    assert.deepEqual(new Set(eventCards(html).keys()), new Set(POLICE_EVENTS.filter((event) => event.status === status).map((event) => event.id)), `${status}: status filtering`)
  }
  const amalgamations = render('police-mode=history&police-change=amalgamation')
  assert.deepEqual(new Set(eventCards(amalgamations).keys()), new Set(POLICE_EVENTS.filter((event) => event.type === 'amalgamation').map((event) => event.id)), 'Amalgamation filter')
  for (const query of ['police-query=zzzznonexistent', 'police-family=transit&police-change=split']) {
    const html = render(`police-mode=history&${query}`)
    assert.ok(html.includes('No transitions match these filters'), query)
    assert.equal(eventCards(html).size, 0, query)
    exportsDisabled(html)
  }
  const missing = render('police-mode=history&police-event=unknown')
  assert.ok(missing.includes('Transition not found'))
  assert.equal(eventCards(missing).size, 0)
  assert.ok(missing.includes('role="status">0 events</p>'), 'An unresolved event address must not report unrelated results')
  exportsDisabled(missing)
  const focused = render('police-mode=history&police-event=ocabc-incorporation-1999&police-family=transit&police-status=planned&police-query=zzzznonexistent')
  assert.deepEqual([...eventCards(focused).keys()], ['ocabc-incorporation-1999'], 'An event permalink remains reviewable despite unrelated list filters')

  delete globalThis.location
  assert.ok(renderToStaticMarkup(createElement(PoliceView)).includes('Police in British Columbia'))
  console.log(`Police view rendered all ${POLICE_RECORDS.length} records, ${POLICE_EVENTS.length} event permalinks and ${POLICE_FAMILIES.length} connected histories; ${participantVisits} participant-page connections, evidence, date precision, statuses, filters, referrals and empty states passed.`)
} finally {
  if (previousLocation) Object.defineProperty(globalThis, 'location', previousLocation)
  else delete globalThis.location
  await server.close()
}
