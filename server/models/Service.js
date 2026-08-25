const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    duration: {
      type: Number,
      required: true
    },

    salon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Salon',
      required: true
    }
  },
  {
    timestamps: true
  }
)

const Service = mongoose.model('Service', serviceSchema)

module.exports = Service