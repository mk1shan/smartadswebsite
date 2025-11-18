'use client'

import { motion } from 'framer-motion'
import { Instagram, Music, Mail, Facebook, Phone, ExternalLink } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    company: [
      { name: 'About', href: '#about' },
      { name: 'Work', href: '#work' },
      { name: 'Process', href: '#process' },
      { name: 'Pricing', href: '#pricing' },
    ],
    legal: [
      { name: 'Terms', href: '#terms' },
      { name: 'Privacy', href: '#privacy' },
      { name: 'Contact', href: '#contact' },
    ],
    social: [
      { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/share/1Fq5txCWMQ/?mibextid=wwXIfr' },
      { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/smartads245?igsh=MmJ0emZ0dXJ2cTIw&utm_source=qr' },
      { name: 'TikTok', icon: Music, href: 'https://www.tiktok.com/@smartads321?_r=1&_t=ZS-91V732iwHn3' },
      { name: 'CEO Behance', icon: ExternalLink, href: 'https://www.behance.net/mudipakishan' },
      { name: 'Phone', icon: Phone, href: 'tel:+94742816779' },
      { name: 'Email', icon: Mail, href: 'mailto:info@smartadsglobal.com' },
    ],
  }

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="sm:col-span-2">
            <h3 className="text-xl sm:text-2xl font-bold text-gradient mb-3 sm:mb-4">Smart Ads</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 max-w-md">
              Smart Ads is a global AI video studio creating cinematic, high-converting video advertisements for brands, entrepreneurs and online businesses worldwide.
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
              Made with AI + humans in Sri Lanka, serving brands worldwide.
            </p>
            <div className="space-y-2">
              <a
                href="tel:+94742816779"
                className="flex items-center gap-2 text-sm sm:text-base text-gray-700 hover:text-primary-600 transition-colors"
              >
                <Phone size={16} className="sm:w-[18px] sm:h-[18px]" />
                <span>+94 74 281 6779</span>
              </a>
              <a
                href="mailto:info@smartadsglobal.com"
                className="flex items-center gap-2 text-sm sm:text-base text-gray-700 hover:text-primary-600 transition-colors"
              >
                <Mail size={16} className="sm:w-[18px] sm:h-[18px]" />
                <span>info@smartadsglobal.com</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-3 sm:mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm sm:text-base text-gray-600 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-3 sm:mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm sm:text-base text-gray-600 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-gray-200">
          {footerLinks.social.map((social) => {
            const Icon = social.icon
            return (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base text-gray-600 hover:text-primary-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
                <span>{social.name}</span>
              </motion.a>
            )
          })}
        </div>

        {/* Copyright */}
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200 text-center text-xs sm:text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Smart Ads. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

