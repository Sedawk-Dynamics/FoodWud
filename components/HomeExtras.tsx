'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CountUp, FloatingLeaves, LeafMark, Marquee, SplitWords } from './fx'
import { teaRanges } from '@/lib/products'
import { whatsappLink } from '@/lib/contact'
import WhatsAppIcon from './WhatsAppIcon'

const ease = [0.22, 1, 0.36, 1] as const

/* ---------------------------- Promise ribbon ---------------------------- */
export function PromiseRibbon() {
  return (
    <div className="relative bg-[#0d3d1a] border-y border-[#c9a227]/30 py-4">
      <Marquee
        speed={45}
        items={[
          'Pure in Every Leaf',
          'Upton Tea — Available Now',
          'ISO 9001:2015 Certified',
          'FSSAI Licensed',
          'Hygienically Packed',
          'Assam & Himalayan Hill Blend',
          'Sachets from ₹5',
          'Spices, Makhana & Mustard Oil Coming Soon',
        ]}
        itemClassName="text-[#e6c45a] text-xs sm:text-sm font-semibold uppercase tracking-[0.2em]"
      />
    </div>
  )
}

/* ------------------------------ Stats band ------------------------------ */
const packOptions = teaRanges.reduce((n, r) => n + r.packs.length, 0)

const stats = [
  { to: teaRanges.length, label: 'Upton Tea Packs', sub: 'Pouch, Gold, Jar Premium & Platinum' },
  { to: packOptions, label: 'Pack Sizes & Prices', sub: 'From a single-cup sachet to 3kg' },
  { to: 5, prefix: '₹', label: 'Starting Price', sub: 'Premium tea for every home' },
  { to: 3, label: 'New Lines Coming', sub: 'Spices, Fox Nuts & Mustard Oil' },
]

export function StatsBand() {
  return (
    <section className="shine-sweep relative bg-[#c9a227] py-14 lg:py-16 overflow-hidden">
      <FloatingLeaves color="#0d3d1a" opacity={0.1} />
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0d3d1a 1px, transparent 0)', backgroundSize: '28px 28px' }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease }}
            className={`text-center px-4 border-[#0d3d1a]/15 ${i % 2 === 1 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <p className="font-serif text-5xl md:text-6xl font-bold text-[#0d3d1a] leading-none mb-3">
              <CountUp to={s.to} prefix={s.prefix} />
            </p>
            <p className="text-[#0d3d1a] font-bold text-xs sm:text-sm uppercase tracking-[0.14em]">{s.label}</p>
            <p className="text-[#0d3d1a]/65 text-xs mt-1">{s.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* --------------------------- Tea guide teaser --------------------------- */
function SteamingCup() {
  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
      {/* Halo + rotating dashed ring */}
      <div className="absolute inset-6 rounded-full bg-[#c9a227]/10 animate-halo" />
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#c9a227]/40 animate-[spin_40s_linear_infinite]" />
      <div className="absolute inset-10 rounded-full border border-[#c9a227]/20" />

      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Steam */}
        {[78, 100, 122].map((x, i) => (
          <path
            key={x}
            className="steam"
            style={{ animationDelay: `${i * 0.9}s` }}
            d={`M${x} 92 q -8 -10 0 -20 q 8 -10 0 -20`}
            fill="none"
            stroke="#e6c45a"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ))}
        {/* Saucer */}
        <ellipse cx="100" cy="150" rx="62" ry="10" fill="#c9a227" opacity="0.25" />
        <ellipse cx="100" cy="147" rx="56" ry="8" fill="none" stroke="#c9a227" strokeWidth="3" />
        {/* Cup */}
        <path d="M58 98 h84 v8 c0 26 -18 40 -42 40 s-42 -14 -42 -40 z" fill="#0d3d1a" stroke="#c9a227" strokeWidth="3" strokeLinejoin="round" />
        <path d="M142 108 c16 0 18 22 0 26" fill="none" stroke="#c9a227" strokeWidth="3" strokeLinecap="round" />
        {/* Tea surface */}
        <ellipse cx="100" cy="99" rx="40" ry="5" fill="#b5651d" />
        <ellipse cx="94" cy="98" rx="14" ry="1.6" fill="#e6c45a" opacity="0.6" />
        {/* Gold band */}
        <path d="M62 118 h76" stroke="#c9a227" strokeWidth="2" opacity="0.7" />
      </svg>

      {/* Orbiting leaf */}
      <div className="absolute inset-0 animate-[spin_14s_linear_infinite]">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2">
          <LeafMark size={22} />
        </span>
      </div>
    </div>
  )
}

export function TeaGuideTeaser() {
  return (
    <section className="relative bg-[#0d3d1a] py-24 lg:py-28 overflow-hidden">
      <FloatingLeaves color="#c9a227" opacity={0.12} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_left,_rgba(201,162,39,0.14)_0%,_transparent_60%)]" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease }}
        >
          <SteamingCup />
        </motion.div>

        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-[#c9a227]" />
            <span className="text-[#e6c45a] text-xs font-bold tracking-[0.2em] uppercase">The Upton Tea Guide</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-[1.1]">
            <SplitWords text="Your perfect cup," />
            <br />
            <SplitWords text="in five easy steps." className="italic text-gold-animated" delay={0.25} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/65 text-lg leading-relaxed mb-8 max-w-lg"
          >
            Pick how many cups and how strong you like it, and the guide works out the water, tea and milk for you.
            Plus elaichi, adrak and masala twists.
          </motion.p>

          <div className="flex flex-wrap gap-2 mb-10">
            {['Chai calculator', 'Elaichi · Adrak · Masala', 'What CTC means', 'Keeping tea fresh'].map((chip, i) => (
              <motion.span
                key={chip}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                className="px-4 py-2 rounded-full text-xs font-medium bg-white/5 text-white/80 border border-white/15"
              >
                {chip}
              </motion.span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/tea-guide"
                className="shine-sweep relative inline-flex items-center gap-3 bg-[#c9a227] text-[#0d3d1a] px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#e6c45a] transition-colors"
              >
                Open the Tea Guide
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
            <a
              href={whatsappLink("Hi Foodwud, I'd like to order Upton Tea.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 text-white px-7 py-4 rounded-full text-sm font-semibold hover:border-[#25D366] hover:text-[#5ee08f] transition-colors"
            >
              <WhatsAppIcon size={18} />
              Order Upton Tea
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------- Tagline marquee --------------------------- */
export function TaglineMarquee() {
  return (
    <div className="bg-[#faf8f2] py-10 lg:py-14 overflow-hidden border-t border-[#d4e8d4]">
      <Marquee
        speed={60}
        items={['Pure by Nature', 'Trusted for Generations', 'Good Food Builds Good Life', 'Every Sip, Pure Satisfaction']}
        itemClassName="font-serif text-5xl md:text-7xl lg:text-8xl text-outline-green hover:text-[#1a5c2a] transition-colors duration-500"
        separator={<LeafMark size={36} />}
      />
    </div>
  )
}
