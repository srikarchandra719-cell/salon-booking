import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './MyBookings.css'

const API_URL = 'https://salonbook-q3zw.onrender.com/api'

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token')

        if (!token) {
          throw new Error('Please login to view your bookings')
        }

        const response = await fetch(
          `${API_URL}/bookings/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch bookings')
        }

        const data = await response.json()

        setBookings(data)

      } catch (error) {
        console.error(error)
        setError(error.message || 'Failed to load bookings')
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])


  const handleCancelBooking = async (bookingId) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (!confirmed) {
      return
    }

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login to cancel your booking')
      }

      const response = await fetch(
        `${API_URL}/bookings/${bookingId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to cancel booking'
        )
      }

      // Remove cancelled booking from the list
      setBookings((currentBookings) =>
        currentBookings.filter(
          (booking) => booking._id !== bookingId
        )
      )

    } catch (error) {
      console.error(error)
      alert(error.message)
    }
  }


  if (loading) {
    return (
      <main className="my-bookings-page">
        <p className="bookings-message">
          Loading bookings...
        </p>
      </main>
    )
  }


  if (error) {
    return (
      <main className="my-bookings-page">
        <p className="bookings-error">
          {error}
        </p>
      </main>
    )
  }


  return (
    <main className="my-bookings-page">

      <div className="my-bookings-header">

        <h1>
          My Bookings
        </h1>

        <p>
          View and manage your salon appointments
        </p>

      </div>


      {bookings.length === 0 ? (

        <div className="no-bookings">

          <h2>
            No Bookings Yet
          </h2>

          <p>
            You haven't made any salon bookings yet.
          </p>

          <Link
            to="/salons"
            className="browse-salons-button"
          >
            Browse Salons
          </Link>

        </div>

      ) : (

        <div className="bookings-list">

          {bookings.map((booking) => (

            <article
              className="booking-card"
              key={booking._id}
            >

              <div className="booking-card-header">

                <div>

                  <h2>
                    {booking.salon.name}
                  </h2>

                  <p className="booking-location">
                    📍 {booking.salon.location}
                  </p>

                </div>

                <span
                  className={`booking-status ${booking.status.toLowerCase()}`}
                >
                  {booking.status}
                </span>

              </div>


              <div className="booking-card-body">

                <div className="booking-service">

                  <h3>
                    {booking.service.name}
                  </h3>

                  <p>
                    {booking.service.description}
                  </p>

                </div>


                <div className="booking-details">

                  <div>
                    <span>
                      Date
                    </span>

                    <strong>
                      📅 {booking.date}
                    </strong>
                  </div>


                  <div>
                    <span>
                      Time
                    </span>

                    <strong>
                      🕐 {booking.time}
                    </strong>
                  </div>


                  <div>
                    <span>
                      Duration
                    </span>

                    <strong>
                      ⏱️ {booking.service.duration} min
                    </strong>
                  </div>


                  <div>
                    <span>
                      Price
                    </span>

                    <strong>
                      ₹{booking.service.price}
                    </strong>
                  </div>

                </div>

              </div>


              <div className="booking-card-footer">

                <Link
                  to={`/booking-confirmation/${booking._id}`}
                  className="view-booking-button"
                >
                  View Booking
                </Link>


                {booking.status === 'Pending' && (

                  <button
                    className="cancel-booking-button"
                    onClick={() =>
                      handleCancelBooking(booking._id)
                    }
                  >
                    Cancel Booking
                  </button>

                )}

              </div>

            </article>

          ))}

        </div>

      )}

    </main>
  )
}

export default MyBookings