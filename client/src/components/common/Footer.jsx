import './Footer.css'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>SalonBook</h2>

          <p>
            Find trusted salons and book your
            appointment easily.
          </p>
        </div>

        <div className="footer-links">

          <div>
            <h3>Quick Links</h3>

            <a href="/">Home</a>
            <a href="/salons">Salons</a>
            <a href="/services">Services</a>
          </div>

          <div>
            <h3>Company</h3>

            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy Policy</a>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 SalonBook. All rights reserved.
        </p>
      </div>

    </footer>
  )
}

export default Footer