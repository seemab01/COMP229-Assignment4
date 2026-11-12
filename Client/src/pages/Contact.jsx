// Contact page: my contact info and a message form
// The form is saved in MongoDB through POST /api/contacts
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { contactApi } from '../api/api'

const emptyForm = { firstname: '', lastname: '', contactNumber: '', email: '', message: '' }

function Contact() {
  // One state object holds every input in the form
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const navigate = useNavigate()

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  // Runs when the user clicks the Send button
  async function handleSubmit(event) {
    event.preventDefault() // stops the page from reloading
    setSending(true)
    setError('')
    try {
      await contactApi.create(form)
      // Go back to the Home page and send the first name with us
      navigate('/', { state: { firstName: form.firstname } })
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <div className="page">
      <h1>Contact Me</h1>

      <div className="contact">
        <div className="panel">
          <h2>My Details</h2>
          <p><b>Email:</b> seemabqureshi1991@gmail.com</p>
          <p><b>Location:</b> Toronto, Ontario</p>
        </div>

        <form className="panel" onSubmit={handleSubmit}>
          <h2>Send me a message</h2>
          {error && <p className="error">{error}</p>}

          <label htmlFor="firstname">First Name</label>
          <input id="firstname" name="firstname" type="text" value={form.firstname} onChange={handleChange} required />

          <label htmlFor="lastname">Last Name</label>
          <input id="lastname" name="lastname" type="text" value={form.lastname} onChange={handleChange} required />

          <label htmlFor="contactNumber">Contact Number</label>
          <input id="contactNumber" name="contactNumber" type="tel" value={form.contactNumber} onChange={handleChange} required />

          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} required />

          <button type="submit" className="button" disabled={sending}>
            {sending ? 'Sending...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact
