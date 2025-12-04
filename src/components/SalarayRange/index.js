const SalarayRange = props => {
  const {salaryRangeDetails, changeSalaryRange} = props
  const {label, salaryRangeId} = salaryRangeDetails
  const onChangeSalary = event => {
    changeSalaryRange(event.target.value)
  }
  return (
    <li>
      <input
        type="radio"
        id={salaryRangeId}
        name="salaryRange"
        onChange={onChangeSalary}
        value={salaryRangeId}
      />
      <label htmlFor={salaryRangeId}> {label} </label>
    </li>
  )
}

export default SalarayRange
