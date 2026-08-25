import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './SalonDetails.css'
import API_URL from '../../services/api'

function SalonDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [salon, setSalon] = useState(null)
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSalon = async () => {
      try {
        // Fetch salon details
        const salonResponse = await fetch(
          `${API_URL}/salons/${id}`
        )

        if (!salonResponse.ok) {
          throw new Error('Salon not found')
        }

        const salonData = await salonResponse.json()
        setSalon(salonData)

        // Fetch services belonging to this salon
        const servicesResponse = await fetch(
          `${API_URL}/services?salon=${id}`
        )

        if (!servicesResponse.ok) {
          throw new Error('Services not found')
        }

        const servicesData = await servicesResponse.json()
        setServices(servicesData)

      } catch (error) {
        console.error(error)
        setError('Failed to load salon')
      } finally {
        setLoading(false)
      }
    }

    fetchSalon()
  }, [id])

  if (loading) {
    return <p>Loading salon...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <main className="salon-details-page">

      {/* Salon information */}

      <section className="salon-details">

        <img
          className="salon-details-image"
          src={salon.image}
          alt={salon.name}
        />

        <div className="salon-details-content">

          <h1>{salon.name}</h1>

          <p className="salon-details-rating">
            ⭐ {salon.rating}
          </p>

          <p className="salon-details-location">
            📍 {salon.location}
          </p>

          <p className="salon-details-description">
            {salon.description}
          </p>

          <p className="salon-details-phone">
            📞 {salon.phone}
          </p>

        </div>

      </section>

      {/* Salon services */}

      <section className="salon-services-section">

        <h2>Services</h2>

        <p className="services-subtitle">
          Choose a service from {salon.name}
        </p>

        <div className="salon-services-grid">

          {services.map((service) => (

            <div
              className="salon-service-card"
              key={service._id}
            >

              <h3>{service.name}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <p className="service-duration">
                ⏱️ {service.duration} minutes
              </p>

              <div className="service-bottom">

                <span className="service-price">
                  ₹{service.price}
                </span>

                <button
                  className="book-button"
                  onClick={() =>
                    navigate(
                      `/booking/${salon._id}/${service._id}`
                    )
                  }
                >
                  Book
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  )
}

export default SalonDetails