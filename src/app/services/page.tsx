'use client'

import { motion } from 'framer-motion'

const ServicesPage = () => {
  const services = [
    {
      icon: '📦',
      title: 'Medicine Home Delivery',
      description: 'Get your medicines delivered to your doorstep in Boisar',
    },
    {
      icon: '💊',
      title: 'Prescription Management',
      description: 'Upload and manage your prescriptions digitally',
    },
    {
      icon: '👨‍⚕️',
      title: 'Pharmacist Consultation',
      description: 'Free consultation from experienced pharmacists',
    },
    {
      icon: '🏥',
      title: 'Healthcare Products',
      description: 'Wide range of health and wellness products',
    },
    {
      icon: '💉',
      title: 'Vaccination Support',
      description: 'Information and support for vaccinations',
    },
    {
      icon: '🩺',
      title: 'Health Monitoring',
      description: 'Tips and guidance for health management',
    },
  ]

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Our Services</h1>
          <p className="text-xl text-neutral-600">Comprehensive healthcare solutions tailored for you</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">{service.title}</h3>
              <p className="text-neutral-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ServicesPage