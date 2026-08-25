import { useEffect, useState } from 'react'
import './OwnerDashboard.css'

const API_URL = 'https://salonbook-q3zw.onrender.com/api'

function OwnerDashboard() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchOwnerBookings = async () => {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login as a salon owner')
      }

      const response = await fetch(
        `${API_URL}/bookings/owner`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to fetch bookings'
        )
      }

      setBookings(data)

    } catch (error) {
      console.error(error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOwnerBookings()
  }, [])

  const handleAccept = async (bookingId) => {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login as a salon owner')
      }

      const response = await fetch(
        `${API_URL}/bookings/${bookingId}/accept`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to accept booking'
        )
      }

      fetchOwnerBookings()

    } catch (error) {
      console.error(error)
      setError(error.message)
    }
  }

  const handleReject = async (bookingId) => {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login as a salon owner')
      }

      const response = await fetch(
        `${API_URL}/bookings/${bookingId}/reject`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to reject booking'
        )
      }

      fetchOwnerBookings()

    } catch (error) {
      console.error(error)
      setError(error.message)
    }
  }

  const pendingBookings = bookings.filter(
    (booking) => booking.status === 'Pending'
  )

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === 'Confirmed'
  )

  const rejectedBookings = bookings.filter(
    (booking) => booking.status === 'Rejected'
  )

  if (loading) {
    return (
      <main className="owner-dashboard">
        <h1>Owner Dashboard</h1>
        <p>Loading bookings...</p>
      </main>
    )
  }

  return (
    <main className="owner-dashboard">

      <div className="dashboard-header">

        <h1>Owner Dashboard</h1>

        <p>
          Manage your salon bookings from here.
        </p>

      </div>

      {error && (
        <p className="dashboard-error">
          {error}
        </p>
      )}

      <div className="dashboard-stats">

        <div className="stat-card">
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="stat-card">
          <h2>{pendingBookings.length}</h2>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <h2>{confirmedBookings.length}</h2>
          <p>Confirmed</p>
        </div>

        <div className="stat-card">
          <h2>{rejectedBookings.length}</h2>
          <p>Rejected</p>
        </div>

      </div>

      <section className="bookings-section">

        <h2>Customer Bookings</h2>

        {bookings.length === 0 ? (

          <p className="no-bookings">
            No bookings found for your salon.
          </p>

        ) : (

          <div className="bookings-list">

            {bookings.map((booking) => (

              <div
                className="owner-booking-card"
                key={booking._id}
              >

                <div className="booking-info">

                  <h3>
                    {booking.user?.name || 'Customer'}
                  </h3>

                  <p>
                    <strong>Email:</strong>{' '}
                    {booking.user?.email || 'N/A'}
                  </p>

                  <p>
                    <strong>Phone:</strong>{' '}
                    {booking.user?.phone || 'N/A'}
                  </p>

                  <p>
                    <strong>Salon:</strong>{' '}
                    {booking.salon?.name || 'N/A'}
                  </p>

                  <p>
                    <strong>Service:</strong>{' '}
                    {booking.service?.name || 'N/A'}
                  </p>

                  <p>
                    <strong>Date:</strong>{' '}
                    {booking.date || 'N/A'}
                  </p>

                  <p>
                    <strong>Time:</strong>{' '}
                    {booking.time || 'N/A'}
                  </p>

                </div>

                <div className="booking-actions">

                  <span
                    className={`booking-status ${booking.status.toLowerCase()}`}
                  >
                    {booking.status}
                  </span>

                  {booking.status === 'Pending' && (

                    <div className="action-buttons">

                      <button
                        className="accept-button"
                        onClick={() =>
                          handleAccept(booking._id)
                        }
                      >
                        Accept
                      </button>

                      <button
                        className="reject-button"
                        onClick={() =>
                          handleReject(booking._id)
                        }
                      >
                        Reject
                      </button>

                    </div>

                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  )
}

export default OwnerDashboard