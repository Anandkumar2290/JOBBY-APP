const SkillItem = props => {
  const {skillDetails} = props
  const {name, skillImageUrl} = skillDetails
  return (
    <li>
      <img src={skillImageUrl} alt={name} />
      <p> {name} </p>
    </li>
  )
}

export default SkillItem
