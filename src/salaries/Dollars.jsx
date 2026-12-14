import { Segmented } from '../site/Segmented.jsx'
import { CPI_LATEST } from './inflation.js'

export const Dollars = ({ real, onChange }) => (
  <Segmented compact ariaLabel="Dollars" value={real ? 'real' : 'nominal'} onChange={onChange}
    options={[{ value: 'nominal', label: 'Paid then' }, { value: 'real', label: CPI_LATEST + ' dollars' }]} />
)
