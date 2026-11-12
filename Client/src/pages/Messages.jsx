// Messages page (signed in only): shows the contact form messages from the database
// Users can only read them, the admin can edit and delete them
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import useCollection from '../components/useCollection'
import { contactApi } from '../api/api'

const fields = [
  ['firstname', 'First Name', 'text'],
  ['lastname', 'Last Name', 'text'],
  ['email', 'Email', 'email'],
  ['contactNumber', 'Contact Number', 'tel'],
]

function Messages() {
  const { isAdmin } = useAuth()
  const { items, loading, error, setError, update, remove } = useCollection(contactApi)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState({})

  function startEdit(contact) {
    setEditId(contact._id)
    setForm({
      firstname: contact.firstname || '',
      lastname: contact.lastname || '',
      email: contact.email || '',
      contactNumber: contact.contactNumber || '',
      message: contact.message || '',
    })
  }

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSave(event) {
    event.preventDefault()
    try {
      await update(editId, form)
      setEditId(null)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(contact) {
    if (!window.confirm('Delete the message from ' + contact.firstname + '?')) return
    try {
      await remove(contact._id)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="page">
      <h1>Contact Messages</h1>
      {!isAdmin && <p className="note">You are signed in as a user, so you can view the messages only.</p>}
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && !error && <p>No messages yet.</p>}

      {items.map((c) =>
        editId === c._id ? (
          <form key={c._id} className="panel message" onSubmit={handleSave}>
            <div className="row">
              {fields.map(([name, label, type]) => (
                <div key={name}>
                  <label htmlFor={name}>{label}</label>
                  <input id={name} name={name} type={type} value={form[name]} onChange={handleChange}
                    required={name !== 'contactNumber'} />
                </div>
              ))}
            </div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="3" value={form.message} onChange={handleChange} />
            <button type="submit" className="button small">Save</button>
            <button type="button" className="button small secondary" onClick={() => setEditId(null)}>Cancel</button>
          </form>
        ) : (
          <div key={c._id} className="panel message">
            <h3>{c.firstname} {c.lastname}</h3>
            <p><b>Email:</b> {c.email} {c.contactNumber && <> &nbsp; <b>Phone:</b> {c.contactNumber}</>}</p>
            {c.message && <p>{c.message}</p>}
            {isAdmin && (
              <div className="actions">
                <button className="button small" onClick={() => startEdit(c)}>Edit</button>
                <button className="button small danger" onClick={() => handleDelete(c)}>Delete</button>
              </div>
            )}
          </div>
        )
      )}
    </div>
  )
}

export default Messages
