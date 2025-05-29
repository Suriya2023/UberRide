export const generateMockRides = () => {
  const statuses = ["pending", "accepted", "completed", "cancelled"]
  const vehicleTypes = ["two-wheeler", "four-wheeler"]
  const locations = [
    { name: "Downtown Plaza", lat: 28.6139, lng: 77.209 },
    { name: "Tech Park", lat: 28.6129, lng: 77.2295 },
    { name: "Airport", lat: 28.5562, lng: 77.1 },
    { name: "Mall Road", lat: 28.6692, lng: 77.2265 },
    { name: "Central Station", lat: 28.6448, lng: 77.2167 },
  ]

  const rides = []
  for (let i = 0; i < 10; i++) {
    const pickup = locations[Math.floor(Math.random() * locations.length)]
    const dropoff = locations[Math.floor(Math.random() * locations.length)]
    const vehicleType = vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)]
    const distance = Math.round((Math.random() * 20 + 2) * 10) / 10

    rides.push({
      id: (Date.now() - i * 1000000).toString(),
      customerId: "customer1",
      captainId: Math.random() > 0.5 ? "captain1" : null,
      pickup: pickup,
      dropoff: dropoff,
      vehicleType: vehicleType,
      distance: distance,
      fare: vehicleType === "two-wheeler" ? 20 + distance * 8 : 50 + distance * 15,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date(Date.now() - i * 86400000).toISOString(),
      customerName: "John Doe",
      customerPhone: "+91 98765 43210",
      captainName: Math.random() > 0.5 ? "Captain Smith" : null,
      captainPhone: Math.random() > 0.5 ? "+91 87654 32109" : null,
    })
  }
  return rides
}

export const mockUsers = {
  customer: {
    id: "customer1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 98765 43210",
    role: "customer",
    avatar: null,
  },
  captain: {
    id: "captain1",
    name: "Captain Smith",
    email: "captain@example.com",
    phone: "+91 87654 32109",
    role: "captain",
    avatar: null,
    vehicleType: "four-wheeler",
    vehicleNumber: "DL 01 AB 1234",
    rating: 4.8,
    totalRides: 1250,
  },
}
