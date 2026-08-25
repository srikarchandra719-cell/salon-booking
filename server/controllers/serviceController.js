const Service = require('../models/Service')

const getServices = async (req, res) => {
  try {
     const filter = req.query.salon
      ? { salon: req.query.salon }
      : {}
    const services = await Service.find(filter)

    res.status(200).json(services)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch services',
      error: error.message
    })
  }
}

const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body)

    res.status(201).json(service)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create service',
      error: error.message
    })
  }
}

module.exports = {
  getServices,
  createService
}