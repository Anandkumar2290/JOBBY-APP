import {FaStar} from 'react-icons/fa'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BiLocationPlus} from 'react-icons/bi'

const SimilarJobItem = props => {
  const {similarJobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similarJobDetails
  return (
    <li>
      <div>
        <img src={companyLogoUrl} alt="similar job company logo" />
        <div>
          <h1> {title} </h1>
          <div>
            <FaStar />
            <p> {rating} </p>
          </div>
        </div>
      </div>
      <div>
        <h1> Description </h1>
        <p> {jobDescription} </p>
      </div>
      <div>
        <div>
          <div>
            <BiLocationPlus />
            <p> {location} </p>
          </div>
          <div>
            <BsBriefcaseFill />
            <p> {employmentType} </p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobItem
