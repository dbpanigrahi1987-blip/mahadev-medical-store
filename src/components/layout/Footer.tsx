'use client'

import Link from 'next/link'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'
import { useTranslation } from '@/hooks/useTranslation'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="font-bold text-lg">Mahadev Medical</span>
            </div>
            <p className="text-neutral-400 text-sm">Your trusted healthcare partner in Boisar</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-center space-x-2">
                <FiPhone className="w-4 h-4" />
                <a href="tel:+919699450143" className="hover:text-white transition-colors">{t('footer.phone')}</a>
              </li>
              <li className="flex items-center space-x-2">
                <FiMail className="w-4 h-4" />
                <a href="mailto:mahadevmedical2025@gmail.com" className="hover:text-white transition-colors">{t('footer.email')}</a>
              </li>
              <li className="flex items-start space-x-2">
                <FiMapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{t('footer.address')}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('footer.workingHours')}</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li className="flex items-center space-x-2">
                <FiClock className="w-4 h-4" />
                <span>{t('footer.morning')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiClock className="w-4 h-4" />
                <span>{t('footer.evening')}</span>
              </li>
              <li className="mt-4 text-secondary-400 font-medium">{t('footer.openEveryDay')}</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-neutral-800 pt-8 text-center text-sm text-neutral-400">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer