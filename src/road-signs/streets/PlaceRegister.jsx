import { datesInText } from '../../site/dates.js'
import { Disclosure } from '../../site/Disclosure.jsx'
import { searchFor } from '../../site/navigation.jsx'
import { onPlainClick } from '../../plates/PlateCard.jsx'
import { STREET_NAMES } from '../place.js'

const statusText = {
  drawn: 'Examples', shared: 'Shared location', notes: 'Notes only', lead: 'Source lead', unavailable: 'Access limited'
}

export const Citations = ({ sources }) => (
  <div className="road-signs__citations">
    {sources.map(({ title, url }, i) => (
      <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noreferrer">{datesInText(title)}</a></span>
    ))}
  </div>
)

// The 162-place register includes places without a drawing. Keep the longer reference
// list out of the DOM until it is needed. A search with only a lead opens it immediately.
export const PlaceRegister = ({ matches, expanded, onChoose }) => {
  if (!matches.length) return null
  const summary = matches.length === 1 ? `Research for ${matches[0].name}` : `Research by place · ${matches.length} entries`
  return (
    <Disclosure className="road-signs__places" summary={summary} defaultOpen={expanded}>
      {() => (
        <>
          <p className="plate__note">
            The review covers the BC local government directory. A source lead means the design is still unverified.
            Campuses and communities outside the directory appear in the sign groups and research notes.
          </p>
          <ul>
            {matches.map(({ name, status, finding, sources }) => (
              <li key={name}>
                <div>
                  <strong>
                    {matches.length > 1
                      ? <a href={searchFor({ view: 'road-signs', section: STREET_NAMES, q: name })}
                        onClick={onPlainClick(() => onChoose(name))}>{name}</a>
                      : name}
                  </strong>
                  <span>{statusText[status]}</span>
                </div>
                <div>{datesInText(finding)}<Citations sources={sources} /></div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Disclosure>
  )
}
