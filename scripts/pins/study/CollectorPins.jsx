import { datesInText } from '../../../src/site/dates.js'
import { lazy, Suspense, useEffect, useState } from 'react'
import { Disclosure } from '../../../src/site/Disclosure.jsx'
import { dimensions, SizeDrawing, SizePanel, OutlineStats } from './Physical.jsx'
import { searchFor, SiteLink, useNavigate } from '../../../src/site/navigation.jsx'
import { objectPlace, reviewStatus, searchWords } from '../../../src/pins/photoRecords.js'
import { linksFor } from '../../../src/pins/objectLinks.js'
import './pins.css'

const ModelView = lazy(() => import('./ModelView.jsx'))
const portable = globalThis.pinArchive
const base = import.meta.env.BASE_URL + 'pins/'
const url = (file) => (portable ? portable.files[file] : base + file)
const vector = (id) => 'svg/' + id + '.svg'
const model = (id) => 'models/' + id + '.glb'
const readId = () => location.hash.slice(1)
const itemHref = (id) => (portable ? '#' + id : searchFor(objectPlace(id)))
const groups = ['Public services', 'Provincial marks & events', 'Campaigns', 'Places & travel', '1989 display']
const modes = ['Vector', 'Outline', 'Overlay', 'Edges', 'Size', '3D']
const percentage = (n) => (n == null ? '—' : n + '%')

function FileLink({ file, children }) {
  return (
    <a className="pin-file" download={file.split('/').pop()} href={url(file)}>
      {children}
    </a>
  )
}

function Maker({ data, item }) {
  const [blend, setBlend] = useState(50)
  const [n, setN] = useState(item.imprint === 62 ? 44 : item.imprint)
  const match = data.imprints.matches.find((x) => x.frame === n)
  return (
    <div className="pin-block">
      <h3>Printer’s mark</h3>
      <p>Compare the Williston Lake stamp with the other Vernon imprints.</p>
      <div className="pin-tools">
        {[
          [44, 'Quesnel'],
          [28, 'Mackenzie']
        ].map(([id, name]) => (
          <button key={id} aria-pressed={id === n} onClick={() => setN(id)}>
            {name}
          </button>
        ))}
      </div>
      <div className="pin-stamp">
        <img src={url(data.stamps[62])} alt="Williston Lake stamp" />
        <img src={url(data.stamps[n])} alt="Aligned stamp" style={{ opacity: blend / 100 }} />
      </div>
      <input aria-label="Stamp opacity" type="range" value={blend} onChange={(e) => setBlend(+e.target.value)} />
      <div className="pin-split">
        <span>Williston Lake</span>
        <span>Frame {n}</span>
      </div>
      <p>
        Local contrast correlation after alignment is {match.overall.toFixed(3)}. The emblem alone scores{' '}
        {match.emblem.toFixed(3)}. This measures visual agreement. It cannot identify the maker of the clasp.
      </p>
    </div>
  )
}

// The live record receives its order and return action from the shelf that
// opened it. Only the self-contained export maintains its own list and history.
export function PhotoStudy({ data, item, shelf, onExit, backLabel, onOpen, start, embedded = false, inViewer = false }) {
  const navigate = useNavigate()
  const go = (id, event, mode) => {
    if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return
    event?.preventDefault()
    if (shelf.list.some(o => o.id === id)) return onOpen(id, mode)
    navigate(objectPlace(id))
  }
  return (
    <section className="pin-archive" aria-label={item.title}>
      <Study key={item.id} data={data} item={item} go={go} onClose={onExit} start={start}
        sequence={shelf.list} backLabel={backLabel} embedded={embedded} inViewer={inViewer} />
    </section>
  )
}

