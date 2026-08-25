const Booking = require('../models/Booking')
const Salon = require('../models/Salon')


// Get all bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .populate('salon')
      .populate('service')

    res.status(200).json(bookings)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch bookings',
      error: error.message
    })
  }
}


// Get bookings of logged-in customer
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.userId
    })
      .populate('salon')
      .populate('service')
      .sort({ createdAt: -1 })

    res.status(200).json(bookings)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch your bookings',
      error: error.message
    })
  }
}


// Get bookings for owner's salon
const getOwnerBookings = async (req, res) => {
  try {

    if (req.user.role !== 'owner') {
      return res.status(403).json({
        message: 'Only salon owners can access this page'
      })
    }

    const salons = await Salon.find({
      owner: req.user.userId
    })

    const salonIds = salons.map((salon) => salon._id)

    const bookings = await Booking.find({
      salon: { $in: salonIds }
    })
      .populate('user', 'name email phone')
      .populate('salon')
      .populate('service')
      .sort({ createdAt: -1 })

    res.status(200).json(bookings)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch owner bookings',
      error: error.message
    })
  }
}


// Get booking by ID
const getBookingById = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('salon')
      .populate('service')

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found'
      })
    }

    res.status(200).json(booking)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch booking',
      error: error.message
    })
  }
}


// Create booking
const createBooking = async (req, res) => {
  try {

    if (req.user.role !== 'user') {
      return res.status(403).json({
        message: 'Only customers can create bookings'
      })
    }

    const booking = await Booking.create({
      ...req.body,
      user: req.user.userId,
      status: 'Pending'
    })

    const populatedBooking = await Booking.findById(booking._id)
      .populate('user', 'name email phone')
      .populate('salon')
      .populate('service')

    res.status(201).json(populatedBooking)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to create booking',
      error: error.message
    })
  }
}


// Accept booking
const acceptBooking = async (req, res) => {
  try {

    if (req.user.role !== 'owner') {
      return res.status(403).json({
        message: 'Only salon owners can accept bookings'
      })
    }

    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found'
      })
    }

    // Check whether this booking belongs to
    // the logged-in owner's salon
    const salon = await Salon.findOne({
      _id: booking.salon,
      owner: req.user.userId
    })

    if (!salon) {
      return res.status(403).json({
        message: 'You are not authorized to manage this booking'
      })
    }

    if (booking.status !== 'Pending') {
      return res.status(400).json({
        message: 'Only pending bookings can be accepted'
      })
    }

    booking.status = 'Confirmed'

    await booking.save()

    const updatedBooking = await Booking.findById(booking._id)
      .populate('user', 'name email phone')
      .populate('salon')
      .populate('service')

    res.status(200).json(updatedBooking)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to accept booking',
      error: error.message
    })
  }
}


// Reject booking
const rejectBooking = async (req, res) => {
  try {

    if (req.user.role !== 'owner') {
      return res.status(403).json({
        message: 'Only salon owners can reject bookings'
      })
    }

    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found'
      })
    }

    // Check whether this booking belongs to
    // the logged-in owner's salon
    const salon = await Salon.findOne({
      _id: booking.salon,
      owner: req.user.userId
    })

    if (!salon) {
      return res.status(403).json({
        message: 'You are not authorized to manage this booking'
      })
    }

    if (booking.status !== 'Pending') {
      return res.status(400).json({
        message: 'Only pending bookings can be rejected'
      })
    }

    booking.status = 'Rejected'

    await booking.save()

    const updatedBooking = await Booking.findById(booking._id)
      .populate('user', 'name email phone')
      .populate('salon')
      .populate('service')

    res.status(200).json(updatedBooking)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to reject booking',
      error: error.message
    })
  }
}


// Delete booking
const deleteBooking = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found'
      })
    }

    if (
      booking.user.toString() !== req.user.userId &&
      req.user.role !== 'owner'
    ) {
      return res.status(403).json({
        message: 'You are not authorized to delete this booking'
      })
    }

    await booking.deleteOne()

    res.status(200).json({
      message: 'Booking deleted successfully'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete booking',
      error: error.message
    })
  }
}


module.exports = {
  getBookings,
  getMyBookings,
  getOwnerBookings,
  getBookingById,
  createBooking,
  acceptBooking,
  rejectBooking,
  deleteBooking
}