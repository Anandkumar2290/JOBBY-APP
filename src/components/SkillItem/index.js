import './index.css'

const SkillItem = props => {
  const {skillDetails} = props
  const {name, skillImageUrl} = skillDetails
  return (
    <li className="skill-item">
      <img src={skillImageUrl} alt={name} className="skill-image" />
      <p className="skill-name"> {name} </p>
    </li>
  )
}

export default SkillItem
