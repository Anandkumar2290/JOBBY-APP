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
      <ul>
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
      <div>
        <div>
          <div>
            <img src={companyLogoUrl} alt="job details company logo" />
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
            <div>
              <h1> Description </h1>
              <a href={companyWebsiteUrl}> Visit </a>
            </div>
            <p> {jobDescription} </p>
          </div>
          <h1> Skills </h1>
          <ul>
            {skills.map(eachSkill => (
              <SkillItem key={eachSkill.name} skillDetails={eachSkill} />
            ))}
          </ul>
          <h1> Life at Company </h1>
          <div>
            <p> {description} </p>
            <img src={imageUrl} alt="life at company" />
          </div>
        </div>
        <div>{this.renderSimilarJobs()}</div>
      </div>
    )
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobDetailsFailureView = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    return (
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
        />
        <h1> Oops! Something Went Wrong </h1>
        <p> We cannot seem to find the page you are looking for. </p>
        <Link to={`/jobs/${id}`}>
          <button type="button"> Retry </button>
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
