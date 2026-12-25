'use client'

// Reusable motion effects for the Foodwud site (brand greens #0d3d1a / #1a5c2a, gold #c9a227 / #e6c45a).

import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

/* ------------------------------ SplitWords ------------------------------ */
/** Heading text that slides up word by word when scrolled into view. */
export function SplitWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.07,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
}) {
  const words = text.split(' ')
  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((w, i) => (
          <span key={`${w}-${i}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className={`inline-block ${className}`}
                variants={{
                  hidden: { y: '110%', opacity: 0 },
                  show: { y: '0%', opacity: 1, transition: { duration: 0.75, ease } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </motion.span>
    </>
  )
}

/* -------------------------------- CountUp ------------------------------- */
/** Number that counts up from 0 when it scrolls into view. */
export function CountUp({
  to,
  prefix = '',
  suffix = '',
  duration = 1.8,
}: {
  to: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(to)
      return
    }
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, reduce, to, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  )
}

/* -------------------------------- Marquee ------------------------------- */
/** Endless horizontal ribbon of text. Pauses on hover. */
export function Marquee({
  items,
  reverse = false,
  speed = 40,
  className = '',
  itemClassName = '',
  separator,
}: {
  items: string[]
  reverse?: boolean
  speed?: number
  className?: string
  itemClassName?: string
  separator?: React.ReactNode
}) {
  const row = (hidden: boolean) => (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className={`whitespace-nowrap ${itemClassName}`}>{item}</span>
          <span className="mx-6 sm:mx-8 flex items-center">{separator ?? <LeafMark />}</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`marquee group relative flex overflow-hidden select-none ${className}`}>
      <div
        className="marquee-track flex w-max group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

export function LeafMark({ className = 'text-[#c9a227]', size = 16 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-8 2z" />
    </svg>
  )
}

/* ---------------------------- FloatingLeaves ---------------------------- */
// Fixed positions (no randomness) so server and client render the same markup.
const LEAVES = [
  { top: '8%', left: '4%', size: 34, dur: 14, delay: 0, rot: -20 },
  { top: '22%', left: '92%', size: 26, dur: 17, delay: 2, rot: 30 },
  { top: '55%', left: '7%', size: 22, dur: 15, delay: 4, rot: 60 },
  { top: '70%', left: '88%', size: 38, dur: 19, delay: 1, rot: -45 },
  { top: '88%', left: '45%', size: 20, dur: 16, delay: 3, rot: 15 },
  { top: '38%', left: '50%', size: 18, dur: 18, delay: 5, rot: -70 },
]

/** Soft tea leaves drifting in a section background. Parent must be `relative`. */
export function FloatingLeaves({ color = '#1a5c2a', opacity = 0.12, count = 6 }: { color?: string; opacity?: number; count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {LEAVES.slice(0, count).map((l, i) => (
        <span
          key={i}
          className="leaf-float absolute"
          style={{
            top: l.top,
            left: l.left,
            opacity,
            animationDuration: `${l.dur}s`,
            animationDelay: `-${l.delay}s`,
            ['--leaf-rot' as string]: `${l.rot}deg`,
          }}
        >
          <svg width={l.size} height={l.size} viewBox="0 0 24 24" fill={color}>
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-8 2z" />
          </svg>
        </span>
      ))}
    </div>
  )
}

/* -------------------------------- Parallax ------------------------------ */
/** Moves its content slightly against the scroll. Use inside an overflow-hidden frame. */
export function Parallax({
  children,
  offset = 40,
  scale = 1,
  className = '',
}: {
  children: React.ReactNode
  offset?: number
  scale?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  return (
    <motion.div ref={ref} style={{ y: reduce ? 0 : y, scale }} className={className}>
      {children}
    </motion.div>
  )
}

/* ----------------------------- SpotlightCard ---------------------------- */
/** Card with a soft gold glow that follows the cursor. */
export function SpotlightCard({
  children,
  className = '',
  glow = 'rgba(201,162,39,0.16)',
}: {
  children: React.ReactNode
  className?: string
  glow?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={onMove} className={`group/spot relative overflow-hidden ${className}`}>
      <span
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/spot:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), ${glow}, transparent 70%)` }}
        aria-hidden="true"
      />
      <div className="relative">{children}</div>
    </div>
  )
}
