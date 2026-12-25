'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { founder, founderDisplayName } from '@/lib/founder'
import { TOLL_FREE, whatsappLink } from '@/lib/contact'
import { Reveal, Eyebrow, ease } from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'

const LOGO = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EzMT6aFTP81C5n6QG77TolKBFEo7yZ.png'

const principles = [
  {
    title: 'Our Mission',
    body: 'To provide high-quality FMCG products that enrich everyday life while maintaining the highest standards of quality, hygiene, and customer satisfaction.',
    icon: <path d="M12 22V12M12 12L6 6M12 12l6-6" />,
  },
  {
    title: 'Our Vision',
    body: "To become one of India's most trusted FMCG brands by delivering excellence in every product we offer.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </>
    ),
  },
  {
    title: 'Our Belief',
    body: 'Quality, affordability, and trust are the foundation of every successful brand — and good food builds good life.',
    icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />,
  },
]

const values = ['Quality', 'Trust', 'Integrity', 'Innovation', 'Food Safety', 'Sustainability']

const journey = [
  {
    step: 'The idea',
    title: 'A brand people can depend on',
    body: 'Foodwud began with a simple vision: safe, hygienic, high-quality food, in reliable packaging, from a brand households can trust.',
  },
  {
    step: 'The foundation',
    title: 'Quality built in from day one',
    body: 'ISO 9001:2015 certified and FSSAI licensed (22826080000524), with every product hygienically processed and packed.',
  },
  {
    step: 'The first brand',
    title: 'Upton Tea reaches Indian homes',
    body: 'A premium Assam & Himalayan hill tea blend, available now in four packs, from a ₹5 sachet to a 3kg jar.',
    link: { href: '/tea-guide', label: 'Explore the Tea Guide' },
  },
  {
    step: "What's next",
    title: 'A growing family of products',
    body: 'Foodwud Spice Range, Premium Fox Nuts (makhana) and Premium Mustard Oil are on their way.',
    link: { href: '/#products', label: 'See upcoming products' },
  },
]

