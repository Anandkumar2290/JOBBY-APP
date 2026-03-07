import {Component} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BiLocationPlus} from 'react-icons/bi'
import Header from '../Header'
import SkillItem from '../SkillItem'
import SimilarJobItem from '../SimilarJobItem'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItem extends Component {
  state = {apiStatus: apiStatusConstants.initial, jobData: ''}

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      console.log(fetchedData)
      const formattedData = {
        jobDetails: {
          companyLogoUrl: fetchedData.job_details.company_logo_url,
          companyWebsiteUrl: fetchedData.job_details.company_website_url,
          employmentType: fetchedData.job_details.employment_type,
          id: fetchedData.job_details.id,
          jobDescription: fetchedData.job_details.job_description,
          lifeAtCompany: {
            description: fetchedData.job_details.life_at_company.description,
            imageUrl: fetchedData.job_details.life_at_company.image_url,
          },
          location: fetchedData.job_details.location,
          packagePerAnnum: fetchedData.job_details.package_per_annum,
          rating: fetchedData.job_details.rating,
          skills: fetchedData.job_details.skills.map(eachSkill => ({
            name: eachSkill.name,
            skillImageUrl: eachSkill.image_url,
          })),
          title: fetchedData.job_details.title,
        },
        similarJobs: fetchedData.similar_jobs.map(eachJob => ({
          companyLogoUrl: eachJob.company_logo_url,
          employmentType: eachJob.employment_type,
          id: eachJob.id,
          jobDescription: eachJob.job_description,
          location: eachJob.location,
          rating: eachJob.rating,
          title: eachJob.title,
        })),
      }
      this.setState({
        jobData: formattedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSimilarJobs = () => {
    const {jobData} = this.state
    const {similarJobs} = jobData
    return (
      <ul className="similar-jobs-list">
        {similarJobs.map(eachJob => (
          <SimilarJobItem key={eachJob.id} similarJobDetails={eachJob} />
        ))}
      </ul>
    )
  }

  renderJobDetails = () => {
    const {jobData} = this.state
    const {jobDetails} = jobData
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      lifeAtCompany,
      packagePerAnnum,
      location,
      skills,
      rating,
      title,
    } = jobDetails
    const {description, imageUrl} = lifeAtCompany
    return (
      <div className="job-item-container">
        <div className="job-item-content">
          <div className="job-details-container">
            <div className="job-details-header">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="job-company-logo"
              />
              <div className="job-title-section">
                <h1 className="job-details-title"> {title} </h1>
                <div className="job-rating-container">
                  <FaStar className="job-rating-icon" />
                  <p className="job-rating-text"> {rating} </p>
                </div>
              </div>
            </div>
            <div className="job-details-middle">
              <div className="job-details-info">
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
            <hr className="job-details-divider" />
            <div>
              <div className="description-header">
                <h1 className="description-heading"> Description </h1>
                <a
                  href={companyWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="visit-link"
                >
                  {' '}
                  Visit{' '}
                </a>
              </div>
              <p className="job-description"> {jobDescription} </p>
            </div>
            <h1 className="skills-heading"> Skills </h1>
            <ul className="skills-list">
              {skills.map(eachSkill => (
                <SkillItem key={eachSkill.name} skillDetails={eachSkill} />
              ))}
            </ul>
            <h1 className="life-at-company-heading"> Life at Company </h1>
            <div className="life-at-company-content">
              <p className="life-at-company-description"> {description} </p>
              <img
                src={imageUrl}
                alt="life at company"
                className="life-at-company-image"
              />
            </div>
          </div>
          <div className="similar-jobs-section">
            <h1 className="similar-jobs-heading"> Similar Jobs </h1>
            {this.renderSimilarJobs()}
          </div>
        </div>
      </div>
    )
  }

  renderLoadingView = () => (
    <div className="job-item-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobDetailsFailureView = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    return (
      <div className="job-item-failure-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
          className="job-item-failure-image"
        />
        <h1 className="job-item-failure-heading">
          {' '}
          Oops! Something Went Wrong{' '}
        </h1>
        <p className="job-item-failure-description">
          {' '}
          We cannot seem to find the page you are looking for.{' '}
        </p>
        <Link to={`/jobs/${id}`}>
          <button type="button" className="job-item-retry-button">
            {' '}
            Retry{' '}
          </button>
        </Link>
      </div>
    )
  }

  renderJob = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobDetails()
      case apiStatusConstants.failure:
        return this.renderJobDetailsFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div>
        <Header />
        {this.renderJob()}
      </div>
    )
  }
}

export default JobItem
