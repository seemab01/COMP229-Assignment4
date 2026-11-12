// Shared sign in state (who is signed in and their role) for every component
import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}
