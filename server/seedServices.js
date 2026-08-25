const mongoose = require('mongoose')
const dotenv = require('dotenv')
const Service = require('./models/Service')

dotenv.config()

const services = [

  // Style Studio
  {
    name: 'Haircut',
    description: 'Professional haircut and modern styling',
    price: 250,
    duration: 30,
    salon: '6a89d424bda84597e9d37291'
  },
  {
    name: 'Hair Coloring',
    description: 'Professional hair coloring with quality products',
    price: 800,
    duration: 90,
    salon: '6a89d424bda84597e9d37291'
  },
  {
    name: 'Hair Styling',
    description: 'Trendy hair styling for special occasions',
    price: 500,
    duration: 45,
    salon: '6a89d424bda84597e9d37291'
  },
  {
    name: 'Beard Styling',
    description: 'Professional beard trimming and styling',
    price: 300,
    duration: 30,
    salon: '6a89d424bda84597e9d37291'
  },

  // Royal Look Salon
  {
    name: 'Haircut',
    description: 'Premium haircut with professional styling',
    price: 300,
    duration: 30,
    salon: '6a89d509bda84597e9d37292'
  },
  {
    name: 'Facial',
    description: 'Premium facial treatment for glowing skin',
    price: 500,
    duration: 45,
    salon: '6a89d509bda84597e9d37292'
  },
  {
    name: 'Makeup',
    description: 'Professional makeup for parties and events',
    price: 1000,
    duration: 90,
    salon: '6a89d509bda84597e9d37292'
  },
  {
    name: 'Bridal Makeup',
    description: 'Complete professional bridal makeup package',
    price: 3000,
    duration: 150,
    salon: '6a89d509bda84597e9d37292'
  },

  // Elegant Touch
  {
    name: 'Haircut',
    description: 'Professional haircut and styling',
    price: 250,
    duration: 30,
    salon: '6a89d52dbda84597e9d37293'
  },
  {
    name: 'Hair Spa',
    description: 'Relaxing hair spa treatment for healthy hair',
    price: 550,
    duration: 60,
    salon: '6a89d52dbda84597e9d37293'
  },
  {
    name: 'Facial',
    description: 'Refreshing facial treatment for healthy skin',
    price: 450,
    duration: 45,
    salon: '6a89d52dbda84597e9d37293'
  },
  {
    name: 'Manicure',
    description: 'Professional manicure and nail care',
    price: 350,
    duration: 45,
    salon: '6a89d52dbda84597e9d37293'
  },

  // Beauty Bliss
  {
    name: 'Haircut',
    description: 'Stylish haircut with professional finishing',
    price: 250,
    duration: 30,
    salon: '6a89d535bda84597e9d37294'
  },
  {
    name: 'Hair Spa',
    description: 'Deep hair conditioning and spa treatment',
    price: 500,
    duration: 60,
    salon: '6a89d535bda84597e9d37294'
  },
  {
    name: 'Facial',
    description: 'Relaxing facial treatment for glowing skin',
    price: 450,
    duration: 45,
    salon: '6a89d535bda84597e9d37294'
  },
  {
    name: 'Pedicure',
    description: 'Professional pedicure and foot care',
    price: 400,
    duration: 45,
    salon: '6a89d535bda84597e9d37294'
  },

  // Glamour Studio
  {
    name: 'Haircut',
    description: 'Trendy haircut and professional styling',
    price: 300,
    duration: 30,
    salon: '6a89d53dbda84597e9d37295'
  },
  {
    name: 'Hair Coloring',
    description: 'Professional hair coloring and highlights',
    price: 900,
    duration: 90,
    salon: '6a89d53dbda84597e9d37295'
  },
  {
    name: 'Makeup',
    description: 'Professional makeup for special occasions',
    price: 1200,
    duration: 90,
    salon: '6a89d53dbda84597e9d37295'
  },
  {
    name: 'Hair Styling',
    description: 'Modern styling for parties and events',
    price: 600,
    duration: 45,
    salon: '6a89d53dbda84597e9d37295'
  },

  // Fresh Look Salon
  {
    name: 'Haircut',
    description: 'Professional haircut for a fresh new look',
    price: 200,
    duration: 30,
    salon: '6a89d5bebda84597e9d37297'
  },
  {
    name: 'Hair Spa',
    description: 'Relaxing hair spa for healthy and smooth hair',
    price: 450,
    duration: 60,
    salon: '6a89d5bebda84597e9d37297'
  },
  {
    name: 'Facial',
    description: 'Refreshing facial treatment for healthy skin',
    price: 400,
    duration: 45,
    salon: '6a89d5bebda84597e9d37297'
  },
  {
    name: 'Grooming',
    description: 'Complete grooming service for a polished look',
    price: 500,
    duration: 60,
    salon: '6a89d5bebda84597e9d37297'
  }
]

const seedServices = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    console.log('MongoDB connected successfully')

    const existingServices = await Service.countDocuments({
  salon: {
    $in: services.map((service) => service.salon)
  }
})

if (existingServices > 0) {
  console.log('Services already exist for these salons.')
} else {
  await Service.insertMany(services)
  console.log(`${services.length} services added successfully`)
}

    await mongoose.connection.close()

    console.log('MongoDB connection closed')
  } catch (error) {
    console.error('Error seeding services:', error)
    process.exit(1)
  }
}

seedServices()