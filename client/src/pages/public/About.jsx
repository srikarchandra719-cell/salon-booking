import { Link } from 'react-router-dom'
import './About.css'


function About() {
  return (
    <main className="about-page">

      {/* About Hero */}

      <section className="about-hero">

        <div className="about-hero-content">

          <p className="about-small-title">
            ABOUT SALONBOOK
          </p>

          <h1>
            Beauty & Wellness,
            <span> Made Simple</span>
          </h1>

          <p>
            SalonBook makes it easy to discover trusted salons,
            explore professional services, and book your appointment
            in just a few clicks.
          </p>

        </div>

      </section>


      {/* Our Story */}

      <section className="about-story">

        <div className="about-story-content">

          <p className="about-section-label">
            OUR STORY
          </p>

          <h2>
            Your Beauty, Your Choice
          </h2>

          <p>
            We created SalonBook to make salon appointments easier
            and more convenient. Instead of calling different salons
            or waiting for an appointment, you can discover salons,
            compare services, and book your preferred time online.
          </p>

          <p>
            Whether you need a haircut, hair spa, facial, makeup,
            or other beauty services, SalonBook helps you find the
            right salon for your needs.
          </p>

        </div>

      </section>


      {/* Mission */}

      <section className="about-mission">

        <div className="section-heading">

          <p className="about-section-label">
            OUR MISSION
          </p>

          <h2>
            Making Salon Booking Simple
          </h2>

          <p>
            We want to connect customers with quality salons while
            giving salon owners a simple way to manage their services
            and appointments.
          </p>

        </div>

      </section>


      {/* Why Choose Us */}

      <section className="about-features">

        <div className="section-heading">

          <h2>
            Why Choose SalonBook?
          </h2>

          <p>
            Everything you need for a better salon experience.
          </p>

        </div>

        <div className="about-features-grid">

          <div className="about-feature-card">

            <div className="about-feature-icon">
              🔍
            </div>

            <h3>
              Find Trusted Salons
            </h3>

            <p>
              Discover salons and beauty professionals based on
              ratings, services, and location.
            </p>

          </div>


          <div className="about-feature-card">

            <div className="about-feature-icon">
              📅
            </div>

            <h3>
              Easy Booking
            </h3>

            <p>
              Choose your preferred service, date, and time without
              making unnecessary phone calls.
            </p>

          </div>


          <div className="about-feature-card">

            <div className="about-feature-icon">
              💇
            </div>

            <h3>
              Professional Services
            </h3>

            <p>
              Explore a variety of salon services including hair,
              skincare, makeup, and grooming.
            </p>

          </div>


          <div className="about-feature-card">

            <div className="about-feature-icon">
              ⏱️
            </div>

            <h3>
              Save Your Time
            </h3>

            <p>
              Find available services and appointments quickly
              from one convenient platform.
            </p>

          </div>

        </div>

      </section>


      {/* Stats */}

      <section className="about-stats">

        <div className="about-stat">

          <h2>
            50+
          </h2>

          <p>
            Salons
          </p>

        </div>


        <div className="about-stat">

          <h2>
            100+
          </h2>

          <p>
            Services
          </p>

        </div>


        <div className="about-stat">

          <h2>
            1K+
          </h2>

          <p>
            Happy Customers
          </p>

        </div>


        <div className="about-stat">

          <h2>
            4.8
          </h2>

          <p>
            Average Rating
          </p>

        </div>

      </section>


      {/* CTA */}

      <section className="about-cta">

        <h2>
          Ready to Find Your Perfect Salon?
        </h2>

        <p>
          Explore salons and book your next beauty appointment
          with SalonBook.
        </p>

        <Link to="/salons" className="about-cta-button">
  Explore Salons
</Link>

      </section>

    </main>
  )
}

export default About