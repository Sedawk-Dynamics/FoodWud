'use client'

import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1] as const

/** Fades and lifts its children into view once, on scroll. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Small gold line + uppercase label used above section headings. */
export function Eyebrow({ children, light, center }: { children: React.ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
      <span className="h-px w-10 bg-[#c9a227]" />
      <span className={`text-xs font-bold tracking-[0.2em] uppercase ${light ? 'text-[#e6c45a]' : 'text-[#a8841a]'}`}>
        {children}
      </span>
      {center && <span className="h-px w-10 bg-[#c9a227]" />}
    </div>
  )
}
