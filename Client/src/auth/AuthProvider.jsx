// Keeps the signed in user in React state so the whole app re-renders on sign in / sign out
import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import auth from './auth-helper'
import { signin as apiSignin, signout as apiSignout } from '../api/api'

function AuthProvider({ children }) {
  const [session, setSession] = useState(auth.isAuthenticated())

  // if the token is cleared somewhere else (e.g. it expired) update the state
  useEffect(() => {
    const sync = () => setSession(auth.isAuthenticated())
    window.addEventListener('auth-change', sync)
    return () => window.removeEventListener('auth-change', sync)
  }, [])

  async function login(email, password) {
    const data = await apiSignin({ email, password })
    auth.authenticate(data)
    setSession(data)
    return data.user
  }

  async function logout() {
    try {
      await apiSignout()
    } catch {
      // ignore - we still clear the token on the client
    }
    auth.clearJWT()
    setSession(false)
  }

  const user = session ? session.user : null
  const value = {
    user,
    isSignedIn: Boolean(user),
    isAdmin: user?.role === 'admin',
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
