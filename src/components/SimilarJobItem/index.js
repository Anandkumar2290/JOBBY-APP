import {FaStar} from 'react-icons/fa'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BiLocationPlus} from 'react-icons/bi'

import './index.css'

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
    <li className="similar-job-item">
      <div className="similar-job-header">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="similar-job-company-logo"
        />
        <div className="similar-job-title-section">
          <h1 className="similar-job-title"> {title} </h1>
          <div className="similar-job-rating-container">
            <FaStar className="similar-job-rating-icon" />
            <p className="similar-job-rating-text"> {rating} </p>
          </div>
        </div>
      </div>
      <div className="similar-job-description-section">
        <h1 className="similar-job-description-heading"> Description </h1>
        <p className="similar-job-description"> {jobDescription} </p>
      </div>
      <div className="similar-job-details-container">
        <div className="similar-job-detail-item">
          <BiLocationPlus className="similar-job-detail-icon" />
          <p className="similar-job-detail-text"> {location} </p>
        </div>
        <div className="similar-job-detail-item">
          <BsBriefcaseFill className="similar-job-detail-icon" />
          <p className="similar-job-detail-text"> {employmentType} </p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobItem
