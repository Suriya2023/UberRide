"use client"

import { useEffect, useRef } from "react"
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet"
import L from "leaflet"

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

const MapComponent = ({ pickup, dropoff, showRoute = false, center, zoom = 13 }) => {
  const mapRef = useRef()

  const defaultCenter = center || [28.6139, 77.209] // Delhi coordinates

  const pickupPosition = pickup ? [pickup.lat, pickup.lng] : null
  const dropoffPosition = dropoff ? [dropoff.lat, dropoff.lng] : null

  useEffect(() => {
    if (mapRef.current && pickupPosition && dropoffPosition) {
      const map = mapRef.current
      const group = new L.featureGroup([L.marker(pickupPosition), L.marker(dropoffPosition)])
      map.fitBounds(group.getBounds().pad(0.1))
    }
  }, [pickupPosition, dropoffPosition])

  return (
    <div className="map-container">
      <MapContainer center={defaultCenter} zoom={zoom} style={{ height: "100%", width: "100%" }} ref={mapRef}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {pickupPosition && (
          <Marker position={pickupPosition}>
            <Popup>
              <strong>Pickup Location</strong>
              {pickup?.name && <br />}
              {pickup?.name}
            </Popup>
          </Marker>
        )}

        {dropoffPosition && (
          <Marker position={dropoffPosition}>
            <Popup>
              <strong>Drop Location</strong>
              {dropoff?.name && <br />}
              {dropoff?.name}
            </Popup>
          </Marker>
        )}

        {showRoute && pickupPosition && dropoffPosition && (
          <Polyline positions={[pickupPosition, dropoffPosition]} color="blue" weight={4} opacity={0.7} />
        )}
      </MapContainer>
    </div>
  )
}

export default MapComponent
