import axios from 'axios'
import API_URL from './api'

const SALON_API_URL = `${API_URL}/salons`

export const getSalons = async () => {
  const response = await axios.get(SALON_API_URL)

  return response.data
}