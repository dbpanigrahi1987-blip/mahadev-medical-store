'use client'

import HeroBanner from '@/components/home/HeroBanner'
import StatsSection from '@/components/home/StatsSection'
import CategoriesSection from '@/components/home/CategoriesSection'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <>
      <HeroBanner />
      <StatsSection />
      <CategoriesSection />

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Featured Products</h2>
            <p className="text-xl text-neutral-600">Our most popular medicines</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-neutral-50 rounded-xl overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                  <span className="text-6xl">💊</span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-neutral-900 mb-2">Medicine Name {i}</h3>
                  <p className="text-sm text-neutral-600 mb-3">Brand • In Stock</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-primary-600">₹299</span>
                    <button className="px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm">
                      Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Help? Contact Us</h2>
          <p className="text-lg mb-8 text-white/90">Call us or use WhatsApp for instant support</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919699450143"
              className="px-8 py-4 bg-white text-primary-600 rounded-lg font-bold hover:bg-neutral-100 transition-colors"
            >
              Call Now
            </a>
            <a
              href="https://wa.me/919699450143"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}