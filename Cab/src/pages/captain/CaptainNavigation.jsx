"use client"

import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Navigation, Phone, MessageCircle, CheckCircle } from "lucide-react"
import { useRide } from "../../contexts/RideContext"
import MapComponent from "../../components/common/MapComponent"

const CaptainNavigation = () => {
  const navigate = useNavigate()
  const { rideId } = useParams()
  const { rides, completeRide, setActiveRide } = useRide()

  const [currentStep, setCurrentStep] = useState("pickup") // pickup, enroute, dropoff
  const [timer, setTimer] = useState(0)

  const ride = rides.find((r) => r.id === rideId)

  useEffect(() => {
    if (!ride) {
      navigate("/captain/dashboard")
      return
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [ride, navigate])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleNextStep = () => {
    if (currentStep === "pickup") {
      setCurrentStep("enroute")
    } else if (currentStep === "enroute") {
      setCurrentStep("dropoff")
    } else {
      handleCompleteRide()
    }
  }

  const handleCompleteRide = () => {
    completeRide(rideId)
    setActiveRide(null)
    navigate("/captain/dashboard")
  }

  if (!ride) {
    return (
      <div className="page-content">
        <div className="card text-center">
          <h3 className="font-semibold mb-2">Ride not found</h3>
          <button className="btn btn-primary" onClick={() => navigate("/captain/dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const getStepTitle = () => {
    switch (currentStep) {
      case "pickup":
        return "Navigate to Pickup"
      case "enroute":
        return "En Route to Destination"
      case "dropoff":
        return "Arrived at Destination"
      default:
        return "Navigation"
    }
  }

  const getStepDescription = () => {
    switch (currentStep) {
      case "pickup":
        return `Head to ${ride.pickup.name} to pick up ${ride.customerName}`
      case "enroute":
        return `Taking ${ride.customerName} to ${ride.dropoff.name}`
      case "dropoff":
        return `Drop off ${ride.customerName} at ${ride.dropoff.name}`
      default:
        return ""
    }
  }

  const getButtonText = () => {
    switch (currentStep) {
      case "pickup":
        return "Arrived at Pickup"
      case "enroute":
        return "Arrived at Destination"
      case "dropoff":
        return "Complete Ride"
      default:
        return "Continue"
    }
  }

  return (
    <div className="page-content">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/captain/dashboard")}
          className="btn btn-secondary"
          style={{ padding: "0.5rem" }}
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold">{getStepTitle()}</h1>
          <p className="text-sm text-secondary">Trip time: {formatTime(timer)}</p>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Navigation size={24} style={{ color: "var(--primary)" }} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">{ride.customerName}</h3>
            <p className="text-sm text-secondary">{getStepDescription()}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button className="btn btn-secondary flex-1">
            <Phone size={16} />
            Call
          </button>
          <button className="btn btn-secondary flex-1">
            <MessageCircle size={16} />
            Message
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div className={`p-2 rounded-lg ${currentStep === "pickup" ? "bg-blue-100" : "bg-gray-100"}`}>
            <div
              className={`w-6 h-6 rounded-full mx-auto mb-1 flex items-center justify-center ${
                currentStep === "pickup"
                  ? "bg-blue-500 text-white"
                  : ["enroute", "dropoff"].includes(currentStep)
                    ? "bg-green-500 text-white"
                    : "bg-gray-300"
              }`}
            >
              {["enroute", "dropoff"].includes(currentStep) ? <CheckCircle size={12} /> : "1"}
            </div>
            <p className="font-semibold">Pickup</p>
          </div>
          <div className={`p-2 rounded-lg ${currentStep === "enroute" ? "bg-blue-100" : "bg-gray-100"}`}>
            <div
              className={`w-6 h-6 rounded-full mx-auto mb-1 flex items-center justify-center ${
                currentStep === "enroute"
                  ? "bg-blue-500 text-white"
                  : currentStep === "dropoff"
                    ? "bg-green-500 text-white"
                    : "bg-gray-300"
              }`}
            >
              {currentStep === "dropoff" ? <CheckCircle size={12} /> : "2"}
            </div>
            <p className="font-semibold">En Route</p>
          </div>
          <div className={`p-2 rounded-lg ${currentStep === "dropoff" ? "bg-blue-100" : "bg-gray-100"}`}>
            <div
              className={`w-6 h-6 rounded-full mx-auto mb-1 flex items-center justify-center ${
                currentStep === "dropoff" ? "bg-blue-500 text-white" : "bg-gray-300"
              }`}
            >
              3
            </div>
            <p className="font-semibold">Drop Off</p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="font-semibold mb-3">Route</h3>
        <MapComponent pickup={ride.pickup} dropoff={ride.dropoff} showRoute={true} />
      </div>

      <div className="card mb-6">
        <h3 className="font-semibold mb-3">Trip Details</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-secondary">Customer:</span>
            <span className="font-semibold">{ride.customerName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">Phone:</span>
            <span className="font-semibold">{ride.customerPhone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">Distance:</span>
            <span className="font-semibold">{ride.distance} km</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">Vehicle:</span>
            <span className="font-semibold capitalize">{ride.vehicleType.replace("-", " ")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">Fare:</span>
            <span className="font-semibold" style={{ color: "var(--success)" }}>
              ₹{ride.fare}
            </span>
          </div>
        </div>
      </div>

      <button className="btn btn-primary btn-full" onClick={handleNextStep}>
        {getButtonText()}
      </button>
    </div>
  )
}

export default CaptainNavigation
