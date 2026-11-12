// Protects a page: sends the visitor to Sign In if they are not signed in
// (or not an admin when adminOnly is set)
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

function PrivateRoute({ children, adminOnly = false }) {
  const { isSignedIn, isAdmin } = useAuth()
  const location = useLocation()

  if (!isSignedIn) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />
  }
  if (adminOnly && !isAdmin) {
    return (
      <div className="page">
        <p className="error">Only the admin can open this page.</p>
      </div>
    )
  }
  return children
}

export default PrivateRoute
