"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Car, Bike, Filter, Calendar, TrendingUp } from "lucide-react"
import { useUser } from "../../contexts/UserContext"
import { useRide } from "../../contexts/RideContext"
import BottomNavigation from "../../components/common/BottomNavigation"

const CaptainHistory = () => {
  const navigate = useNavigate()
  const { user } = useUser()
  const { rides } = useRide()
  const [filter, setFilter] = useState("all")
  const [timeFilter, setTimeFilter] = useState("all")

  const captainRides = rides.filter((ride) => ride.captainId === user.id)

  let filteredRides = captainRides

  if (filter !== "all") {
    filteredRides = filteredRides.filter((ride) => ride.status === filter)
  }

  if (timeFilter !== "all") {
    const now = new Date()
    const filterDate = new Date()

    switch (timeFilter) {
      case "today":
        filterDate.setHours(0, 0, 0, 0)
        break
      case "week":
        filterDate.setDate(now.getDate() - 7)
        break
      case "month":
        filterDate.setMonth(now.getMonth() - 1)
        break
    }

    filteredRides = filteredRides.filter((ride) => new Date(ride.createdAt) >= filterDate)
  }

  const totalEarnings = filteredRides
    .filter((ride) => ride.status === "completed")
    .reduce((sum, ride) => sum + ride.fare, 0)

  const completedRides = filteredRides.filter((ride) => ride.status === "completed").length

  return (
    <div className="page-content">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ padding: "0.5rem" }}>
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">Ride History</h1>
      </div>

      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Earnings Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <TrendingUp size={24} className="mx-auto mb-2" style={{ color: "var(--success)" }} />
            <p className="text-2xl font-bold" style={{ color: "var(--success)" }}>
              ₹{totalEarnings}
            </p>
            <p className="text-sm text-secondary">Total Earnings</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Car size={24} className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
            <p className="text-2xl font-bold" style={{ color: "var(--primary)" }}>
              {completedRides}
            </p>
            <p className="text-sm text-secondary">Completed Rides</p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={16} />
          <span className="font-semibold">Filters</span>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-semibold mb-2">Status</p>
            <div className="flex gap-2 overflow-x-auto">
              {["all", "completed", "cancelled", "accepted"].map((status) => (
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

          <div>
            <p className="text-sm font-semibold mb-2">Time Period</p>
            <div className="flex gap-2 overflow-x-auto">
              {["all", "today", "week", "month"].map((period) => (
                <button
                  key={period}
                  className={`btn ${timeFilter === period ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setTimeFilter(period)}
                  style={{ whiteSpace: "nowrap" }}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
          </div>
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
                    <h4 className="font-semibold">{ride.customerName}</h4>
                    <p className="text-sm text-secondary">{ride.customerPhone}</p>
                  </div>
                </div>
                <span className={`ride-status status-${ride.status}`}>{ride.status}</span>
              </div>

              <div className="text-sm mb-3">
                <p>
                  <strong>From:</strong> {ride.pickup.name}
                </p>
                <p>
                  <strong>To:</strong> {ride.dropoff.name}
                </p>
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
                  <p className="text-secondary">Earnings</p>
                  <p className="font-semibold" style={{ color: "var(--success)" }}>
                    ₹{ride.status === "completed" ? ride.fare : 0}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="card text-center py-8">
            <Calendar size={48} className="mx-auto mb-4 text-secondary" />
            <h3 className="font-semibold mb-2">No rides found</h3>
            <p className="text-secondary">No rides match your current filters.</p>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}

export default CaptainHistory
