// Navigation bar shown at the top of every page
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import { useAuth } from '../auth/AuthContext'

function Navbar() {
  const { user, isSignedIn, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  async function handleSignout() {
    await logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <Logo />
        <span>Seemab Qureshi</span>
      </Link>

      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/projects">Projects</NavLink></li>
        <li><NavLink to="/education">Education</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
        {isSignedIn && <li><NavLink to="/messages">Messages</NavLink></li>}
      </ul>

      <div className="nav-auth">
        {isSignedIn ? (
          <>
            <span className="hello">
              Hi, {user.name} <span className="role">{isAdmin ? 'Admin' : 'User'}</span>
            </span>
            <button className="link-button" onClick={handleSignout}>Sign Out</button>
          </>
        ) : (
          <>
            <NavLink to="/signin">Sign In</NavLink>
            <NavLink to="/signup">Sign Up</NavLink>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
