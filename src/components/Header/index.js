import {Link, withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const {location} = props
  const {pathname} = location

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  const getActiveTabClassName = path =>
    pathname === path ? 'nav-link active' : 'nav-link'

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <ul className="nav-menu">
          <Link to="/">
            <li>
              <img
                className="website-logo"
                src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
                alt="website logo"
              />
            </li>
          </Link>
          <Link to="/" className={getActiveTabClassName('/')}>
            <li>Home</li>
          </Link>
          <Link to="/jobs" className={getActiveTabClassName('/jobs')}>
            <li>Jobs</li>
          </Link>
        </ul>
        <button
          type="button"
          className="logout-desktop-btn"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
export default withRouter(Header)
