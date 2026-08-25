const express = require('express')

const router = express.Router()

const {
  getSalons,
  getSalonById,
  getOwnerSalon,
  createSalon,
  connectSalonToOwner,
  deleteSalon
} = require('../controllers/salonController')

const protect = require('../middleware/authMiddleware')

router.get('/', getSalons)

router.get('/owner', protect, getOwnerSalon)

router.get('/:id', getSalonById)

router.post('/', createSalon)

router.patch('/:id/connect-owner', protect, connectSalonToOwner)

router.delete('/:id', deleteSalon)

module.exports = router