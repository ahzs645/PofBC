// The layouts and colours one logo is held in, as choices on its page (logoFamilies.js). Choosing one
// opens the entry or version that has it, so the artwork, its download and its source all follow.
import { Segmented } from '../site/Segmented.jsx'
import { Select } from '../site/ui/Select.jsx'
import { nextSetup } from './logoFamilies.js'

const Choice = ({ label, options, value, onChange }) => {
  // One choice is still said, so the controls keep their places as the layout changes.
  if (options.length === 1) return <div className="field"><span className="field__label">{label}</span><p className="gallery__setup-only">{options[0].label}</p></div>
  const long = options.length > 5 || options.reduce((sum, option) => sum + option.label.length, 0) > 70
  if (!long) return <Segmented label={label} options={options} value={value} onChange={onChange} />
  return (
    <label className="field gallery__setup-select">
      <span className="field__label">{label}</span>
      <Select keepPlace value={value} options={options} onChange={onChange} />
    </label>
  )
}

const options = (values) => [...new Set(values)].map((value) => ({ value, label: value }))

export const LogoSetup = ({ setups, open, onChoose }) => {
  const layouts = options(setups.map(({ layout }) => layout))
  const colours = options(setups.filter(({ layout }) => layout === open.layout).map(({ colour }) => colour))
  // Files that share a layout and a colour: the published image beside its vector, or two copies of one signature.
  const same = setups.filter(({ layout, colour }) => layout === open.layout && colour === open.colour)
  const choose = (setup) => { if (setup.key !== open.key) onChoose(setup) }
  return (
    <div className="gallery__setup" role="group" aria-label="Version of the logo">
      {layouts.length > 1 && <Choice label="Layout" options={layouts} value={open.layout} onChange={(layout) => choose(nextSetup(setups, open, { layout }))} />}
      {new Set(setups.map(({ colour }) => colour)).size > 1 && (
        <Choice label="Colour" options={colours} value={open.colour} onChange={(colour) => choose(nextSetup(setups, open, { colour }))} />
      )}
      {same.length > 1 && <Choice label="Artwork" value={open.key} onChange={(key) => choose(same.find((setup) => setup.key === key))}
        options={same.map(({ key, label }) => ({ value: key, label }))} />}
    </div>
  )
}
