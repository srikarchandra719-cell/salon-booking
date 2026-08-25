import './SalonCard.css'
import { Link } from 'react-router-dom'

function SalonCard({ id, name, rating, location, services, image }) {
  return (
    <article className="salon-card">

      <img
        className="salon-image"
        src={image}
        alt={name}
      />

      <div className="salon-content">

        <div className="salon-header">

          <h3 className="salon-name">
            {name}
          </h3>

          <span className="salon-rating">
            ⭐ {rating}
          </span>

        </div>

        <p className="salon-location">
          📍 {location}
        </p>

        <p className="salon-services">
          {services}
        </p>

        <Link
  to={`/salons/${id}`}
  className="view-salon-button"
  onClick={() => console.log('View Salon clicked:', id)}
>
  View Salon
</Link>

      </div>

    </article>
  )
}

export default SalonCard