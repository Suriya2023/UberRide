"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { User, Phone, Mail, Edit, LogOut, ArrowLeft } from "lucide-react"
import { useUser } from "../../contexts/UserContext"
import BottomNavigation from "../../components/common/BottomNavigation"

const CustomerProfile = () => {
  const navigate = useNavigate()
  const { user, updateProfile, logout } = useUser()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  })

  const handleSave = () => {
    updateProfile(formData)
    setIsEditing(false)
  }

  const handleLogout = () => {
    logout()
    navigate("/auth")
  }

  return (
    <div className="page-content">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ padding: "0.5rem" }}>
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">Profile</h1>
      </div>

      <div className="card mb-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold">Personal Information</h3>
          <button className="btn btn-secondary" onClick={() => setIsEditing(!isEditing)}>
            <Edit size={16} />
            {isEditing ? "Cancel" : "Edit"}
          </button>
        </div>

        <div className="space-y-4">
          <div className="form-group">
            <label className="form-label">
              <User size={16} className="inline mr-2" />
              Name
            </label>
            {isEditing ? (
              <input
                type="text"
                className="input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            ) : (
              <p className="p-3 bg-gray-50 rounded-lg">{user.name}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              <Mail size={16} className="inline mr-2" />
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                className="input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            ) : (
              <p className="p-3 bg-gray-50 rounded-lg">{user.email}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              <Phone size={16} className="inline mr-2" />
              Phone
            </label>
            {isEditing ? (
              <input
                type="tel"
                className="input"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            ) : (
              <p className="p-3 bg-gray-50 rounded-lg">{user.phone}</p>
            )}
          </div>

          {isEditing && (
            <button className="btn btn-primary btn-full" onClick={handleSave}>
              Save Changes
            </button>
          )}
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Account Settings</h3>
        <div className="space-y-3">
          <button className="w-full p-3 text-left rounded-lg border border-gray-200 hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span>Notifications</span>
              <span className="text-sm text-secondary">Enabled</span>
            </div>
          </button>
          <button className="w-full p-3 text-left rounded-lg border border-gray-200 hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span>Privacy Settings</span>
              <span className="text-sm text-secondary">Manage</span>
            </div>
          </button>
          <button className="w-full p-3 text-left rounded-lg border border-gray-200 hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span>Help & Support</span>
              <span className="text-sm text-secondary">Contact</span>
            </div>
          </button>
        </div>
      </div>

      <button className="btn btn-danger btn-full" onClick={handleLogout}>
        <LogOut size={16} />
        Logout
      </button>

      <BottomNavigation />
    </div>
  )
}

export default CustomerProfile
