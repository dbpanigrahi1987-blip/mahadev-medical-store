'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiPhone, FiMessageSquare } from 'react-icons/fi'
import { useTranslation } from '@/hooks/useTranslation'

const HeroBanner = () => {
  const { t } = useTranslation()

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center pt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-8 left-10 w-96 h-96 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
              {t('hero.headline')}
            </h1>
            <p className="text-xl text-neutral-600">
              {t('hero.subheading')}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+919699450143"
              className="flex items-center justify-center space-x-2 px-6 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl font-semibold"
            >
              <FiPhone className="w-5 h-5" />
              <span>{t('hero.callNow')}</span>
            </a>
            <a
              href="https://wa.me/919699450143"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 px-6 py-4 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-all shadow-lg hover:shadow-xl font-semibold"
            >
              <FiMessageSquare className="w-5 h-5" />
              <span>{t('hero.whatsapp')}</span>
            </a>
          </div>

          {/* Secondary CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/prescription"
              className="flex items-center justify-center px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-all font-semibold"
            >
              {t('hero.uploadPrescription')}
            </Link>
            <Link
              href="/order"
              className="flex items-center justify-center px-6 py-3 border-2 border-secondary-600 text-secondary-600 rounded-lg hover:bg-secondary-50 transition-all font-semibold"
            >
              {t('hero.orderMedicine')}
            </Link>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden lg:block"
        >
          <div className="relative w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center shadow-2xl">
            <div className="text-center">
              <div className="text-6xl mb-4">💊</div>
              <p className="text-neutral-600 font-semibold">Premium Medicines</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroBanner