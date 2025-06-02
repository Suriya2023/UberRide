import React from 'react'
import UberLandingPage from './Component/UberLandingPage'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CabBookingDashboard from "./Component/UberDashboard";
import UberCaptainDashboard from './Component/UberCaptainDashboard'


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<UberLandingPage />} />
      <Route path="/CustomerDashboard" element={<CabBookingDashboard />} />

      <Route path='/UberCaptainDashboard' element={<UberCaptainDashboard />} />
    </Routes>
  );
}

export default App;
