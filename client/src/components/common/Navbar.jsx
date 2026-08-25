import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user'))
  )

  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      setUser(null)
    }

    setMenuOpen(false)
  }, [location])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setUser(null)
    setMenuOpen(false)

    navigate('/')
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">

      <div className="navbar-container">

        {/* Logo */}

        <div className="logo">
          <Link to="/" onClick={closeMenu}>
            <h2>SalonBook</h2>
          </Link>
        </div>


        {/* Mobile Menu Button */}

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>


        {/* Navigation */}

        <div
          className={`nav-links ${
            menuOpen ? 'nav-links-open' : ''
          }`}
        >

          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/salons" onClick={closeMenu}>
            Salons
          </Link>

          <Link to="/services" onClick={closeMenu}>
            Services
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About
          </Link>


          {user ? (
            <>
              {user.role === 'user' && (
                <>
                  <Link
                    to="/my-bookings"
                    onClick={closeMenu}
                  >
                    My Bookings
                  </Link>

                  <span className="user-role customer-role">
                    👤 Customer
                  </span>
                </>
              )}


              {user.role === 'owner' && (
                <>
                  <Link
                    to="/owner/dashboard"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </Link>

                  <span className="user-role owner-role">
                    💼 Salon Owner
                  </span>
                </>
              )}


              <button
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={closeMenu}>
              Login
            </Link>
          )}

        </div>

      </div>

    </nav>
  )
}

export default Navbar