import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './Booking.css'

const API_URL = 'https://salonbook-q3zw.onrender.com/api'

function Booking() {
  const { salonId, serviceId } = useParams()
  const navigate = useNavigate()

  const [salon, setSalon] = useState(null)
  const [service, setService] = useState(null)

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        // Fetch salon details
        const salonResponse = await fetch(
          `${API_URL}/salons/${salonId}`
        )

        if (!salonResponse.ok) {
          throw new Error('Salon not found')
        }

        const salonData = await salonResponse.json()
        setSalon(salonData)

        // Fetch services belonging to this salon
        const servicesResponse = await fetch(
          `${API_URL}/services?salon=${salonId}`
        )

        if (!servicesResponse.ok) {
          throw new Error('Services not found')
        }

        const servicesData = await servicesResponse.json()

        const selectedService = servicesData.find(
          (service) => service._id === serviceId
        )

        if (!selectedService) {
          throw new Error('Service not found')
        }

        setService(selectedService)

      } catch (error) {
        console.error(error)
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBookingDetails()
  }, [salonId, serviceId])

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login before booking an appointment')
      }

      const response = await fetch(
        `${API_URL}/bookings`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },

          body: JSON.stringify({
            customerName,
            customerPhone,
            salon: salonId,
            service: serviceId,
            date,
            time
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to create booking'
        )
      }

      navigate(`/booking-confirmation/${data._id}`)

    } catch (error) {
      console.error(error)
      setError(error.message)
    }
  }

  if (loading) {
    return (
      <main className="booking-page">
        <p>Loading booking details...</p>
      </main>
    )
  }

  if (error && !salon) {
    return (
      <main className="booking-page">
        <p className="booking-error">
          {error}
        </p>
      </main>
    )
  }

  return (
    <main className="booking-page">

      <h1 className="booking-title">
        Book Your Appointment
      </h1>

      <p className="booking-subtitle">
        Schedule your salon service
      </p>

      <div className="booking-container">

        {/* Service Summary */}

        <section className="booking-summary">

          <h2>
            {salon.name}
          </h2>

          <p className="booking-location">
            📍 {salon.location}
          </p>

          <h3 className="booking-service-name">
            {service.name}
          </h3>

          <p className="booking-service-description">
            {service.description}
          </p>

          <div className="booking-service-info">

            <span className="booking-duration">
              ⏱️ {service.duration} minutes
            </span>

            <span className="booking-price">
              ₹{service.price}
            </span>

          </div>

        </section>


        {/* Booking Form */}

        <section className="booking-form-card">

          <h2>
            Customer Details
          </h2>

          <form
            className="booking-form"
            onSubmit={handleSubmit}
          >

            <div className="booking-field">

              <label>
                Customer Name
              </label>

              <input
                type="text"
                value={customerName}
                onChange={(event) =>
                  setCustomerName(event.target.value)
                }
                placeholder="Enter your name"
                required
              />

            </div>


            <div className="booking-field">

              <label>
                Phone Number
              </label>

              <input
                type="tel"
                value={customerPhone}
                onChange={(event) =>
                  setCustomerPhone(event.target.value)
                }
                placeholder="Enter your phone number"
                required
              />

            </div>


            <div className="booking-field">

              <label>
                Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(event) =>
                  setDate(event.target.value)
                }
                required
              />

            </div>


            <div className="booking-field">

              <label>
                Time
              </label>

              <input
                type="time"
                value={time}
                onChange={(event) =>
                  setTime(event.target.value)
                }
                required
              />

            </div>


            <button
              type="submit"
              className="booking-button"
            >
              Confirm Booking
            </button>

          </form>

          {success && (
            <p className="booking-success">
              ✓ {success}
            </p>
          )}

          {error && (
            <p className="booking-error">
              {error}
            </p>
          )}

        </section>

      </div>

    </main>
  )
}

export default Booking