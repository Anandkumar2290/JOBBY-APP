import {FaStar} from 'react-icons/fa'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BiLocationPlus} from 'react-icons/bi'
import {Link} from 'react-router-dom'

import './index.css'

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
    <Link to={`/jobs/${id}`} className="job-card-link">
      <li className="job-card-item">
        <div className="job-card-header">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="job-title-section">
            <h1 className="job-title"> {title} </h1>
            <div className="rating-container">
              <FaStar className="rating-icon" />
              <p className="rating-text"> {rating} </p>
            </div>
          </div>
        </div>
        <div className="job-card-middle">
          <div className="job-details-container">
            <div className="job-detail-item">
              <BiLocationPlus className="job-detail-icon" />
              <p className="job-detail-text"> {location} </p>
            </div>
            <div className="job-detail-item">
              <BsBriefcaseFill className="job-detail-icon" />
              <p className="job-detail-text"> {employmentType} </p>
            </div>
          </div>
          <div>
            <p className="job-package"> {packagePerAnnum} </p>
          </div>
        </div>
        <hr className="job-card-divider" />
        <div className="job-description-section">
          <h1 className="description-heading"> Description </h1>
          <p className="description-text"> {jobDescription} </p>
        </div>
      </li>
    </Link>
  )
}

export default JobCard
