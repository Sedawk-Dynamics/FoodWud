'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

// How long each slide stays on screen before auto-advancing (ms).
const SLIDE_DURATION = 6000

// `cta` is the clickable hotspot laid over the button that is printed in the banner
// artwork. Its box is in percent of the image size, measured from the source PNGs.
const slides = [
  {
    id: 1,
    image: '/images/hero/hero-banner-1.png',
    alt: "Upton Tea - Nature's Finest. Perfectly Crafted.",
    cta: {
      label: 'Explore Collection',
      href: '#products',
      box: { left: 6.06, top: 62.97, width: 17.76, height: 6.76 },
    },
  },
  {
    id: 2,
    image: '/images/hero/hero-banner-2.png',
    alt: 'Upton Tea - Better Leaves. Better Every Day.',
    cta: {
      label: 'Discover the Difference',
      href: '#why-us',
      box: { left: 5.99, top: 63.0, width: 20.56, height: 7.26 },
    },
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [ctaHovered, setCtaHovered] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()

  const paused = ctaHovered || tabHidden

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length)
  }, [])
  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [])
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), [])

  // Pause the slider while the browser tab is in the background.
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Fallback autoplay timer for users with reduced motion (the progress-bar
  // animation, which normally drives autoplay, is disabled for them).
  useEffect(() => {
    if (!reduceMotion || paused) return
    const t = setTimeout(next, SLIDE_DURATION)
    return () => clearTimeout(t)
  }, [reduceMotion, paused, current, next])

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const el = document.querySelector(href)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth' })
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) < 45) return
    if (dx < 0) next()
    else prev()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  return (
    <section
      id="home"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Upton Tea collections"
      className="relative mt-[72px] w-full aspect-[1900/828] overflow-hidden scroll-mt-[72px] bg-[#f3efe0] select-none"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
    >
      {/* Slides: all rendered and cross-faded; only the current one is interactive */}
      {slides.map((s, i) => {
        const active = i === current
        return (
          <motion.div
            key={s.id}
            className={`absolute inset-0 ${active ? 'z-10' : 'z-0 pointer-events-none'}`}
            initial={false}
            animate={{ opacity: active ? 1 : 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            aria-hidden={!active}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {/* Slow zoom on the active slide; the CTA hotspot sits inside so it zooms with the art */}
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ scale: active && !reduceMotion ? 1.045 : 1 }}
              transition={
                active
                  ? { duration: (SLIDE_DURATION + 1500) / 1000, ease: 'linear' }
                  : { duration: 1.2, ease: 'easeOut' }
              }
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                className="object-cover object-center"
                priority={i === 0}
                sizes="100vw"
                draggable={false}
              />

              <a
                href={s.cta.href}
                onClick={(e) => scrollTo(e, s.cta.href)}
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
                onFocus={() => setCtaHovered(true)}
                onBlur={() => setCtaHovered(false)}
                tabIndex={active ? 0 : -1}
                aria-label={s.cta.label}
                className="hero-cta group absolute rounded-full cursor-pointer outline-none"
                style={{
                  left: `${s.cta.box.left}%`,
                  top: `${s.cta.box.top}%`,
                  width: `${s.cta.box.width}%`,
                  height: `${s.cta.box.height}%`,
                }}
              >
                {/* Larger invisible tap target for small screens */}
                <span className="absolute -inset-3 sm:-inset-1 rounded-full" aria-hidden="true" />
                {/* Periodic light sweep to signal the button is clickable */}
                <span className="hero-cta-shine absolute inset-0 rounded-full overflow-hidden" aria-hidden="true" />
                {/* Hover / focus highlight */}
                <span
                  className="absolute inset-0 rounded-full ring-2 ring-transparent bg-white/0 transition-all duration-300 group-hover:ring-[#c9a227] group-hover:bg-white/10 group-hover:shadow-[0_0_28px_rgba(201,162,39,0.6)] group-focus-visible:ring-[#c9a227] group-focus-visible:shadow-[0_0_28px_rgba(201,162,39,0.6)] group-active:bg-black/10"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </motion.div>
        )
      })}

      {/* Navigation arrows (hidden on phones, where swiping works) */}
      <button
        onClick={prev}
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/75 backdrop-blur-md border border-white shadow-lg shadow-black/10 items-center justify-center text-[#0d3d1a] hover:bg-[#c9a227] hover:border-[#c9a227] hover:text-white hover:scale-105 transition-all duration-300 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={next}
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/75 backdrop-blur-md border border-white shadow-lg shadow-black/10 items-center justify-center text-[#0d3d1a] hover:bg-[#c9a227] hover:border-[#c9a227] hover:text-white hover:scale-105 transition-all duration-300 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={22} />
      </button>

      {/* Pagination with autoplay progress */}
      <div className="absolute bottom-2 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-2 rounded-full bg-black/20 backdrop-blur-md">
        {slides.map((s, i) => {
          const active = i === current
          return (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              className="cursor-pointer py-1"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={active}
            >
              <motion.span
                initial={false}
                animate={{ width: active ? 40 : 8 }}
                transition={{ duration: 0.4 }}
                className={`relative block h-1.5 sm:h-2 rounded-full overflow-hidden ${
                  active ? 'bg-white/40' : 'bg-white/70 hover:bg-white'
                }`}
              >
                {active && (
                  <span
                    key={current}
                    className="hero-progress absolute inset-y-0 left-0 rounded-full bg-[#c9a227]"
                    style={{
                      animationDuration: `${SLIDE_DURATION}ms`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                    onAnimationEnd={next}
                  />
                )}
              </motion.span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
