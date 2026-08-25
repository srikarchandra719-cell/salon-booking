const Salon = require('../models/Salon')

const getSalons = async (req, res) => {
  try {
    const salons = await Salon.find()

    res.status(200).json(salons)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch salons',
      error: error.message
    })
  }
}

const getSalonById = async (req, res) => {
  try {
    const salon = await Salon.findById(req.params.id)

    if (!salon) {
      return res.status(404).json({
        message: 'Salon not found'
      })
    }

    res.status(200).json(salon)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch salon',
      error: error.message
    })
  }
}


const getOwnerSalon = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        message: 'Only salon owners can access this'
      })
    }

    const salon = await Salon.findOne({
      owner: req.user.userId
    })

    if (!salon) {
      return res.status(404).json({
        message: 'No salon connected to this owner'
      })
    }

    res.status(200).json(salon)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch owner salon',
      error: error.message
    })
  }
}

const createSalon = async (req, res) => {
  try {
    const salon = await Salon.create(req.body)

    res.status(201).json(salon)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create salon',
      error: error.message
    })
  }
}

const deleteSalon = async (req, res) => {
  try {
    const salon = await Salon.findByIdAndDelete(req.params.id)

    if (!salon) {
      return res.status(404).json({
        message: 'Salon not found'
      })
    }

    res.status(200).json({
      message: 'Salon deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete salon',
      error: error.message
    })
  }
}

const connectSalonToOwner = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        message: 'Only salon owners can connect a salon'
      })
    }

    const salon = await Salon.findById(req.params.id)

    if (!salon) {
      return res.status(404).json({
        message: 'Salon not found'
      })
    }

    if (salon.owner) {
      return res.status(400).json({
        message: 'This salon is already connected to an owner'
      })
    }

    salon.owner = req.user.userId

    await salon.save()

    res.status(200).json({
      message: 'Salon connected successfully',
      salon
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to connect salon',
      error: error.message
    })
  }
}


module.exports = {
  getSalons,
  getSalonById,
  getOwnerSalon,
  createSalon,
  connectSalonToOwner,
  deleteSalon
}