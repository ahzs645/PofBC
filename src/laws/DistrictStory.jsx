import { SiteLink } from '../site/navigation.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { Select } from '../site/ui/Select.jsx'
import { External } from './LawParts.jsx'
import { lawLink, maps } from './links.js'
import areas from './forestAreas.json' with { type: 'json' }

const regions = areas.filter(([code]) => code.startsWith('R'))
const districts = areas.filter(([code]) => code.startsWith('D'))
const sales = areas.filter(([code]) => code.startsWith('T'))
const areaOptions = [{ value: 'district', label: 'Forest districts' }, { value: 'sales', label: 'Timber sales' }]
const section = row => 'body:' + row[2].split('(')[0]

function selection(site, code) {
  const region = regions.find(row => row[0] === code && section(row) === site)
  if (region) return region
  const group = site === 'body:10' ? sales : districts
  return group.find(row => row[0] === code && section(row) === site) ||
    group.find(row => row[0] === (group === sales ? 'TPG' : 'DPG') && section(row) === site) ||
    group.find(row => section(row) === site) || districts.find(row => row[0] === 'DPG')
}

export function DistrictStory({ law, site, code, choose }) {
  const [selected, name, provision, parent] = selection(site, code)
  const overview = selected.startsWith('R')
  const district = Boolean(parent) || overview
  const region = regions.find(([id]) => id === parent)
  const members = districts.filter(row => row[3] === selected)
  const area = name.replace(/ (Forest District|Timber Sales Business Area)$/, '')
  const change = value => {
    const row = areas.find(([id]) => id === value)
    if (row) choose({ section: section(row), forest: value })
  }
  return <section className="law-hero">
    <div className="law-hero__words">
      <span className="law-eyebrow">Forestry</span>
      <h2>{overview ? 'Districts in the ' + name : district ? 'Which region includes ' + area + '?' : 'Where does BC sell timber?'}</h2>
      {overview ? <div className="law-row">{members.map(([code, label]) =>
        <button type="button" key={code} onClick={() => change(code)}>{label}</button>)}</div> : <p>{district
        ? <>The {name} is part of the <strong>{region[1]}</strong>. BC has 23 forest districts across eight regions.</>
        : <>BC Timber Sales divides the province into 12 business areas. The {name} has its own boundaries, even where a forest district shares its name.</>}</p>}
      <div className="law-row">
        {region && <button type="button" onClick={() => change(parent)}>All districts in {region[1].replace(/ Forest Region$/, '')}</button>}
        {district
          ? <External href={maps + 'misc?tab=boundaries&source=nrAdmin&level=nrDistrict'}>Current natural resource districts</External>
          : <External href={maps + 'dev/forestry/bcts-sales'}>Explore timber sales</External>}
        <SiteLink to={lawLink('96157')}>Forest Act</SiteLink>
        <SiteLink to={lawLink('14_2004')}>Wildlife trees</SiteLink>
      </div>
    </div>
    <div className="law-art law-boundaries">
      <Segmented compact ariaLabel="Forest areas" value={district ? 'district' : 'sales'} options={areaOptions}
        onChange={value => change(value === 'district' ? 'DPG' : 'TPG')} />
      <div className="law-district-finder">
        <label htmlFor="law-forest">{district ? 'Forest region or district' : 'Timber sales business area'}</label>
        <Select id="law-forest" value={selected} onChange={change}>
          {district ? regions.map(([id, label]) => <optgroup key={id} label={label}>
            <option value={id}>{label}</option>
            {districts.filter(row => row[3] === id).map(([key, title]) =>
              <option key={key} value={key}>{title.replace(/ Forest District$/, '')}</option>)}
          </optgroup>) : sales.map(([key, title]) =>
            <option key={key} value={key}>{title.replace(/ Timber Sales Business Area$/, '')}</option>)}
        </Select>
        <output htmlFor="law-forest">
          {region && <span>{region[1]} · {parent}</span>}
          <span>{name} · {selected}</span>
          <SiteLink to={lawLink(law.key, 'body:' + provision.split('(')[0], { lawTab: 'sections', forest: selected })}>
            Read section {provision} →
          </SiteLink>
        </output>
      </div>
    </div>
  </section>
}
