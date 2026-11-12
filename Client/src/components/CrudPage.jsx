// Shared page for Projects and Education:
// everyone can view the list, only the admin sees Add / Edit / Delete
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import useCollection from './useCollection'
import ItemForm from './ItemForm'

function formatDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', timeZone: 'UTC' })
}

function CrudPage({ title, singular, api, layout = 'cards' }) {
  const { isAdmin } = useAuth()
  const { items, loading, error, setError, create, update, remove } = useCollection(api)
  const [editing, setEditing] = useState(null) // the item being edited

  async function handleDelete(item) {
    if (!window.confirm('Delete "' + item.title + '"?')) return
    try {
      await remove(item._id)
      if (editing && editing._id === item._id) setEditing(null)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleUpdate(data) {
    await update(editing._id, data)
    setEditing(null)
  }

  return (
    <div className="page">
      <h1>{title}</h1>

      {isAdmin && (
        editing ? (
          <ItemForm
            key={editing._id}
            heading={'Edit ' + singular}
            item={editing}
            onSave={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <ItemForm key="new" heading={'Add ' + singular} onSave={create} />
        )
      )}

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && !error && <p>Nothing here yet.</p>}

      <div className={layout === 'cards' ? 'cards' : ''}>
        {items.map((item) => (
          <div key={item._id} className={layout === 'cards' ? 'card' : 'education-item'}>
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
            {item.completion && <p><b>Completion:</b> {formatDate(item.completion)}</p>}
            {(item.firstname || item.lastname) && (
              <p><b>By:</b> {item.firstname} {item.lastname} {item.email && <>({item.email})</>}</p>
            )}

            {isAdmin && (
              <div className="actions">
                <button className="button small" onClick={() => setEditing(item)}>Edit</button>
                <button className="button small danger" onClick={() => handleDelete(item)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CrudPage
