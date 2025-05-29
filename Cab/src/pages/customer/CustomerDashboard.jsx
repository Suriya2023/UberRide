"use client"
import { Link } from "react-router-dom"
import { Car, Bike } from "lucide-react"
import { useUser } from "../../contexts/UserContext"
import { useRide } from "../../contexts/RideContext"
import BottomNavigation from "../../components/common/BottomNavigation"
import MapComponent from "../../components/common/MapComponent"

const CustomerDashboard = () => {
  const { user } = useUser()
  const { rides } = useRide()

  const userRides = rides.filter((ride) => ride.customerId === user.id)
  const recentRides = userRides.slice(0, 3)
  const activeRide = userRides.find((ride) => ["pending", "accepted"].includes(ride.status))

  return (
    <div className="page-content">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Hello, {user.name}!</h1>
        <p className="text-secondary">Where would you like to go today?</p>
      </div>

      {activeRide && (
        <div className="card mb-6" style={{ borderColor: "var(--primary)", borderWidth: "2px" }}>
          <h3 className="font-semibold mb-2">Active Ride</h3>
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="text-sm text-secondary">From: {activeRide.pickup.name}</p>
              <p className="text-sm text-secondary">To: {activeRide.dropoff.name}</p>
            </div>
            <span className={`ride-status status-${activeRide.status}`}>{activeRide.status}</span>
          </div>
          <MapComponent pickup={activeRide.pickup} dropoff={activeRide.dropoff} showRoute={true} />
          {activeRide.status === "accepted" && (
            <div className="mt-3 p-3 bg-green-50 rounded-lg">
              <p className="text-sm font-semibold">Captain: {activeRide.captainName}</p>
              <p className="text-sm text-secondary">Phone: {activeRide.captainPhone}</p>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Link to="/customer/booking" className="card text-center" style={{ textDecoration: "none", color: "inherit" }}>
          <Car size={32} className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
          <h3 className="font-semibold">Book Car</h3>
          <p className="text-sm text-secondary">4-wheeler rides</p>
        </Link>

        <Link to="/customer/booking" className="card text-center" style={{ textDecoration: "none", color: "inherit" }}>
          <Bike size={32} className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
          <h3 className="font-semibold">Book Bike</h3>
          <p className="text-sm text-secondary">2-wheeler rides</p>
        </Link>
      </div>

      <div className="card mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Recent Rides</h3>
          <Link to="/customer/history" className="text-sm" style={{ color: "var(--primary)" }}>
            View All
          </Link>
        </div>

        {recentRides.length > 0 ? (
          <div className="space-y-3">
            {recentRides.map((ride) => (
              <div key={ride.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {ride.vehicleType === "two-wheeler" ? <Bike size={20} /> : <Car size={20} />}
                  <div>
                    <p className="font-semibold text-sm">
                      {ride.pickup.name} → {ride.dropoff.name}
                    </p>
                    <p className="text-xs text-secondary">{new Date(ride.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{ride.fare}</p>
                  <span className={`ride-status status-${ride.status}`}>{ride.status}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-secondary py-4">No rides yet</p>
        )}
      </div>

      <div className="card">
        <h3 className="font-semibold mb-3">Quick Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold" style={{ color: "var(--primary)" }}>
              {userRides.length}
            </p>
            <p className="text-sm text-secondary">Total Rides</p>
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: "var(--success)" }}>
              ₹{userRides.reduce((sum, ride) => sum + ride.fare, 0)}
            </p>
            <p className="text-sm text-secondary">Total Spent</p>
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: "var(--warning)" }}>
              4.8
            </p>
            <p className="text-sm text-secondary">Rating</p>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default CustomerDashboard
