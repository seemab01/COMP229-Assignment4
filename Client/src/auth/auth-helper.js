// Saves the JWT and the signed in user in sessionStorage
const KEY = 'jwt'

const auth = {
  authenticate(data, callback) {
    sessionStorage.setItem(KEY, JSON.stringify(data))
    if (callback) callback()
  },
  isAuthenticated() {
    const saved = sessionStorage.getItem(KEY)
    if (!saved) return false
    try {
      return JSON.parse(saved)
    } catch {
      return false
    }
  },
  getToken() {
    const data = auth.isAuthenticated()
    return data ? data.token : null
  },
  clearJWT(callback) {
    sessionStorage.removeItem(KEY)
    window.dispatchEvent(new Event('auth-change'))
    if (callback) callback()
  },
}

export default auth