function Study({ data, item, go, onClose, start, sequence, backLabel = 'Collection', embedded, inViewer }) {
  const [mode, setMode] = useState(
    modes.includes(start) || (start === 'Comparisons' && item.comparisons.length) || (start === 'Back' && item.back) ||
      (start === 'Detail' && item.detail) || (start === 'Display' && item.board) ? start : 'Vector'
  )
  const [edition, setEdition] = useState(0)
  const study = mode === 'Comparisons' && item.comparisons[edition]
  const [rim, setRim] = useState(100)
  const [width, setWidth] = useState(item.size)
  const outline = mode === 'Outline',
    sizing = mode === 'Size'
  const series = data.series.find((s) => s.name === item.series)
  const sources = item.sources.map((k) => data.sources[k])
  const construction = sources.filter((s) => s.role === 'construction')
  const recordSources = sources.filter((s) => s.role !== 'construction')
  const [alpha, setAlpha] = useState(50)
  const [candidate, setCandidate] = useState(-1)
  const [photo, setPhoto] = useState(0)
  const [zoom, setZoom] = useState(1)
  const view = item.views[photo]
  const comp = view.tests[candidate]
  const overlay = mode === 'Overlay',
    edges = mode === 'Edges',
    modelled = mode === '3D'
  const info = overlay && comp ? comp : view
  const index = sequence.findIndex(o => o.id === item.id)
  const picture =
    mode === 'Back' ? item.back : mode === 'Detail' ? item.detail : mode === 'Display' ? data.boardPhoto : null
  const tabs = [
    // In the pins' viewer the drawing and the model are looks of their own, beside this one.
    ...modes.filter(name => inViewer ? !['Vector', '3D'].includes(name)
      : !embedded || (name !== 'Vector' && (name !== 'Overlay' || item.views.some(v => v.tests.length)))),
    ...(item.comparisons.length ? ['Comparisons'] : []),
    ...(item.back ? ['Back'] : []),
    ...(item.detail ? ['Detail'] : []),
    ...(item.board ? ['Display'] : [])
  ]
  function select(tab) {
    const work = document.querySelector('.pin-work')
    if (work && work.getBoundingClientRect().top < -10) work.scrollIntoView({ block: 'start' })
    setMode(tab)
    setZoom(1)
  }
  useEffect(() => {
    if (!portable) return
    window.scrollTo(0, 0)
    const onKey = (e) => {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const connections = embedded ? [] : linksFor(item.id)
  const related = data.items.filter(
    (o) =>
      !(series && series.members[o.id]) &&
      (item.related.includes(o.id) || (item.board && o.board && item.id !== o.id))
  )
  return (
    <article className="pin-study">
      {!embedded && <nav className="pin-tools pin-nav">
        <button data-initial-focus onClick={onClose}>← {backLabel}</button>
        {sequence.length > 1 && <>
          <span>{index + 1} of {sequence.length}</span>
          <button disabled={!index} onClick={() => go(sequence[index - 1].id, null, mode)}>Previous</button>
          <button disabled={index === sequence.length - 1} onClick={() => go(sequence[index + 1].id, null, mode)}>Next</button>
        </>}
      </nav>}
      <div className="pin-columns">
        <section className="pin-work">
          <div className="pin-tools" aria-label="Views">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => select(tab)} aria-pressed={mode === tab}>
                {tab}
              </button>
            ))}
          </div>
          <div className={'pin-stage' + (edges ? ' pin-ink' : '')}>
            {modelled ? (
              <Suspense fallback={<p role="status">Loading 3D…</p>}>
                <ModelView url={url(model(item.id))} title={item.title} ratio={width / item.size} />
              </Suspense>
            ) : sizing ? (
              <SizeDrawing item={item} width={width} art={url(vector(item.id))} />
            ) : (
              <div className="pin-zoom" style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}>
                {picture ? (
                  <img src={url(picture)} alt={item.title + ' • ' + mode} />
                ) : outline ? (
                  <>
                    <img src={url(view.outline.photo)} alt="Padded photograph" />
                    <img src={url(view.outline.overlay)} alt="Perimeter evidence" style={{ opacity: rim / 100 }} />
                  </>
                ) : edges ? (
                  <img src={url('checks/' + view.name + '.png')} alt="Edge correspondence" />
                ) : (
                  <>
                    {overlay && <img src={url('photos/' + view.name + '.jpg')} alt="Registered photograph" />}
                    <img
                      style={{ opacity: overlay ? alpha / 100 : 1 }}
                      className={!overlay ? 'pin-shadow' : ''}
                      src={url(study ? study.file : overlay && comp ? comp.file : vector(item.id))}
                      alt={study ? study.title : item.title}
                    />
                  </>
                )}
              </div>
            )}
          </div>
          {sizing && (
            <SizePanel
              item={item}
              width={width}
              setWidth={setWidth}
              vector={url(vector(item.id))}
              model={url(model(item.id))}
              on3D={inViewer ? null : () => select('3D')}
            />
          )}
          {!modelled && !sizing && (
            <div className="pin-tools pin-zoom-tools">
              {[1, 2, 3].map((n) => (
                <button key={n} aria-pressed={zoom === n} onClick={() => setZoom(n)}>
                  {n}×
                </button>
              ))}
              <span>
                {picture
                  ? mode +
                    ' · frame ' +
                    (mode === 'Display' ? 13 : mode === 'Back' ? item.backRef[0] : item.detailRef[0])
                  : overlay || edges || outline
                    ? 'Frame ' + view.ref[0] + ' · ' + view.width + ' × ' + view.height + ' px'
                    : study
                      ? 'Listing study · SVG'
                      : 'Outlined SVG'}
              </span>
            </div>
          )}
          {study && (
            <div className="pin-block">
              <div className="pin-eyebrow">Additional variants from public listings</div>
              <div className="pin-variants">
                <div className="pin-tools">
                  {item.comparisons.map((other, i) => (
                    <button
                      key={other.id}
                      aria-pressed={edition === i}
                      onClick={() => {
                        setEdition(i)
                        setZoom(1)
                      }}
                    >
                      <img src={url(other.file)} alt="" />
                      {other.title}
                    </button>
                  ))}
                </div>
              </div>
              <p>
                {datesInText(study.note)} This flat drawing interprets the listing photo. It has no verified physical scale.
              </p>
              <div className="pin-tools">
                <FileLink file={study.file}>Comparison SVG ↓</FileLink>
                <a href={study.url} target="_blank" rel="noreferrer">
                  Listing ↗
                </a>
                <button onClick={() => select(embedded ? 'Outline' : 'Vector')}>Return to original</button>
              </div>
            </div>
          )}
          {(overlay || edges || outline) && (
            <>
              {item.views.length > 1 && (
                <div className="pin-tools">
                  {item.views.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setPhoto(i)
                        setCandidate(-1)
                      }}
                      aria-pressed={photo === i}
                    >
                      Photo {v.ref[0]}
                    </button>
                  ))}
                </div>
              )}
              {outline ? (
                <OutlineStats item={item} url={url} view={view} opacity={rim} onOpacity={setRim} />
              ) : (
                <>
                  {overlay && (
                    <>
                      {view.tests.length > 0 && (
                        <label className="pin-field">
                          Drawing to compare
                          <select value={candidate} onChange={(e) => setCandidate(+e.target.value)}>
                            <option value={-1}>This reconstruction</option>
                            {view.tests.map((v, i) => (
                              <option key={v.file} value={i}>
                                {v.name}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                      <input
                        type="range"
                        aria-label="Vector opacity"
                        value={alpha}
                        onChange={(e) => setAlpha(+e.target.value)}
                      />
                      <div className="pin-split">
                        <span>Photograph</span>
                        <b>{alpha}% vector</b>
                        <span>Drawing</span>
                      </div>
                    </>
                  )}
                  {edges && (
                    <div className="pin-legend">
                      <span>Close edges</span>
                      <span>Drawing only</span>
                      <span>Photo only</span>
                    </div>
                  )}
                  {view.width < 40 ? (
                    <p>Too little of the design is visible for a reliable numerical comparison.</p>
                  ) : (
                    <div className="pin-summary">
                      <b>{percentage(info.supported)}</b> of drawing edges have a nearby photo edge.{' '}
                      <b>{percentage(info.covered)}</b> of photo edges have a nearby drawing edge. Tolerance{' '}
                      {view.tolerance} px.
                    </div>
                  )}
                  <Disclosure summary="How to read this comparison">
                    <p>
                      The photograph is aligned to the drawing using its bounds, angle or four corners. The check
                      uses colour contrast along edges inside the silhouette, excluding the outer margin. The
                      tolerance is 1.5% of the shorter side with a 1.5 px minimum. Glare, fabric and small images
                      can produce coincidental matches. These figures cannot certify a reproduction.
                    </p>
                    {view.tests.length > 0 && (
                      <p>
                        Use Overlay to compare the original drawing with a related design or an alternative mark
                        fitted to the same photograph. The edge map always shows the reconstruction.
                      </p>
                    )}
                  </Disclosure>
                </>
              )}
            </>
          )}
          {modelled && (
            <p>
              {dimensions(item, width)} · {width === item.size ? item.scale : 'Size study'} ·{' '}
              {item.profile.fastening}. Depth, relief and hardware are illustrative.{' '}
              <button onClick={() => select('Size')}>Adjust size</button>
            </p>
          )}
          {item.imprint && mode === 'Back' && <Maker data={data} item={item} />}
        </section>
        <aside>
          <div className="pin-eyebrow">
            {item.quality} · {item.kind}
          </div>
          <h2>{item.title}</h2>
          <p className="pin-org">{item.org}</p>
          {connections.length > 0 && (
            <nav className="pin-connections" aria-label="Explore related artwork">
              {connections.map(({ label, to }) => portable ? (
                <a key={label} href={'https://projects.ahmadjalil.com/PofBC/' + searchFor(to)}>{label} ↗</a>
              ) : (
                <SiteLink key={label} to={to}>{label} →</SiteLink>
              ))}
            </nav>
          )}
          {series && (
            <div className="pin-variants">
              <div className="pin-eyebrow">
                {series.name} · {series.axis}
              </div>
              <div className="pin-tools">
                {Object.entries(series.members).map(([id, label]) => (
                  <button
                    key={id}
                    aria-pressed={item.id === id}
                    onClick={() => item.id !== id && go(id, null, mode)}
                  >
                    <img src={url(vector(id))} alt="" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="pin-tools">
            <FileLink file={vector(item.id)}>Save SVG ↓</FileLink>
            <FileLink file={model(item.id)}>Save GLB ↓</FileLink>
            {item.alternative && <FileLink file={item.alternative}>Complete comparison SVG ↓</FileLink>}
            {item.reverse && <FileLink file={item.reverse}>Back artwork ↓</FileLink>}
          </div>
          <dl>
            {item.era && (
              <div>
                <dt>Context</dt>
                <dd>{item.era}</dd>
              </div>
            )}
            <div>
              <dt>Maker</dt>
              <dd>{item.maker}</dd>
            </div>
            <div>
              <dt>Shape</dt>
              <dd>{item.review.shape}</dd>
            </div>
            <div>
              <dt>Model</dt>
              <dd>
                {dimensions(item)} · {item.scale.toLowerCase()}
              </dd>
            </div>
            <div>
              <dt>Back</dt>
              <dd>
                {item.profile.fastening} · {item.profile.basis.toLowerCase()}
              </dd>
            </div>
            <div>
              <dt>Photos</dt>
              <dd>
                {[...new Set([...item.views.map((v) => v.ref[0]), item.backRef?.[0], item.detailRef?.[0]])]
                  .filter(Boolean)
                  .join(', ')}
              </dd>
            </div>
          </dl>
          <p>{datesInText(item.notes)}</p>
          <div className="pin-review">
            <h3>Shape &amp; size evidence</h3>
            <p>{item.review.finding}</p>
            <p>{item.review.dimension}</p>
            <div className="pin-tools">
              <button onClick={() => select('Outline')}>Inspect outline</button>
              <button onClick={() => select('Size')}>Size &amp; export</button>
            </div>
          </div>
          {item.comparisons.length > 0 && (
            <div className="pin-block">
              <h3>Listing comparisons</h3>
              <div className="pin-related">
                {item.comparisons.map((c, i) => (
                  <button
                    key={c.id}
                    aria-label={c.title}
                    title={c.title}
                    onClick={() => {
                      setEdition(i)
                      select('Comparisons')
                    }}
                  >
                    <img src={url(c.file)} alt="" />
                  </button>
                ))}
              </div>
            </div>
          )}
          {item.board && <p>Display position {item.board} of 14 · 1989 municipal police set</p>}
          {item.imprint && mode !== 'Back' && (
            <button onClick={() => select('Back')}>Compare printer’s marks →</button>
          )}
          {related.length > 0 && (
            <div className="pin-block">
              <h3>{item.board ? 'Related pieces and display pins' : 'Related designs'}</h3>
              <div className="pin-related">
                {related.map((other) => (
                  <a href={itemHref(other.id)} key={other.id} onClick={(e) => go(other.id, e)} title={other.title}>
                    <img src={url(vector(other.id))} alt={other.title} />
                  </a>
                ))}
              </div>
            </div>
          )}
          {recordSources.length > 0 && (
            <section className="pin-block">
              <h3>History &amp; sources</h3>
              {recordSources.map((s) => (
                <div key={s.url} className="pin-citation">
                  {s.url.includes('ebay.') && (
                    <small className="pin-eyebrow">
                      {s.role === 'comparable' ? 'Comparable example' : 'Listing evidence'}
                    </small>
                  )}
                  <p>{datesInText(s.note)}</p>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.title} ↗
                  </a>
                </div>
              ))}
            </section>
          )}
          {construction.length > 0 && (
            <Disclosure summary="Modern construction references">
              {construction.map((s) => (
                <p key={s.url}>
                  {datesInText(s.note)}{' '}
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.title} ↗
                  </a>
                </p>
              ))}
            </Disclosure>
          )}
          <Disclosure summary="Source files">
            {Object.entries(data.frames)
              .filter(([, v]) => v.some((o) => o.id === item.id))
              .map(([key]) => (
                <p key={key}>
                  Frame {key}
                  <br />
                  <small>{data.files[key].file}</small>
                </p>
              ))}
          </Disclosure>
        </aside>
      </div>
    </article>
  )
}

function Catalogue({ data }) {
  const [id, setId] = useState(readId)
  const [query, search] = useState('')
  const [filter, setFilter] = useState(() => {
    const kind = new URLSearchParams(location.search).get('kind')
    return data.items.some((item) => item.kind === kind) ? kind : ''
  })
  const [section, setSection] = useState('')
  const [families, group] = useState(false)
  const [scroll, setScroll] = useState(0)
  const [build, construction] = useState('')
  const [size, setSize] = useState('')
  const [start, setStart] = useState('Vector')
  const [review, setReview] = useState(false)
  useEffect(() => {
    const restore = () => setId(readId())
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])
  const item = data.items.find((d) => d.id === id)
  const go = (next, event, mode) => {
    if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return
    event?.preventDefault()
    if (!item) setScroll(window.scrollY)
    const target = new URL(location.href)
    target.hash = next || ''
    history.pushState(null, '', target)
    setStart(mode || (review ? 'Outline' : 'Vector'))
    setId(next)
    if (!next) requestAnimationFrame(() => window.scrollTo(0, scroll))
  }
  const visible = data.items.filter(
    (d) =>
      (!filter || filter === d.kind) &&
      (!build || build === d.profile.construction) &&
      (!review || reviewStatus(d)) &&
      (!size ||
        (size === 'small' && d.size < 40) ||
        (size === 'mid' && d.size >= 40 && d.size < 55) ||
        (size === 'large' && d.size >= 55) ||
        (size === 'wide' && d.size >= 90) ||
        (size === 'estimate' && d.scale !== 'Illustrative width') ||
        (size === 'unknown' && d.scale === 'Illustrative width')) &&
      (!section || section === d.group) &&
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((q) => searchWords(d).includes(q))
  )
  const rows = families ? [...data.series.map((s) => s.name), '1989 display', 'Other designs'] : groups
  function inRow(row) {
    return visible.filter(
      (d) => (families ? d.series || (d.board ? '1989 display' : 'Other designs') : d.group) === row
    )
  }
  if (item) {
    const sequence = visible.includes(item) ? rows.flatMap(inRow) : data.items
    return (
      <Study
        start={start}
        key={item.id}
        sequence={sequence}
        data={data}
        item={item}
        go={go}
        onClose={() => go(null)}
      />
    )
  }
  return (
    <>
      <header className="pin-header">
        <div>
          <div className="pin-eyebrow">British Columbia · Collector photographs</div>
          <h2>Pins, badges &amp; patches</h2>
          <p>
            {data.items.filter((d) => !d.study).length} reconstructed designs and{' '}
            {data.items.filter((d) => d.study).length} studies from small photographs. Eight additional variants
            drawn from public listings appear under Comparisons on the related pieces. Widths include estimates and
            illustrative sizes.
          </p>
        </div>
        <div className="pin-tools">
          <FileLink file="inventory.csv">Inventory ↓</FileLink>
          <FileLink file="overlays.csv">Overlay data ↓</FileLink>
          <FileLink file="shape-checks.csv">Shape checks ↓</FileLink>
          <FileLink file="comparisons.csv">Variants ↓</FileLink>
          <FileLink file="sources.csv">Sources ↓</FileLink>
        </div>
      </header>
      <div className="pin-filters">
        <input
          type="search"
          value={query}
          placeholder="Search names, makers, years…"
          aria-label="Search"
          onChange={(e) => search(e.target.value)}
        />
        <select value={filter} aria-label="Object type" onChange={(e) => setFilter(e.target.value)}>
          <option value="">All objects</option>
          {[...new Set(data.items.map((d) => d.kind))].sort().map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <select value={section} aria-label="Collection" onChange={(e) => setSection(e.target.value)}>
          <option value="">All collections</option>
          {groups.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <select value={build} aria-label="Construction" onChange={(e) => construction(e.target.value)}>
          <option value="">All constructions</option>
          {[...new Set(data.items.map((d) => d.profile.construction))].sort().map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <select value={size} aria-label="Model width" onChange={(e) => setSize(e.target.value)}>
          <option value="">All model widths</option>
          <option value="small">Under 40 mm</option>
          <option value="mid">40 to under 55 mm</option>
          <option value="large">55 mm and up</option>
          <option value="wide">90 mm and up</option>
          <option value="estimate">With size evidence</option>
          <option value="unknown">Illustrative widths</option>
        </select>
        <button aria-pressed={review} onClick={() => setReview(!review)}>
          Review outlines
        </button>
        <button aria-pressed={families} onClick={() => group(!families)}>
          Group variants
        </button>
        <span role="status">
          {visible.length} of {data.items.length}
        </span>
      </div>
      {review && (
        <p className="pin-filter-note">
          Showing pieces with weak or mixed evidence in at least one rim check. The 14 display pins use the larger
          listing photograph for this filter.
        </p>
      )}
      {rows.map((row) => {
        const cards = inRow(row)
        if (!cards.length) return null
        return (
          <section key={row} className="pin-row">
            <h3>
              {row} <small>{cards.length}</small>
            </h3>
            {row === '1989 display' && (
              <p>
                Fourteen positions, including the Matsqui miniature. A clearer listing photograph identifies the
                labels. The smallest details remain uncertain.
              </p>
            )}
            <div className="pin-grid">
              {cards.map((d) => (
                <a className="pin-card" key={d.id} onClick={(e) => go(d.id, e)} href={itemHref(d.id)}>
                  <div>
                    <img loading="lazy" src={url(vector(d.id))} alt="" />
                  </div>
                  <strong>{d.title}</strong>
                  <small>
                    {d.kind} · {d.study ? d.quality : d.era || d.org}
                  </small>
                  <small className="pin-card-size">
                    {dimensions(d)} ·{' '}
                    {d.scale === 'Illustrative width'
                      ? 'Illustrative'
                      : d.scale === 'Seller size'
                        ? 'Listed'
                        : 'Estimate'}
                  </small>
                  {d.comparisons.length > 0 && (
                    <small>
                      {d.comparisons.length} additional {d.comparisons.length === 1 ? 'variant' : 'variants'}
                    </small>
                  )}
                  {review && <small>{reviewStatus(d)}</small>}
                </a>
              ))}
            </div>
          </section>
        )
      })}
      {!visible.length && (
        <p>
          No matching pieces.{' '}
          <button
            onClick={() => {
              search('')
              setFilter('')
              setSection('')
              setSize('')
              construction('')
              setReview(false)
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </>
  )
}

export default function CollectorPins() {
  return (
    <section className="pin-archive" aria-label="Pins, badges and patches">
      <Catalogue data={portable.catalogue} />
    </section>
  )
}
