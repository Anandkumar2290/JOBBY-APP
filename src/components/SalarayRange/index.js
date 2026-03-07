import './index.css'

const SalarayRange = props => {
  const {salaryRangeDetails, changeSalaryRange} = props
  const {label, salaryRangeId} = salaryRangeDetails
  const onChangeSalary = event => {
    changeSalaryRange(event.target.value)
  }
  return (
    <li className="salary-range-item">
      <input
        type="radio"
        id={salaryRangeId}
        name="salaryRange"
        className="salary-range-radio"
        onChange={onChangeSalary}
        value={salaryRangeId}
      />
      <label htmlFor={salaryRangeId} className="salary-range-label">
        {' '}
        {label}{' '}
      </label>
    </li>
  )
}

export default SalarayRange
