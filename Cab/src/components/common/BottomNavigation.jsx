"use client"
import { Link, useLocation } from "react-router-dom"
import { Home, MapPin, User, Clock } from "lucide-react"
import { useUser } from "../../contexts/UserContext"

const BottomNavigation = () => {
  const location = useLocation()
  const { user } = useUser()

  const customerNavItems = [
    { path: "/customer/dashboard", icon: Home, label: "Home" },
    { path: "/customer/booking", icon: MapPin, label: "Book" },
    { path: "/customer/history", icon: Clock, label: "History" },
    { path: "/customer/profile", icon: User, label: "Profile" },
  ]

  const captainNavItems = [
    { path: "/captain/dashboard", icon: Home, label: "Home" },
    { path: "/captain/history", icon: Clock, label: "History" },
    { path: "/captain/profile", icon: User, label: "Profile" },
  ]

  const navItems = user?.role === "customer" ? customerNavItems : captainNavItems

  return (
    <nav className="bottom-nav">
      <div className="nav-items">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          return (
            <Link key={item.path} to={item.path} className={`nav-item ${isActive ? "active" : ""}`}>
              <Icon size={20} className="nav-icon" />
              <span className="nav-label">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNavigation
