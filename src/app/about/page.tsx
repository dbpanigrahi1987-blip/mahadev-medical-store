'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Mahadev Medical Store</h1>
          <p className="text-xl text-white/90">Your trusted healthcare partner since day one</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="space-y-4">
              <h2 className="text-3xl font-bold text-neutral-900">Our Mission</h2>
              <p className="text-lg text-neutral-700">
                To provide genuine, high-quality medicines and healthcare products to every customer with exceptional service and expert guidance from our experienced pharmacists.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} className="space-y-4">
              <h2 className="text-3xl font-bold text-neutral-900">Our Vision</h2>
              <p className="text-lg text-neutral-700">
                To be the most trusted and accessible pharmacy in Boisar, ensuring every customer gets the right medicine at the right price with utmost care and professionalism.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '✓', title: 'Genuine Products', desc: '100% authentic medicines from certified suppliers' },
              { icon: '⚡', title: 'Fast Service', desc: 'Quick processing and same-day delivery' },
              { icon: '👨‍⚕️', title: 'Expert Guidance', desc: 'Professional pharmacists available for consultation' },
              { icon: '💰', title: 'Competitive Prices', desc: 'Best prices without compromising quality' },
              { icon: '24/7', title: 'Always Available', desc: 'Open every day for your convenience' },
              { icon: '🔒', title: 'Trusted Partner', desc: '10+ years of serving the community' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-neutral-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-12">Meet Our Team</h2>
          <div className="bg-primary-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-neutral-900 mb-2">Owner: Nikhil Jain</h3>
            <p className="text-lg text-neutral-600 mb-4">Dedicated to providing the best healthcare solutions to the community</p>
            <p className="text-neutral-500">With 10+ years of experience in the pharmaceutical industry</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage