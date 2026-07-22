'use client'

import { motion } from 'framer-motion'
import { useTranslation } from '@/hooks/useTranslation'

const StatsSection = () => {
  const { t } = useTranslation()

  const stats = [
    {
      label: t('stats.experience'),
      icon: '🏆',
    },
    {
      label: t('stats.customers'),
      icon: '👥',
    },
    {
      label: t('stats.medicines'),
      icon: '💊',
    },
    {
      label: t('stats.genuine'),
      icon: '✅',
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="text-4xl">{stat.icon}</div>
              <p className="text-neutral-700 font-semibold text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection