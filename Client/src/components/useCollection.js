// Custom hook: loads a list from the API and keeps it in state,
// with create / update / remove helpers that also update the list
import { useCallback, useEffect, useState } from 'react'

export default function useCollection(api, enabled = true) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setItems(await api.list())
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [api])

  useEffect(() => {
    if (enabled) load()
  }, [load, enabled])

  async function create(item) {
    const saved = await api.create(item)
    setItems((list) => [...list, saved])
    return saved
  }

  async function update(id, item) {
    const saved = await api.update(id, item)
    setItems((list) => list.map((i) => (i._id === id ? saved : i)))
    return saved
  }

  async function remove(id) {
    await api.remove(id)
    setItems((list) => list.filter((i) => i._id !== id))
  }

  return { items, loading, error, setError, create, update, remove, reload: load }
}
