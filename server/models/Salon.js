const mongoose = require('mongoose')

const salonSchema = new mongoose.Schema(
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

    location: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    image: {
      type: String,
      required: true
    },

    rating: {
      type: Number,
      default: 0
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    }
  },
  {
    timestamps: true
  }
)

const Salon = mongoose.model('Salon', salonSchema)

module.exports = Salon