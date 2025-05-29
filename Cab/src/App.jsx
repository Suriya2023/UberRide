import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { ThemeProvider } from "./contexts/ThemeContext"
import { UserProvider } from "./contexts/UserContext"
import { RideProvider } from "./contexts/RideContext"
import AuthPage from "./pages/AuthPage"
import CustomerDashboard from "./pages/customer/CustomerDashboard"
import CustomerBooking from "./pages/customer/CustomerBooking"
import CustomerProfile from "./pages/customer/CustomerProfile"
import CustomerHistory from "./pages/customer/CustomerHistory"
import CaptainDashboard from "./pages/captain/CaptainDashboard"
import CaptainProfile from "./pages/captain/CaptainProfile"
import CaptainHistory from "./pages/captain/CaptainHistory"
import CaptainNavigation from "./pages/captain/CaptainNavigation"
import ThemeToggle from "./components/common/ThemeToggle"
import ProtectedRoute from "./components/common/ProtectedRoute"

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <RideProvider>
          <Router>
            <div className="mobile-container">
              <ThemeToggle />
              <Routes>
                <Route path="/auth" element={<AuthPage />} />
                <Route
                  path="/customer/*"
                  element={
                    <ProtectedRoute role="customer">
                      <Routes>
                        <Route path="dashboard" element={<CustomerDashboard />} />
                        <Route path="booking" element={<CustomerBooking />} />
                        <Route path="profile" element={<CustomerProfile />} />
                        <Route path="history" element={<CustomerHistory />} />
                      </Routes>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/captain/*"
                  element={
                    <ProtectedRoute role="captain">
                      <Routes>
                        <Route path="dashboard" element={<CaptainDashboard />} />
                        <Route path="profile" element={<CaptainProfile />} />
                        <Route path="history" element={<CaptainHistory />} />
                        <Route path="navigation/:rideId" element={<CaptainNavigation />} />
                      </Routes>
                    </ProtectedRoute>
                  }
                />
                <Route path="/" element={<Navigate to="/auth" replace />} />
              </Routes>
            </div>
          </Router>
        </RideProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

export default App
