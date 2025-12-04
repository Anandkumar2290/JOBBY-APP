import Loader from 'react-loader-spinner'
import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import EmploymentType from '../EmploymentType'
import SalarayRange from '../SalarayRange'
import Header from '../Header'
import Profile from '../Profile'
import JobCard from '../JobCard'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    empTypes: [],
    searchInput: '',
    salRange: '',
    jobsList: [],
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {empTypes, searchInput, salRange} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const empTypesWithComma = empTypes.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${empTypesWithComma}&minimum_package=${salRange}&search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const formattedData = fetchedData.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        apiStatus: apiStatusConstants.success,
        jobsList: formattedData,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  clickCheckbox = id => {
    const {empTypes} = this.state
    const itemIndex = empTypes.findIndex(type => {
      if (id === type) {
        return true
      }
      return false
    })
    if (itemIndex === -1) {
      this.setState(
        prevState => ({empTypes: [...prevState.empTypes, id]}),
        this.getJobs,
      )
    } else {
      this.setState(
        prevState => ({
          empTypes: prevState.empTypes.filter(eachType => eachType !== id),
        }),
        this.getJobs,
      )
    }
  }

  changeSalaryRange = value => {
    this.setState({salRange: value}, this.getJobs)
  }

  onClickSearchBtn = () => {
    const searchEl = document.getElementById('searchInputElement')
    this.setState({searchInput: searchEl.value}, this.getJobs)
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobsFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
      />
      <p> No Jobs Found </p>
      <p> We could not any jobs. Try other filters. </p>
    </div>
  )

  renderJobsList = () => {
    const {jobsList} = this.state
    return (
      <ul>
        {jobsList.map(eachJob => (
          <JobCard key={eachJob.id} jobDetails={eachJob} />
        ))}
      </ul>
    )
  }

  renderJobsContainer = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobsList()
      case apiStatusConstants.failure:
        return this.renderJobsFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div>
          <div>
            <Profile />
            <hr />
            <h1> Type of Employment </h1>
            <ul>
              {employmentTypesList.map(eachType => (
                <EmploymentType
                  key={eachType.employmentTypeId}
                  employmentTypeDetails={eachType}
                  clickCheckbox={this.clickCheckbox}
                />
              ))}
            </ul>
            <hr />
            <h1> Salary Range </h1>
            <ul>
              {salaryRangesList.map(eachRange => (
                <SalarayRange
                  key={eachRange.salaryRangeId}
                  salaryRangeDetails={eachRange}
                  changeSalaryRange={this.changeSalaryRange}
                />
              ))}
            </ul>
          </div>
          <div>
            <div>
              <input type="search" id="searchInputElement" />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onClickSearchBtn}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobsContainer()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
