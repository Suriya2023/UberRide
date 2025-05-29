"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { generateMockRides } from "../utils/mockData"

const RideContext = createContext()

export const useRide = () => {
  const context = useContext(RideContext)
  if (!context) {
    throw new Error("useRide must be used within a RideProvider")
  }
  return context
}

export const RideProvider = ({ children }) => {
  const [rides, setRides] = useState(() => {
    const savedRides = localStorage.getItem("rides")
    return savedRides ? JSON.parse(savedRides) : generateMockRides()
  })

  const [activeRide, setActiveRide] = useState(null)

  useEffect(() => {
    localStorage.setItem("rides", JSON.stringify(rides))
  }, [rides])

  const createRide = (rideData) => {
    const newRide = {
      id: Date.now().toString(),
      ...rideData,
      status: "pending",
      createdAt: new Date().toISOString(),
      fare: calculateFare(rideData.vehicleType, rideData.distance),
    }
    setRides((prev) => [newRide, ...prev])
    return newRide
  }

  const updateRideStatus = (rideId, status, updates = {}) => {
    setRides((prev) =>
      prev.map((ride) =>
        ride.id === rideId ? { ...ride, status, ...updates, updatedAt: new Date().toISOString() } : ride,
      ),
    )
  }

  const acceptRide = (rideId, captainId) => {
    updateRideStatus(rideId, "accepted", { captainId })
    const ride = rides.find((r) => r.id === rideId)
    setActiveRide({ ...ride, status: "accepted", captainId })
  }

  const completeRide = (rideId) => {
    updateRideStatus(rideId, "completed")
    setActiveRide(null)
  }

  const cancelRide = (rideId) => {
    updateRideStatus(rideId, "cancelled")
    setActiveRide(null)
  }

  const calculateFare = (vehicleType, distance) => {
    const baseFare = vehicleType === "two-wheeler" ? 20 : 50
    const perKmRate = vehicleType === "two-wheeler" ? 8 : 15
    return Math.round(baseFare + distance * perKmRate)
  }

  return (
    <RideContext.Provider
      value={{
        rides,
        activeRide,
        setActiveRide,
        createRide,
        updateRideStatus,
        acceptRide,
        completeRide,
        cancelRide,
        calculateFare,
      }}
    >
      {children}
    </RideContext.Provider>
  )
}
