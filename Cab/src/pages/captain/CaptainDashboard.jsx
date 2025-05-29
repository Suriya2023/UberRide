"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Navigation, CheckCircle, XCircle } from "lucide-react"
import { useUser } from "../../contexts/UserContext"
import { useRide } from "../../contexts/RideContext"
import BottomNavigation from "../../components/common/BottomNavigation"
import MapComponent from "../../components/common/MapComponent"

const CaptainDashboard = () => {
  const navigate = useNavigate()
  const { user } = useUser()
  const { rides, acceptRide, cancelRide, activeRide, setActiveRide } = useRide()

  const [isOnline, setIsOnline] = useState(true)

  const pendingRides = rides.filter((ride) => ride.status === "pending" && !ride.captainId)

  const captainRides = rides.filter((ride) => ride.captainId === user.id)

  const todayRides = captainRides.filter((ride) => {
    const today = new Date().toDateString()
    const rideDate = new Date(ride.createdAt).toDateString()
    return today === rideDate
  })

  const handleAcceptRide = (rideId) => {
    acceptRide(rideId, user.id)
    const ride = rides.find((r) => r.id === rideId)
    setActiveRide({ ...ride, status: "accepted", captainId: user.id })
  }

  const handleRejectRide = (rideId) => {
    // For demo purposes, we'll just remove it from pending list
    // In real app, this would update the ride status
  }

  const handleStartNavigation = (ride) => {
    navigate(`/captain/navigation/${ride.id}`)
  }

  return (
    <div className="page-content">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Hello, {user.name}!</h1>
          <p className="text-secondary">Ready to earn today?</p>
        </div>
        <button className={`btn ${isOnline ? "btn-success" : "btn-secondary"}`} onClick={() => setIsOnline(!isOnline)}>
          {isOnline ? "Online" : "Offline"}
        </button>
      </div>

      {activeRide && (
        <div className="card mb-6" style={{ borderColor: "var(--primary)", borderWidth: "2px" }}>
          <h3 className="font-semibold mb-3">Active Ride</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">{activeRide.customerName}</p>
                <p className="text-sm text-secondary">{activeRide.customerPhone}</p>
              </div>
              <span className={`ride-status status-${activeRide.status}`}>{activeRide.status}</span>
            </div>

            <div className="text-sm">
              <p>
                <strong>From:</strong> {activeRide.pickup.name}
              </p>
              <p>
                <strong>To:</strong> {activeRide.dropoff.name}
              </p>
              <p>
                <strong>Distance:</strong> {activeRide.distance} km
              </p>
              <p>
                <strong>Fare:</strong> ₹{activeRide.fare}
              </p>
            </div>

            <MapComponent pickup={activeRide.pickup} dropoff={activeRide.dropoff} showRoute={true} />

            <button className="btn btn-primary btn-full" onClick={() => handleStartNavigation(activeRide)}>
              <Navigation size={16} />
              Start Navigation
            </button>
          </div>
        </div>
      )}

      {isOnline && pendingRides.length > 0 && !activeRide && (
        <div className="card mb-6">
          <h3 className="font-semibold mb-4">Incoming Ride Requests</h3>
          <div className="space-y-4">
            {pendingRides.slice(0, 3).map((ride) => (
              <div key={ride.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold">{ride.customerName}</p>
                    <p className="text-sm text-secondary">{ride.customerPhone}</p>
                  </div>
                  <span className="text-lg font-bold" style={{ color: "var(--primary)" }}>
                    ₹{ride.fare}
                  </span>
                </div>

                <div className="text-sm mb-3">
                  <p>
                    <strong>From:</strong> {ride.pickup.name}
                  </p>
                  <p>
                    <strong>To:</strong> {ride.dropoff.name}
                  </p>
                  <p>
                    <strong>Distance:</strong> {ride.distance} km
                  </p>
                  <p>
                    <strong>Vehicle:</strong> {ride.vehicleType.replace("-", " ")}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button className="btn btn-success flex-1" onClick={() => handleAcceptRide(ride.id)}>
                    <CheckCircle size={16} />
                    Accept
                  </button>
                  <button className="btn btn-danger flex-1" onClick={() => handleRejectRide(ride.id)}>
                    <XCircle size={16} />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Today's Summary</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold" style={{ color: "var(--primary)" }}>
              {todayRides.filter((r) => r.status === "completed").length}
            </p>
            <p className="text-sm text-secondary">Rides</p>
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: "var(--success)" }}>
              ₹{todayRides.filter((r) => r.status === "completed").reduce((sum, ride) => sum + ride.fare, 0)}
            </p>
            <p className="text-sm text-secondary">Earnings</p>
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: "var(--warning)" }}>
              {user.rating}
            </p>
            <p className="text-sm text-secondary">Rating</p>
          </div>
        </div>
      </div>

      {!isOnline && (
        <div className="card text-center">
          <h3 className="font-semibold mb-2">You're Offline</h3>
          <p className="text-secondary mb-4">Go online to start receiving ride requests</p>
          <button className="btn btn-primary" onClick={() => setIsOnline(true)}>
            Go Online
          </button>
        </div>
      )}

      <BottomNavigation />
    </div>
  )
}

export default CaptainDashboard
