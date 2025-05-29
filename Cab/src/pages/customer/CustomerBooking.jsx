"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { MapPin, Car, Bike, ArrowLeft } from "lucide-react"
import { useUser } from "../../contexts/UserContext"
import { useRide } from "../../contexts/RideContext"
import BottomNavigation from "../../components/common/BottomNavigation"
import MapComponent from "../../components/common/MapComponent"

const CustomerBooking = () => {
  const navigate = useNavigate()
  const { user } = useUser()
  const { createRide, calculateFare } = useRide()

  const [step, setStep] = useState(1)
  const [vehicleType, setVehicleType] = useState("")
  const [pickup, setPickup] = useState("")
  const [dropoff, setDropoff] = useState("")
  const [selectedPickup, setSelectedPickup] = useState(null)
  const [selectedDropoff, setSelectedDropoff] = useState(null)
  const [isBooking, setIsBooking] = useState(false)

  const mockLocations = [
    { id: 1, name: "Downtown Plaza", lat: 28.6139, lng: 77.209 },
    { id: 2, name: "Tech Park", lat: 28.6129, lng: 77.2295 },
    { id: 3, name: "Airport", lat: 28.5562, lng: 77.1 },
    { id: 4, name: "Mall Road", lat: 28.6692, lng: 77.2265 },
    { id: 5, name: "Central Station", lat: 28.6448, lng: 77.2167 },
  ]

  const filteredPickupLocations = mockLocations.filter((loc) => loc.name.toLowerCase().includes(pickup.toLowerCase()))

  const filteredDropoffLocations = mockLocations.filter((loc) => loc.name.toLowerCase().includes(dropoff.toLowerCase()))

  const distance = selectedPickup && selectedDropoff ? Math.round((Math.random() * 20 + 2) * 10) / 10 : 0

  const fare = vehicleType && distance ? calculateFare(vehicleType, distance) : 0

  const handleBookRide = async () => {
    if (!vehicleType || !selectedPickup || !selectedDropoff) return

    setIsBooking(true)

    // Simulate booking delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const rideData = {
      customerId: user.id,
      customerName: user.name,
      customerPhone: user.phone,
      pickup: selectedPickup,
      dropoff: selectedDropoff,
      vehicleType,
      distance,
    }

    createRide(rideData)
    setIsBooking(false)
    navigate("/customer/dashboard")
  }

  return (
    <div className="page-content">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ padding: "0.5rem" }}>
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">Book a Ride</h1>
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Choose Vehicle Type</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                className={`card ${vehicleType === "two-wheeler" ? "border-primary" : ""}`}
                onClick={() => setVehicleType("two-wheeler")}
                style={{
                  borderColor: vehicleType === "two-wheeler" ? "var(--primary)" : "var(--border)",
                  borderWidth: "2px",
                }}
              >
                <div className="text-center">
                  <Bike size={32} className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
                  <h4 className="font-semibold">Two Wheeler</h4>
                  <p className="text-sm text-secondary">₹8/km + ₹20 base</p>
                </div>
              </button>

              <button
                className={`card ${vehicleType === "four-wheeler" ? "border-primary" : ""}`}
                onClick={() => setVehicleType("four-wheeler")}
                style={{
                  borderColor: vehicleType === "four-wheeler" ? "var(--primary)" : "var(--border)",
                  borderWidth: "2px",
                }}
              >
                <div className="text-center">
                  <Car size={32} className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
                  <h4 className="font-semibold">Four Wheeler</h4>
                  <p className="text-sm text-secondary">₹15/km + ₹50 base</p>
                </div>
              </button>
            </div>
          </div>

          {vehicleType && (
            <button className="btn btn-primary btn-full" onClick={() => setStep(2)}>
              Continue
            </button>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Pickup Location</h3>
            <div className="form-group">
              <input
                type="text"
                className="input"
                placeholder="Search pickup location..."
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
            </div>

            {pickup && filteredPickupLocations.length > 0 && (
              <div className="space-y-2">
                {filteredPickupLocations.map((location) => (
                  <button
                    key={location.id}
                    className={`w-full p-3 text-left rounded-lg border ${
                      selectedPickup?.id === location.id ? "border-primary bg-blue-50" : "border-gray-200"
                    }`}
                    onClick={() => {
                      setSelectedPickup(location)
                      setPickup(location.name)
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{location.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="font-semibold mb-4">Drop Location</h3>
            <div className="form-group">
              <input
                type="text"
                className="input"
                placeholder="Search drop location..."
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
              />
            </div>

            {dropoff && filteredDropoffLocations.length > 0 && (
              <div className="space-y-2">
                {filteredDropoffLocations.map((location) => (
                  <button
                    key={location.id}
                    className={`w-full p-3 text-left rounded-lg border ${
                      selectedDropoff?.id === location.id ? "border-primary bg-blue-50" : "border-gray-200"
                    }`}
                    onClick={() => {
                      setSelectedDropoff(location)
                      setDropoff(location.name)
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{location.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {selectedPickup && selectedDropoff && (
            <>
              <MapComponent pickup={selectedPickup} dropoff={selectedDropoff} showRoute={true} />

              <button className="btn btn-primary btn-full" onClick={() => setStep(3)}>
                Continue
              </button>
            </>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Ride Summary</h3>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-secondary">Vehicle Type:</span>
                <span className="font-semibold capitalize">{vehicleType.replace("-", " ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">From:</span>
                <span className="font-semibold">{selectedPickup?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">To:</span>
                <span className="font-semibold">{selectedDropoff?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Distance:</span>
                <span className="font-semibold">{distance} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Estimated Time:</span>
                <span className="font-semibold">{Math.round(distance * 3)} mins</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total Fare:</span>
                <span className="font-bold" style={{ color: "var(--primary)" }}>
                  ₹{fare}
                </span>
              </div>
            </div>

            <MapComponent pickup={selectedPickup} dropoff={selectedDropoff} showRoute={true} />
          </div>

          <div className="flex gap-3">
            <button className="btn btn-secondary flex-1" onClick={() => setStep(2)}>
              Back
            </button>
            <button className="btn btn-primary flex-1" onClick={handleBookRide} disabled={isBooking}>
              {isBooking ? (
                <div className="flex items-center gap-2">
                  <div className="spinner"></div>
                  Booking...
                </div>
              ) : (
                "Book Ride"
              )}
            </button>
          </div>
        </div>
      )}

      <BottomNavigation />
    </div>
  )
}

export default CustomerBooking
