"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { User, Phone, Mail, Car, Star, Edit, LogOut, ArrowLeft } from "lucide-react"
import { useUser } from "../../contexts/UserContext"
import BottomNavigation from "../../components/common/BottomNavigation"

const CaptainProfile = () => {
  const navigate = useNavigate()
  const { user, updateProfile, logout } = useUser()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    vehicleType: user.vehicleType,
    vehicleNumber: user.vehicleNumber,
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
        <h1 className="text-2xl font-bold">Captain Profile</h1>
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
        <h3 className="font-semibold mb-4">Vehicle Information</h3>
        <div className="space-y-4">
          <div className="form-group">
            <label className="form-label">
              <Car size={16} className="inline mr-2" />
              Vehicle Type
            </label>
            {isEditing ? (
              <select
                className="input"
                value={formData.vehicleType}
                onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
              >
                <option value="two-wheeler">Two Wheeler</option>
                <option value="four-wheeler">Four Wheeler</option>
              </select>
            ) : (
              <p className="p-3 bg-gray-50 rounded-lg capitalize">{user.vehicleType?.replace("-", " ")}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Vehicle Number</label>
            {isEditing ? (
              <input
                type="text"
                className="input"
                value={formData.vehicleNumber}
                onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
              />
            ) : (
              <p className="p-3 bg-gray-50 rounded-lg">{user.vehicleNumber}</p>
            )}
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Captain Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-2">
              <Star size={20} style={{ color: "var(--warning)" }} />
              <span className="text-2xl font-bold">{user.rating}</span>
            </div>
            <p className="text-sm text-secondary">Rating</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold" style={{ color: "var(--primary)" }}>
              {user.totalRides}
            </p>
            <p className="text-sm text-secondary">Total Rides</p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Account Settings</h3>
        <div className="space-y-3">
          <button className="w-full p-3 text-left rounded-lg border border-gray-200 hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span>Earnings Report</span>
              <span className="text-sm text-secondary">View</span>
            </div>
          </button>
          <button className="w-full p-3 text-left rounded-lg border border-gray-200 hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span>Documents</span>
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

export default CaptainProfile
