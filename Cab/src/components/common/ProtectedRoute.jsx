"use client"
import { Navigate } from "react-router-dom"
import { useUser } from "../../contexts/UserContext"

const ProtectedRoute = ({ children, role }) => {
  const { user } = useUser()

  if (!user) {
    return <Navigate to="/auth" replace />
  }

  if (role && user.role !== role) {
    return <Navigate to="/auth" replace />
  }

  return children
}

export default ProtectedRoute
