import { Select } from '../site/ui/Select.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { SalarySearchField } from './MobileFilters.jsx'
import { LAYOUTS } from './common.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'

// Council pay shares the main navigation and search. Its office figures
// and named payments stay separate from employee statistics.
export const RECORD_BROWSE = [
  { value: 'employers', label: 'Employers' },
  { value: 'people', label: 'People' },
  { value: 'positions', ariaLabel: 'Positions', label: <><span className="salary-full-title">Positions</span><span className="salary-short-title">Jobs</span></> },
  { value: 'council', ariaLabel: 'Council pay', label: <>Council<span className="salary-council-suffix"> pay</span></> }
]
export const OTHER_BROWSE = [
  { value: 'workforce', label: 'Workforce', note: 'Public service headcount and pay' },
  { value: 'about', label: 'About', note: 'Sources, privacy and corrections' }
]
export const BrowseBar = ({ browse, onBrowse, layout, onLayout }) => (
  <div className="salaries__browse-bar salaries__browse-bar--sections">
    <div className="salaries__sections">
      <Segmented ariaLabel="Browse the payment records" value={browse} onChange={onBrowse} options={RECORD_BROWSE} />
      <div className="salary-more">
        <Select aria-label="More salary sections" className="salary-more__button" menuClassName="salary-more__menu"
          value={browse} onChange={onBrowse} display={<><span className="salary-more__text">More</span><span className="salary-more__short" aria-hidden="true">•••</span></>} searchable={false}>
          {OTHER_BROWSE.map(({ value, label, note }) => (
            <option key={value} value={value}><strong>{label}</strong><small>{note}</small></option>
          ))}
        </Select>
      </div>
    </div>
    {onLayout && <Segmented compact ariaLabel="Layout" value={layout} onChange={onLayout} options={LAYOUTS} />}
  </div>
)

/**
 * @param {object} props
 * @param {Array<{ label: string, value: string, note?: string }>} props.tiles  Up to four headline figures.
 */
export const CompanionShell = ({ browse, onBrowse, layout, onLayout, query, onSearch, searchLabel, placeholder, searchHelp, heading, back = null, tiles = [], intro = null, children }) => (
  <div className="salaries salaries-companion">
    {onSearch && (
      <div className="salaries__search salaries__global-search">
        <SalarySearchField labelled label={searchLabel} ariaLabel={searchLabel} placeholder={placeholder} help={searchHelp} value={query} onChange={onSearch} />
      </div>
    )}
    <section className={`salaries__intro salaries__intro--${browse}`} aria-labelledby={`salaries-${browse}-intro`}>
      {back?.length > 0 && <Breadcrumbs label="Salaries" steps={[...back, { label: heading }]} />}
      <div className="salaries__page-heading">
        <h2 id={`salaries-${browse}-intro`} className="salaries__heading">{heading}</h2>
      </div>
      {intro}
      {tiles.length > 0 && (
        <dl className="salaries__tiles">
          {tiles.map((tile) => (
            <div key={tile.label}><dt>{tile.label}</dt><dd>{tile.value}</dd>{tile.note && <dd className="salaries__line">{tile.note}</dd>}</div>
          ))}
        </dl>
      )}
    </section>
    {onBrowse && <BrowseBar browse={browse} onBrowse={onBrowse} layout={layout} onLayout={onLayout} />}
    {children}
  </div>
)

/** A row of chips like the sector chips: one pressed at a time, each with an optional count. */
export const Chips = ({ label, options, value, onChange, all = null }) => (
  <div className="salaries__chips" role="group" aria-label={label}>
    {all && <button type="button" aria-pressed={value === 'all'} onClick={() => onChange('all')}>{all}</button>}
    {options.map((option) => (
      <button key={option.value} type="button" aria-pressed={value === option.value} title={option.title}
        onClick={() => onChange(all && value === option.value ? 'all' : option.value)}>
        {option.label}{option.count !== undefined && <> <span>{option.count.toLocaleString('en-CA')}</span></>}
      </button>
    ))}
  </div>
)
