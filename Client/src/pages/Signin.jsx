// Sign In page: sends email + password to POST /auth/signin and saves the JWT
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

function Signin() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(values.email, values.password)
      // go back to the page the user wanted, or Home
      navigate(location.state?.from || '/', { replace: true })
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <form className="panel auth-form" onSubmit={handleSubmit}>
        <h1>Sign In</h1>
        {location.state?.signedUp && <p className="success">Account created! Please sign in.</p>}
        {error && <p className="error">{error}</p>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange} required />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={values.password} onChange={handleChange} required />

        <button type="submit" className="button" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <p>No account? <Link to="/signup">Sign up</Link></p>
      </form>
    </div>
  )
}

export default Signin
