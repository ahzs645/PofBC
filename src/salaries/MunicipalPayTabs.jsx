import { Segmented } from '../site/Segmented.jsx'

const options = [
  { value: 'employees', ariaLabel: 'Employee salaries', label: <><span className="salary-full-title">Employee salaries</span><span className="salary-short-title">Employees</span></> },
  { value: 'council', label: 'Council pay' }
]

export const MunicipalPayTabs = ({ value, onSwitch }) => (
  <div className="municipal-pay-tabs">
    <Segmented ariaLabel="Municipal pay" options={options} value={value} onChange={(next) => {
      if (next !== value) onSwitch()
    }} />
  </div>
)
