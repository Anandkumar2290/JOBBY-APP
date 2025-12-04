const EmploymentType = props => {
  const {employmentTypeDetails, clickCheckbox} = props
  const {label, employmentTypeId} = employmentTypeDetails
  const onClickCheckbox = () => {
    clickCheckbox(employmentTypeId)
  }
  return (
    <li>
      <input type="checkbox" id={employmentTypeId} onClick={onClickCheckbox} />
      <label htmlFor={employmentTypeId}> {label} </label>
    </li>
  )
}

export default EmploymentType
