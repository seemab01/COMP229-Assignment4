// Sign Up page: creates a new "user" account with POST /auth/signup
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../api/api'

function Signup() {
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (values.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (values.password !== values.confirm) {
      setError('Passwords do not match')
      return
    }
    setLoading(true)
    setError('')
    try {
      await signup({ name: values.name, email: values.email, password: values.password })
      navigate('/signin', { state: { signedUp: true } })
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <form className="panel auth-form" onSubmit={handleSubmit}>
        <h1>Sign Up</h1>
        {error && <p className="error">{error}</p>}

        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={values.name} onChange={handleChange} required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange} required />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={values.password} onChange={handleChange} required />

        <label htmlFor="confirm">Confirm Password</label>
        <input id="confirm" name="confirm" type="password" value={values.confirm} onChange={handleChange} required />

        <button type="submit" className="button" disabled={loading}>
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>
        <p>Already have an account? <Link to="/signin">Sign in</Link></p>
      </form>
    </div>
  )
}

export default Signup
