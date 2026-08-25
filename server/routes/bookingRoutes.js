const express = require('express')

const router = express.Router()

const {
  getBookings,
  getMyBookings,
  getBookingById,
  createBooking,
  getOwnerBookings,
  acceptBooking,
  rejectBooking,
  deleteBooking
} = require('../controllers/bookingController')

const protect = require('../middleware/authMiddleware')

router.get('/', protect, getBookings)

router.get('/my', protect, getMyBookings)

router.get('/owner', protect, getOwnerBookings)

router.get('/:id', protect, getBookingById)

router.post('/', protect, createBooking)

router.patch('/:id/accept', protect, acceptBooking)

router.patch('/:id/reject', protect, rejectBooking)

router.delete('/:id', protect, deleteBooking)

module.exports = router