export default function FounderProfile() {
  const { message } = founder

  return (
    <div className="bg-[#faf8f2] text-[#0d3d1a]">
      {/* ------------------------------ Header ------------------------------ */}
      <header className="relative mt-[72px] bg-[#0d3d1a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,162,39,0.16)_0%,_transparent_55%)]" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.05]" aria-hidden="true">
          <div
            className="w-full h-full"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #c9a227 1px, transparent 0)', backgroundSize: '36px 36px' }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 lg:pt-14 lg:pb-28">
          <nav aria-label="Breadcrumb" className="mb-10 lg:mb-14">
            <ol className="flex items-center gap-2 text-xs text-white/45">
              <li>
                <Link href="/" className="hover:text-[#e6c45a] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80 font-medium" aria-current="page">
                Our Founder
              </li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
              className="lg:col-span-5 flex justify-center lg:justify-start"
            >
              <div className="relative w-full max-w-[380px]">
                <div className="absolute -inset-3 rounded-[2.25rem] border border-[#c9a227]/40" aria-hidden="true" />
                <div className="absolute -bottom-6 -right-6 w-full h-full rounded-[2rem] bg-[#c9a227]/15" aria-hidden="true" />
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-black/40">
                  <Image
                    src={founder.photo}
                    alt={`${founderDisplayName}, ${founder.company}`}
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 90vw, 380px"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="absolute -top-5 -right-5 w-14 h-14 rounded-full bg-[#c9a227] flex items-center justify-center shadow-xl">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#0d3d1a" aria-hidden="true">
                    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Intro */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="lg:col-span-7"
            >
              <Eyebrow light>Meet Our Founder</Eyebrow>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-4 text-balance">
                {founder.name ? (
                  founder.name
                ) : (
                  <>
                    The Founder <span className="italic text-[#e6c45a]">of Foodwud</span>
                  </>
                )}
              </h1>
              <p className="text-[#e6c45a] font-semibold tracking-wide mb-6">
                {founder.title} · {founder.company}
              </p>
              <p className="text-white/70 text-lg leading-relaxed max-w-xl mb-8">{founder.intro}</p>

              <blockquote className="relative pl-6 border-l-2 border-[#c9a227] mb-10 max-w-xl">
                <p className="font-serif italic text-2xl md:text-3xl text-white leading-snug">
                  &ldquo;Quality food begins with trust.&rdquo;
                </p>
              </blockquote>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#message"
                  className="inline-flex items-center gap-2 bg-[#c9a227] text-[#0d3d1a] px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#e6c45a] transition-colors"
                >
                  Read the Message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </svg>
                </a>
                {founder.linkedin && (
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:border-[#c9a227] hover:text-[#e6c45a] transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM6 9H2v12h4zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    </svg>
                    Connect on LinkedIn
                  </a>
                )}
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 border border-white/25 text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:border-[#c9a227] hover:text-[#e6c45a] transition-colors"
                >
                  Get In Touch
                </Link>
              </div>

              <div className="flex flex-wrap gap-2 mt-10">
                {['Est. in Siliguri', 'Himalayan Heritage', 'ISO 9001:2015', 'FSSAI Licensed', 'Consumer First'].map((chip) => (
                  <span
                    key={chip}
                    className="px-3.5 py-1.5 rounded-full text-[11px] font-medium bg-white/5 text-white/70 border border-white/15"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* ------------------------------ Message ----------------------------- */}
      <section id="message" className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <Reveal className="text-center mb-12">
          <Eyebrow center>A Message From Our Founder</Eyebrow>
          <h2 className="font-serif text-4xl md:text-5xl text-balance">In the founder&apos;s words</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="relative bg-white rounded-[2rem] border border-[#0d3d1a]/10 shadow-xl shadow-[#0d3d1a]/5 p-8 sm:p-12 lg:p-16">
            <span className="absolute top-6 left-8 font-serif text-[9rem] leading-none text-[#c9a227]/15 select-none" aria-hidden="true">
              &ldquo;
            </span>
            <div className="relative">
              <p className="text-[#1a5c2a] font-semibold text-sm tracking-wide uppercase mb-8">— {message.salutation}</p>
              <p className="font-serif italic text-xl md:text-2xl leading-relaxed text-[#0d3d1a] mb-8">
                &ldquo;{message.lead}&rdquo;
              </p>
              <div className="space-y-5 text-[#4a6650] text-base md:text-lg leading-relaxed">
                {message.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-[#0d3d1a]/10 flex items-center justify-between flex-wrap gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#c9a227]">
                    <Image src={founder.photo} alt="" fill className="object-cover object-top" sizes="56px" />
                  </div>
                  <div>
                    <p className="text-[#0d3d1a]/60 text-sm">Warm regards,</p>
                    <p className="font-serif text-xl text-[#1a5c2a]">{founderDisplayName}</p>
                    {founder.name && <p className="text-[#a8841a] text-xs font-medium">{founder.title}</p>}
                  </div>
                </div>
                <Image src={LOGO} alt="Foodwud logo" width={120} height={34} className="h-9 w-auto object-contain opacity-70" />
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* -------------------------------- Bio ------------------------------- */}
      {founder.bio.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 lg:pb-32">
          <Reveal>
            <Eyebrow>About {founderDisplayName}</Eyebrow>
            <div className="space-y-5 text-[#4a6650] text-base md:text-lg leading-relaxed">
              {founder.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* ----------------------------- Principles --------------------------- */}
      <section className="bg-white border-y border-[#0d3d1a]/10 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <Eyebrow center>The Founder&apos;s Vision</Eyebrow>
            <h2 className="font-serif text-4xl md:text-5xl mb-5 text-balance">The principles behind Foodwud</h2>
            <p className="text-[#0d3d1a]/65 leading-relaxed">
              The ideas the company was founded on, and the standard every Foodwud product is held to.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="h-full">
                <div className="h-full p-8 rounded-3xl bg-[#faf8f2] border border-[#0d3d1a]/10 hover:border-[#c9a227] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0d3d1a]/5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-[#0d3d1a] text-[#e6c45a] flex items-center justify-center mb-6">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {p.icon}
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl mb-3">{p.title}</h3>
                  <p className="text-[#0d3d1a]/65 leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center">
            <p className="text-[#0d3d1a]/50 text-[11px] font-semibold uppercase tracking-wider mb-4">Core values</p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {values.map((v) => (
                <span
                  key={v}
                  className="px-5 py-2.5 rounded-full text-sm font-medium bg-[#0d3d1a] text-[#e6c45a] border border-[#1a5c2a]"
                >
                  {v}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ Journey ----------------------------- */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow center>Building Foodwud</Eyebrow>
          <h2 className="font-serif text-4xl md:text-5xl text-balance">From a simple vision to a growing brand</h2>
        </Reveal>

        <ol className="relative">
          <span className="absolute left-5 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-[#c9a227] via-[#c9a227]/50 to-transparent md:-translate-x-1/2" aria-hidden="true" />
          {journey.map((j, i) => {
            const right = i % 2 === 1
            return (
              <li key={j.step} className="relative pl-16 md:pl-0 pb-12 last:pb-0 md:grid md:grid-cols-2 md:gap-16">
                <span className="absolute left-5 md:left-1/2 top-1 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0d3d1a] border-4 border-[#faf8f2] text-[#e6c45a] font-serif font-bold flex items-center justify-center shadow-lg">
                  {i + 1}
                </span>
                <Reveal delay={0.05} className={right ? 'md:col-start-2' : 'md:text-right'}>
                  <p className="text-[#a8841a] text-[11px] font-bold uppercase tracking-[0.16em] mb-2">{j.step}</p>
                  <h3 className="font-serif text-2xl mb-2">{j.title}</h3>
                  <p className="text-[#0d3d1a]/65 leading-relaxed">{j.body}</p>
                  {j.link && (
                    <Link
                      href={j.link.href}
                      className="inline-flex items-center gap-1.5 mt-3 text-[#a8841a] text-sm font-semibold hover:text-[#0d3d1a] transition-colors"
                    >
                      {j.link.label} →
                    </Link>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ol>
      </section>

      {/* -------------------------------- CTA ------------------------------- */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <Reveal className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0d3d1a] p-8 sm:p-12 lg:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(201,162,39,0.2)_0%,_transparent_60%)]" aria-hidden="true" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <Eyebrow light>Grow With Us</Eyebrow>
                <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 text-balance">
                  Partner with Foodwud
                </h2>
                <p className="text-white/65 leading-relaxed max-w-md">
                  Whether you are a retailer, distributor or a business partner, we would love to hear from you.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 bg-[#c9a227] text-[#0d3d1a] px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#e6c45a] transition-colors"
                >
                  Send an Enquiry
                </Link>
                <a
                  href={whatsappLink("Hi Foodwud, I'd like to discuss a partnership.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#1ebe5b] transition-colors"
                >
                  <WhatsAppIcon size={18} />
                  WhatsApp
                </a>
                <a
                  href={TOLL_FREE.tel}
                  className="inline-flex items-center gap-2 border border-white/25 text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:border-[#c9a227] hover:text-[#e6c45a] transition-colors"
                >
                  Toll Free: {TOLL_FREE.display}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
