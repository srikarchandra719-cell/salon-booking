import { Routes, Route } from 'react-router-dom'

import Home from '../pages/public/Home'
import Salons from '../pages/public/Salons'
import SalonDetails from '../pages/public/SalonDetails'
import Services from '../pages/public/Services'
import About from '../pages/public/About'
import Booking from '../pages/public/Booking'
import BookingConfirmation from '../pages/public/BookingConfirmation'
import MyBookings from '../pages/public/MyBookings'
import Login from '../pages/public/Login'
import Register from '../pages/public/Register'
import OwnerSetup from '../pages/owner/OwnerSetup'
import OwnerDashboard from '../pages/owner/OwnerDashboard'

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/salons" element={<Salons />} />

      <Route
        path="/salons/:id"
        element={<SalonDetails />}
      />

      <Route
        path="/services"
        element={<Services />}
      />

      <Route
  path="/about"
  element={<About />}
/>

      {/* Booking */}
      <Route
        path="/booking/:salonId/:serviceId"
        element={<Booking />}
      />

      {/* Booking Confirmation */}
      <Route
        path="/booking-confirmation/:id"
        element={<BookingConfirmation />}
      />

      <Route
        path="/my-bookings"
        element={<MyBookings />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Owner */}
      <Route
        path="/owner/setup"
        element={<OwnerSetup />}
      />

      <Route
        path="/owner/dashboard"
        element={<OwnerDashboard />}
      />

    </Routes>
  )
}

export default AppRoutes