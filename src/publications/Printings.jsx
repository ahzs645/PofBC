// The printings of one book, as small covers to choose between. Nothing for a book held once.
import { datesInText, formatDate } from '../site/dates.js'
import { surfacesOf } from './catalogue.js'
import { FlatCover } from './CssBook.jsx'

export const printingLabel = (record) => datesInText(record.edition) || formatDate(record.when) || record.title

export const Printings = ({ printings, current, onChoose }) => printings.length > 1 && (
  <div className="pub-printings" role="group" aria-label="Printings">
    {printings.map((record) => (
      <button key={record.id} type="button" aria-pressed={record.id === current.id} onClick={() => onChoose(record.id)}>
        <FlatCover record={record} surfaces={surfacesOf(record)} />
        <span>{printingLabel(record)}</span>
      </button>
    ))}
  </div>
)
