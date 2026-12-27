import { Segmented } from '../site/Segmented.jsx'
import { DirectorySearch, DirectoryTools } from '../site/ui/Directory.jsx'
import { useNavigate } from '../site/navigation.jsx'

export const home = { view: 'laws' }
const places = [['map', 'Map', home], ['timeline', 'Timeline', { view: 'laws', lawScope: 'timeline' }],
  ['laws', 'All laws', { view: 'laws', lawScope: 'laws' }], ['look', 'Look up', { view: 'laws', lawScope: 'look' }]]
const tabs = places.map(([value, label]) => ({ value, label }))

/** The switch, a search box and what the page adds. Each page passes its own search. */
export const LawTools = ({ tab = '', label, placeholder = label, value, onChange, children }) => {
  const navigate = useNavigate()
  return <DirectoryTools label="Find a law" className="law-tools">
    <Segmented compact ariaLabel="Laws" value={tab} options={tabs} onChange={(next) => navigate(places.find(([id]) => id === next)[2])} />
    <DirectorySearch label={label} placeholder={placeholder} value={value} onChange={onChange} />
    {children}
  </DirectoryTools>
}
