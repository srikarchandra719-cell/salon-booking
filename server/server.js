const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const salonRoutes = require('./routes/salonRoutes')
const serviceRoutes = require('./routes/serviceRoutes')
const bookingRoutes = require('./routes/bookingRoutes')
const userRoutes = require('./routes/userRoutes')


dotenv.config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/salons', salonRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/users', userRoutes)


const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
  res.send('SalonBook API is running!')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})