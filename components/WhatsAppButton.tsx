'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '@/lib/contact'

export default function WhatsAppButton() {
  const [showHint, setShowHint] = useState(false)

  // Show a short "Chat with us" hint a few seconds after load, then hide it.
  useEffect(() => {
    const show = setTimeout(() => setShowHint(true), 4000)
    const hide = setTimeout(() => setShowHint(false), 12000)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[60] flex items-center gap-3">
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            className="hidden sm:block bg-white text-[#0d3d1a] text-sm font-medium px-4 py-2.5 rounded-2xl shadow-xl shadow-black/10 border border-black/5"
          >
            Need help? Chat with us on WhatsApp
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Foodwud on WhatsApp"
        title="Chat with us on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowHint(true)}
        onMouseLeave={() => setShowHint(false)}
        className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/40"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" aria-hidden="true" />
        <WhatsAppIcon size={30} className="relative" />
      </motion.a>
    </div>
  )
}
