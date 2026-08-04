'use client'

import { motion } from 'framer-motion'
import { useTranslation } from '@/hooks/useTranslation'
import CategoryModal from '@/components/ui/CategoryModal'

const CategoriesSection = () => {
  const { t } = useTranslation()

  const categories = [
    { label: t('categories.prescription'), icon: '📋', slug: 'prescription' },
    { label: t('categories.otc'), icon: '💊', slug: 'otc' },
    { label: t('categories.diabetes'), icon: '🩺', slug: 'diabetes' },
    { label: t('categories.baby'), icon: '👶', slug: 'baby' },
    { label: t('categories.cosmetics'), icon: '💄', slug: 'cosmetics' },
    { label: t('categories.beauty'), icon: '✨', slug: 'beauty' },
    { label: t('categories.healthcare'), icon: '🏥', slug: 'healthcare' },
    { label: t('categories.personalCare'), icon: '🛁', slug: 'personal' },
    { label: t('categories.dailyEssentials'), icon: '🛒', slug: 'essentials' },
  ]

  return (
    <section className="py-16 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-neutral-900 mb-4">Shop by Category</h2>
          <p className="text-xl text-neutral-600">Browse our extensive range of products</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <CategoryModal category={category.slug}>
                <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all cursor-pointer group">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{category.icon}</div>
                  <p className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors text-sm md:text-base">
                    {category.label}
                  </p>
                </div>
              </CategoryModal>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoriesSection
