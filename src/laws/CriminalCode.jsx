import { formatDate } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { External } from './LawParts.jsx'
import { Supplement } from './Publisher.jsx'
import { codeLinks, codeLocations, codeNumbers } from './criminalCode.js'
import { lawLink } from './links.js'

function Provisions({ law, site, numbers, range }) {
  return <ul className="law-list">{numbers.map(([number, qualifier]) => {
    const { title, frenchTitle, en, fr } = codeLinks(number)
    return <li key={number}>
      <div className="law-row">
        <External href={en}>s. {number}{title && ' · ' + title}</External>
        <External href={fr} lang="fr" aria-label={'Code criminel, art. ' + number + (frenchTitle && ', ' + frenchTitle)}>Français</External>
      </div>
      {codeLocations(law, site, number, range).map(({ lawCode, label }) =>
        <div className="law-row" key={lawCode}>
          <SiteLink to={lawLink(law.key, site, { lawTab: 'sections', lawCode })}>{label} →</SiteLink>
        </div>)}
      {qualifier === 'earlier' && <span className="law-note">The BC section also compares earlier offences with this one.</span>}
    </li>
  })}</ul>
}

function Groups({ numbers, law, site, range }) {
  const direct = numbers.filter(([, qualifier]) => qualifier !== 'since')
  const dated = numbers.filter(([, qualifier]) => qualifier === 'since')
  return <>
    {direct.length > 0 && <Provisions law={law} site={site} range={range} numbers={direct} />}
    {dated.length > 0 && <>
      <p className="law-note">The BC section mentions these provisions for offences on or after {formatDate('2018-12-18')}.</p>
      <Provisions law={law} site={site} range={range} numbers={dated} />
    </>}
  </>
}

export function CodeProvisions({ law, site, range, inReader = false }) {
  const numbers = codeNumbers(law, site, range)
  if (!numbers.length) return null
  const label = 'Criminal Code'
  const list = <Groups law={law} site={site} range={range} numbers={numbers} />
  if (numbers.length > 4) return <Supplement label={label + ' (' + numbers.length + ')'}>{list}</Supplement>
  return inReader ? <section className="law-block"><h3>{label}</h3>{list}</section> : list
}
