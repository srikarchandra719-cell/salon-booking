import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import './Salons.css'
import SalonCard from '../../components/salon/SalonCard'
import { getSalons } from '../../services/salonService'

function Salons() {
  const [searchParams] = useSearchParams()
  const searchTerm = searchParams.get('search') || ''

  const [salons, setSalons] = useState([])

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

  // Filter salons based on search
  const filteredSalons = salons.filter((salon) => {
    const search = searchTerm.toLowerCase()

    return (
      salon.name?.toLowerCase().includes(search) ||
      salon.location?.toLowerCase().includes(search) ||
      salon.description?.toLowerCase().includes(search)
    )
  })

  return (
    <main className="salons-page">

      <section className="salons-header">

        <h1>Find Your Salon</h1>

        <p>
          Discover trusted salons and beauty professionals near you.
        </p>

        {searchTerm && (
          <p>
            Search results for: <strong>{searchTerm}</strong>
          </p>
        )}

      </section>

      <section className="all-salons">

        {filteredSalons.length === 0 ? (

          <p className="no-salons">
            {searchTerm
              ? `No salons found for "${searchTerm}"`
              : 'No salons available'}
          </p>

        ) : (

          <div className="salon-grid">

            {filteredSalons.map((salon) => (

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

        )}

      </section>

    </main>
  )
}

export default Salons