import { useState } from 'react'
import './Services.css'
import ServiceCard from '../../components/salon/ServiceCard'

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

function Services() {
  const [selectedService, setSelectedService] = useState(null)

  const handleViewService = (service) => {
    setSelectedService(service)
  }

  return (
    <main className="services-page">

      <section className="services-header">
        <h1>Our Services</h1>

        <p>
          Choose from our professional salon and beauty services.
        </p>
      </section>

      <section className="all-services">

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
        <section className="service-details">

          <div className="service-details-card">

            <div className="service-details-icon">
              {selectedService.icon}
            </div>

            <h2>{selectedService.name}</h2>

            <p>{selectedService.description}</p>

            <p>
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

    </main>
  )
}

export default Services