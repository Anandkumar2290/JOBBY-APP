import {FaStar} from 'react-icons/fa'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BiLocationPlus} from 'react-icons/bi'
import {Link} from 'react-router-dom'

const JobCard = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails
  return (
    <Link to={`/jobs/${id}`}>
      <li>
        <div>
          <img src={companyLogoUrl} alt="company logo" />
          <div>
            <h1> {title} </h1>
            <div>
              <FaStar />
              <p> {rating} </p>
            </div>
          </div>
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
          <div>
            <p> {packagePerAnnum} </p>
          </div>
        </div>
        <hr />
        <div>
          <h1> Description </h1>
          <p> {jobDescription} </p>
        </div>
      </li>
    </Link>
  )
}

export default JobCard
