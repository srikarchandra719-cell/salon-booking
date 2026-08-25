import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './Home.css'
import SalonCard from '../../components/salon/SalonCard'
import ServiceCard from '../../components/salon/ServiceCard'
import { getSalons } from '../../services/salonService'


const services = [
  {
    id: 1,
    name: 'Haircut',
    description: 'Professional haircut and styling',
    price: 200,
    icon: '✂️',
  },
  {
    id: 2,
    name: 'Hair Spa',
    description: 'Relaxing hair treatment and nourishment',
    price: 500,
    icon: '💇',
  },
  {
    id: 3,
    name: 'Facial',
    description: 'Refreshing facial for healthy skin',
    price: 400,
    icon: '🧖',
  },
  {
    id: 4,
    name: 'Makeup',
    description: 'Professional makeup for special occasions',
    price: 800,
    icon: '💄',
  },
]

function Home() {

const navigate = useNavigate()
const [searchTerm, setSearchTerm] = useState('')

const handleSearch = () => {
  const search = searchTerm.trim()

  if (!search) {
    navigate('/salons')
    return
  }

  navigate(`/salons?search=${encodeURIComponent(search)}`)
}

   const [salons, setSalons] = useState([])
    const [selectedService, setSelectedService] = useState(null)


   useEffect(() => {
    const fetchSalons = async () => {
      try {
        const data = await getSalons()
        setSalons(data)
      } catch (error) {
        console.error('Failed to fetch salons:', error)
      }
    }

    fetchSalons()
  }, [])

  const handleViewService = (service) => {
    setSelectedService(service)
  }

  return (
    <main>

      <section className="hero-section">

         <div className="hero-content">

          <p className="hero-small-title">
            BEAUTY & WELLNESS
          </p>

          <h1>
            Find Your
            <span> Perfect Salon</span>
          </h1>

          <p className="hero-description">
            Discover trusted salons near you and book your
            appointment in just a few clicks.
          </p>
          
<div className="search-box">

  <input
    type="text"
    placeholder="Search salons or services..."
    value={searchTerm}
    onChange={(event) =>
      setSearchTerm(event.target.value)
    }
    onKeyDown={(event) => {
      if (event.key === 'Enter') {
        handleSearch()
      }
    }}
  />

  <button onClick={handleSearch}>
    Search
  </button>

</div>

        </div>


      </section>

  <section className="popular-salons">

  <div className="section-heading">
    <h2>Popular Salons</h2>

    <p>
      Discover highly rated salons near you
    </p>
  </div>

  <div className="salon-grid">

 {salons.map((salon) => (
  <SalonCard
    key={salon._id}
    id={salon._id}
    name={salon.name}
    rating={salon.rating}
    location={salon.location}
    services={salon.description}
    image={salon.image}
  />
))}

  </div>

</section>
      <section className="popular-services">

        <div className="section-heading">
          <h2>Popular Services</h2>

          <p>
            Choose from our most popular salon services
          </p>
        </div>

        <div className="service-grid">

          {services.map((service) => (
            <ServiceCard
  key={service.id}
  name={service.name}
  description={service.description}
  price={service.price}
  icon={service.icon}
  onViewService={handleViewService}
/>
          ))}

        </div>

      </section>


      {selectedService && (
  <section className="home-service-details">

    <div className="home-service-details-card">

      <div className="home-service-details-icon">
        {selectedService.icon}
      </div>

      <h2>{selectedService.name}</h2>

      <p>{selectedService.description}</p>

      <p className="home-service-price">
        Starting from ₹{selectedService.price}
      </p>

      <button
        onClick={() => setSelectedService(null)}
      >
        Close
      </button>

    </div>

  </section>
)}

            <section className="why-choose-us">

        <div className="section-heading">
          <h2>Why Choose SalonBook?</h2>

          <p>
            Everything you need for a simple and convenient salon experience.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">📅</div>

            <h3>Easy Booking</h3>

            <p>
              Book your salon appointment in just a few clicks.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✓</div>

            <h3>Trusted Salons</h3>

            <p>
              Discover quality salons and highly rated professionals.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>

            <h3>Secure Booking</h3>

            <p>
              Your booking information is handled safely and securely.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⏱️</div>

            <h3>Save Your Time</h3>

            <p>
              Find available appointments without waiting in line.
            </p>
          </div>

        </div>

      </section>
    </main>
  )
}

export default Home