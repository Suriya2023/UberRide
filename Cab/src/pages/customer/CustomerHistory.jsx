"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Car, Bike, Filter, Calendar } from "lucide-react"
import { useUser } from "../../contexts/UserContext"
import { useRide } from "../../contexts/RideContext"
import BottomNavigation from "../../components/common/BottomNavigation"

const CustomerHistory = () => {
  const navigate = useNavigate()
  const { user } = useUser()
  const { rides } = useRide()
  const [filter, setFilter] = useState("all")

  const userRides = rides.filter((ride) => ride.customerId === user.id)

  const filteredRides = filter === "all" ? userRides : userRides.filter((ride) => ride.status === filter)

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "var(--success)"
      case "cancelled":
        return "var(--danger)"
      case "accepted":
        return "var(--primary)"
      case "pending":
        return "var(--warning)"
      default:
        return "var(--secondary)"
    }
  }

  return (
    <div className="page-content">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ padding: "0.5rem" }}>
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">Ride History</h1>
      </div>

      <div className="card mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={16} />
          <span className="font-semibold">Filter by Status</span>
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {["all", "completed", "cancelled", "accepted", "pending"].map((status) => (
            <button
              key={status}
              className={`btn ${filter === status ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setFilter(status)}
              style={{ whiteSpace: "nowrap" }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredRides.length > 0 ? (
          filteredRides.map((ride) => (
            <div key={ride.id} className="ride-card">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  {ride.vehicleType === "two-wheeler" ? (
                    <Bike size={24} style={{ color: "var(--primary)" }} />
                  ) : (
                    <Car size={24} style={{ color: "var(--primary)" }} />
                  )}
                  <div>
                    <h4 className="font-semibold">{ride.pickup.name}</h4>
                    <p className="text-sm text-secondary">to {ride.dropoff.name}</p>
                  </div>
                </div>
                <span
                  className={`ride-status status-${ride.status}`}
                  style={{ backgroundColor: getStatusColor(ride.status) + "20", color: getStatusColor(ride.status) }}
                >
                  {ride.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-secondary">Date</p>
                  <p className="font-semibold">{new Date(ride.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-secondary">Time</p>
                  <p className="font-semibold">
                    {new Date(ride.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <div>
                  <p className="text-secondary">Distance</p>
                  <p className="font-semibold">{ride.distance} km</p>
                </div>
                <div>
                  <p className="text-secondary">Fare</p>
                  <p className="font-semibold" style={{ color: "var(--primary)" }}>
                    ₹{ride.fare}
                  </p>
                </div>
              </div>

              {ride.captainName && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm">
                    <strong>Captain:</strong> {ride.captainName}
                  </p>
                  <p className="text-sm text-secondary">{ride.captainPhone}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="card text-center py-8">
            <Calendar size={48} className="mx-auto mb-4 text-secondary" />
            <h3 className="font-semibold mb-2">No rides found</h3>
            <p className="text-secondary">
              {filter === "all" ? "You haven't taken any rides yet." : `No ${filter} rides found.`}
            </p>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}

export default CustomerHistory
