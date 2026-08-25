import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './BookingConfirmation.css'

const API_URL = 'https://salonbook-q3zw.onrender.com/api'

function BookingConfirmation() {
  const { id } = useParams()

  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          `${API_URL}/bookings/${id}`,
          {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Booking not found')
        }

        const data = await response.json()

        setBooking(data)

      } catch (error) {
        console.error(error)
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBooking()
  }, [id])

  if (loading) {
    return (
      <main className="booking-confirmation-page">
        <p>Loading booking...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="booking-confirmation-page">
        <p className="booking-confirmation-error">
          {error}
        </p>
      </main>
    )
  }

  return (
    <main className="booking-confirmation-page">

      <section className="booking-confirmation-card">

        <div className="booking-success-icon">
          ✓
        </div>

        <h1>Booking Confirmed!</h1>

        <p className="booking-confirmation-subtitle">
          Your appointment has been booked successfully.
        </p>

        <div className="booking-confirmation-details">

          <h2>
            {booking.salon.name}
          </h2>

          <p className="confirmation-location">
            📍 {booking.salon.location}
          </p>

          <div className="confirmation-service">

            <h3>
              {booking.service.name}
            </h3>

            <p>
              {booking.service.description}
            </p>

          </div>

          <div className="confirmation-info">

            <div>
              <span>📅 Date</span>
              <strong>{booking.date}</strong>
            </div>

            <div>
              <span>🕐 Time</span>
              <strong>{booking.time}</strong>
            </div>

            <div>
              <span>💰 Price</span>
              <strong>₹{booking.service.price}</strong>
            </div>

            <div>
              <span>📋 Status</span>
              <strong>{booking.status}</strong>
            </div>

          </div>

          <div className="confirmation-customer">

            <h3>Customer Details</h3>

            <p>
              <strong>Name:</strong> {booking.customerName}
            </p>

            <p>
              <strong>Phone:</strong> {booking.customerPhone}
            </p>

          </div>

        </div>

        <div className="confirmation-actions">

          <Link
            to="/"
            className="confirmation-home-button"
          >
            Back to Home
          </Link>

          <Link
            to="/salons"
            className="confirmation-salons-button"
          >
            Browse Salons
          </Link>

        </div>

      </section>

    </main>
  )
}

export default BookingConfirmation