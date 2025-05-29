"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useUser } from "../contexts/UserContext"
import { mockUsers } from "../utils/mockData"
import { Car, Bike } from "lucide-react"

const AuthPage = () => {
  const [selectedRole, setSelectedRole] = useState("customer")
  const { login } = useUser()
  const navigate = useNavigate()

  const handleLogin = () => {
    const userData = mockUsers[selectedRole]
    login(userData)
    navigate(`/${selectedRole}/dashboard`)
  }

  return (
    <div className="page-content">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold mb-4">Welcome to RideBook</h1>
        <p className="text-secondary">Your reliable ride companion</p>
      </div>

      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Choose Your Role</h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            className={`card ${selectedRole === "customer" ? "border-primary" : ""}`}
            onClick={() => setSelectedRole("customer")}
            style={{
              borderColor: selectedRole === "customer" ? "var(--primary)" : "var(--border)",
              borderWidth: "2px",
            }}
          >
            <div className="text-center">
              <Car size={32} className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
              <h3 className="font-semibold">Customer</h3>
              <p className="text-sm text-secondary">Book rides</p>
            </div>
          </button>

          <button
            className={`card ${selectedRole === "captain" ? "border-primary" : ""}`}
            onClick={() => setSelectedRole("captain")}
            style={{
              borderColor: selectedRole === "captain" ? "var(--primary)" : "var(--border)",
              borderWidth: "2px",
            }}
          >
            <div className="text-center">
              <Bike size={32} className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
              <h3 className="font-semibold">Captain</h3>
              <p className="text-sm text-secondary">Drive & earn</p>
            </div>
          </button>
        </div>

        <button className="btn btn-primary btn-full" onClick={handleLogin}>
          Continue as {selectedRole === "customer" ? "Customer" : "Captain"}
        </button>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-2">Demo Credentials</h3>
        <div className="text-sm text-secondary space-y-2">
          <div>
            <strong>Customer:</strong> john@example.com
          </div>
          <div>
            <strong>Captain:</strong> captain@example.com
          </div>
          <p className="mt-2">This is a demo app with mock data for testing purposes.</p>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
