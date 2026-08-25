import './ServiceCard.css'

function ServiceCard({ name, description, price, icon, onViewService }) {
  return (
    <article className="service-card">

      <div className="service-icon">
        {icon}
      </div>

      <h3 className="service-name">
        {name}
      </h3>

      <p className="service-description">
        {description}
      </p>

      <p className="service-price">
        Starting from ₹{price}
      </p>

      <button
        className="service-button"
        onClick={() => onViewService({
          name,
          description,
          price,
          icon
        })}
      >
        View Service
      </button>

    </article>
  )
}

export default ServiceCard