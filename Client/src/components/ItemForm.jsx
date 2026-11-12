// Form used to add or edit a Project or an Education (qualification) entry
// All the inputs are kept in one state object (controlled form)
import { useState } from 'react'

const empty = { title: '', firstname: '', lastname: '', email: '', completion: '', description: '' }

// turn the saved item into values the inputs can show
function toForm(item) {
  if (!item) return empty
  return {
    title: item.title || '',
    firstname: item.firstname || '',
    lastname: item.lastname || '',
    email: item.email || '',
    completion: item.completion ? item.completion.slice(0, 10) : '',
    description: item.description || '',
  }
}

function ItemForm({ heading, item, onSave, onCancel }) {
  const [values, setValues] = useState(toForm(item))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!values.title.trim()) {
      setError('Title is required')
      return
    }
    setSaving(true)
    setError('')
    try {
      const data = { ...values }
      if (!data.completion) delete data.completion
      await onSave(data)
      setValues(empty)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="panel item-form" onSubmit={handleSubmit}>
      <h2>{heading}</h2>
      {error && <p className="error">{error}</p>}

      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={values.title} onChange={handleChange} required />

      <div className="row">
        <div>
          <label htmlFor="firstname">First Name</label>
          <input id="firstname" name="firstname" value={values.firstname} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="lastname">Last Name</label>
          <input id="lastname" name="lastname" value={values.lastname} onChange={handleChange} />
        </div>
      </div>

      <div className="row">
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={values.email} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="completion">Completion Date</label>
          <input id="completion" name="completion" type="date" value={values.completion} onChange={handleChange} />
        </div>
      </div>

      <label htmlFor="description">Description</label>
      <textarea id="description" name="description" rows="4" value={values.description} onChange={handleChange} />

      <button type="submit" className="button" disabled={saving}>
        {saving ? 'Saving...' : item ? 'Update' : 'Add'}
      </button>
      {onCancel && (
        <button type="button" className="button secondary" onClick={onCancel}>Cancel</button>
      )}
    </form>
  )
}

export default ItemForm
