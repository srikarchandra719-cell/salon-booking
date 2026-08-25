import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './OwnerSetup.css'

const API_URL = 'https://salonbook-q3zw.onrender.com/api'

function OwnerSetup() {
  const navigate = useNavigate()

  const [salons, setSalons] = useState([])
  const [selectedSalon, setSelectedSalon] = useState('')
  const [loading, setLoading] = useState(true)
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    checkOwnerSalon()
  }, [])

  const checkOwnerSalon = async () => {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login as a salon owner')
      }

      const response = await fetch(
        `${API_URL}/salons/owner`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      // Owner already has a salon
      if (response.ok) {
        navigate('/owner/dashboard')
        return
      }

      // Owner does not have a salon yet
      fetchSalons()

    } catch (error) {
      console.error(error)
      setError(error.message)
      setLoading(false)
    }
  }

  const fetchSalons = async () => {
    try {
      const response = await fetch(
        `${API_URL}/salons`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to fetch salons'
        )
      }

      // Show only salons that are not connected to an owner
      const availableSalons = data.filter(
        (salon) => !salon.owner
      )

      setSalons(availableSalons)

    } catch (error) {
      console.error(error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleConnect = async () => {
    if (!selectedSalon) {
      setError('Please select a salon')
      return
    }

    setError('')
    setSuccess('')
    setConnecting(true)

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login as a salon owner')
      }

      const response = await fetch(
        `${API_URL}/salons/${selectedSalon}/connect-owner`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to connect salon'
        )
      }

      setSuccess('Salon connected successfully!')

      setTimeout(() => {
        navigate('/owner/dashboard')
      }, 1000)

    } catch (error) {
      console.error(error)
      setError(error.message)
    } finally {
      setConnecting(false)
    }
  }

  if (loading) {
    return (
      <main className="owner-setup-page">
        <div className="owner-setup-card">
          <h1>Owner Setup</h1>
          <p>Checking your salon...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="owner-setup-page">

      <div className="owner-setup-card">

        <h1>Owner Setup</h1>

        <p className="owner-setup-subtitle">
          Select the salon you own to continue.
        </p>

        {error && (
          <p className="owner-setup-error">
            {error}
          </p>
        )}

        {success && (
          <p className="owner-setup-success">
            {success}
          </p>
        )}

        {salons.length === 0 ? (
          <p>
            No available salons found.
          </p>
        ) : (
          <>
            <div className="form-group">

              <label htmlFor="salon">
                Select Your Salon
              </label>

              <select
                id="salon"
                value={selectedSalon}
                onChange={(e) =>
                  setSelectedSalon(e.target.value)
                }
              >
                <option value="">
                  -- Select a Salon --
                </option>

                {salons.map((salon) => (
                  <option
                    key={salon._id}
                    value={salon._id}
                  >
                    {salon.name} - {salon.location}
                  </option>
                ))}
              </select>

            </div>

            <button
              className="connect-salon-button"
              onClick={handleConnect}
              disabled={connecting}
            >
              {connecting
                ? 'Connecting...'
                : 'Connect Salon'}
            </button>
          </>
        )}

      </div>

    </main>
  )
}

export default OwnerSetup