import { displayTitle, titleKey } from './positions.js'
import { CPI_LATEST } from './inflation.js'
import './career.css'

export const CareerTimeline = ({ steps, index, payment, real, onRole, onEmployer }) => (
  <section className="career" aria-label="Career timeline">
    <h3>Career timeline</h3>
    <p>One name can refer to different people. Consecutive reports are grouped by employer and reported title. {real ? 'CAD payments are in ' + CPI_LATEST + ' dollars.' : 'Amounts are shown as paid.'}</p>
    <ol>
      {steps.map(({ first, last, note, count }, at) => {
        const [employer, , , slug] = index.employers[last[4]]
        const role = titleKey(last[1])
        return (
          <li key={at}>
            <div className="career__when">
              {index.years[first[5]]}{count > 1 && ' – ' + index.years[last[5]]}
              {note && <span>{note}</span>}
            </div>
            <div className="career__row">
              <div>
                {role && <button type="button" className="salaries__link" onClick={() => onRole(slug, role, last[5])}>{displayTitle(last[1])}</button>}
                <button type="button" className="salaries__link" onClick={() => onEmployer(slug, index.years[last[5]])}>{employer}</button>
                {!role && <span>Title unavailable</span>}
              </div>
              <strong>{count > 1 && payment(first) + ' → '}{payment(last)}</strong>
            </div>
          </li>
        )
      })}
    </ol>
  </section>
)
