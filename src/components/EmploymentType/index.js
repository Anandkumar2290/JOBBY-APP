import './index.css'

const EmploymentType = props => {
  const {employmentTypeDetails, clickCheckbox} = props
  const {label, employmentTypeId} = employmentTypeDetails
  const onClickCheckbox = () => {
    clickCheckbox(employmentTypeId)
  }
  return (
    <li className="employment-type-item">
      <input
        type="checkbox"
        id={employmentTypeId}
        className="employment-type-checkbox"
        onClick={onClickCheckbox}
      />
      <label htmlFor={employmentTypeId} className="employment-type-label">
        {' '}
        {label}{' '}
      </label>
    </li>
  )
}

export default EmploymentType
