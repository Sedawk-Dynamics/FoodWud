'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import WhatsAppIcon from './WhatsAppIcon'
import { FloatingLeaves, SplitWords } from './fx'
import { phoneLines, whatsappLink } from '@/lib/contact'

// Web3Forms public access key (safe to ship in client code; it only allows form submissions to the account's inbox)
const WEB3FORMS_ACCESS_KEY = 'fe1cca0f-560f-46e7-9b6c-645cd3961f60'

export default function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    setSendError('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New enquiry from foodwud.com',
          from_name: 'Foodwud Website',
          ...formData,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed')
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', message: '' })
      setTimeout(() => setSubmitted(false), 4000)
    } catch {
      setSendError('Sorry, your message could not be sent. Please try again, or email us at info@foodwud.com.')
    } finally {
      setSending(false)
    }
  }

  const contactItems: {
    icon: React.ReactNode
    label: string
    lines: { text: string; href?: string; tag?: string; external?: boolean }[]
  }[] = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
      ),
      label: 'Address',
      lines: [{ text: 'Panchkulguri, Nimai, Matigara, Siliguri,\nDarjeeling, West Bengal 734010' }],
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      label: 'Phone & WhatsApp',
      lines: phoneLines.map((p) => ({ text: p.display, href: p.href, tag: p.tag, external: p.external })),
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      label: 'Email & Website',
      lines: [
        { text: 'info@foodwud.com', href: 'mailto:info@foodwud.com' },
        { text: 'www.foodwud.com', href: 'https://www.foodwud.com' },
      ],
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      label: 'Working Hours',
      lines: [{ text: 'Mon – Sat: 9:00 AM – 6:00 PM' }],
    },
  ]

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-32 bg-[#0d3d1a] relative overflow-hidden">
      <FloatingLeaves color="#c9a227" opacity={0.08} />
      {/* Background radial */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,162,39,0.08)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(26,92,42,0.2)_0%,_transparent_60%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-[#c9a227]" />
            <span className="text-[#c9a227] text-xs font-bold tracking-[0.2em] uppercase">Get In Touch</span>
            <span className="h-px w-12 bg-[#c9a227]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4 text-balance">
            <SplitWords text="Let's" /> <SplitWords text="Connect" className="text-gold-animated" delay={0.15} />
          </h2>
          <p className="text-white/60 text-base max-w-lg mx-auto leading-relaxed">
            Whether you are a retailer, distributor, or an enthusiast — we would love to hear from you. Reach out and explore partnership opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-4"
          >
            <h3 className="font-serif text-2xl text-white mb-6">Company Information</h3>

            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#c9a227]/40 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#c9a227]/15 border border-[#c9a227]/30 flex items-center justify-center text-[#c9a227] flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[#c9a227] text-xs font-semibold uppercase tracking-wide mb-1">{item.label}</p>
                  {item.lines.map((line) =>
                    line.tag ? (
                      <a
                        key={line.text}
                        href={line.href}
                        {...(line.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex items-center gap-2.5 py-0.5 text-white/75 hover:text-[#c9a227] text-sm leading-relaxed transition-colors"
                      >
                        <span
                          className={`inline-flex items-center justify-center gap-1 w-[84px] flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide border ${
                            line.tag === 'WhatsApp'
                              ? 'bg-[#25D366]/15 text-[#5ee08f] border-[#25D366]/40'
                              : line.tag === 'Toll Free'
                                ? 'bg-[#c9a227]/15 text-[#e6c45a] border-[#c9a227]/40'
                                : 'bg-white/5 text-white/60 border-white/15'
                          }`}
                        >
                          {line.tag === 'WhatsApp' && <WhatsAppIcon size={11} />}
                          {line.tag}
                        </span>
                        {line.text}
                      </a>
                    ) : line.href ? (
                      <a
                        key={line.text}
                        href={line.href}
                        className="block text-white/75 hover:text-[#c9a227] text-sm leading-relaxed transition-colors"
                      >
                        {line.text}
                      </a>
                    ) : (
                      <p key={line.text} className="text-white/75 text-sm leading-relaxed whitespace-pre-line">
                        {line.text}
                      </p>
                    )
                  )}
                </div>
              </motion.div>
            ))}

            {/* Registrations & Certifications */}
            <div className="p-5 rounded-2xl bg-[#c9a227]/10 border border-[#c9a227]/20 space-y-4">
              <div>
                <p className="text-[#c9a227] text-xs font-semibold uppercase tracking-wide mb-1">GST Number</p>
                <p className="text-white/75 text-sm font-mono">19AAGCF7122F1ZP</p>
              </div>
              <div>
                <p className="text-[#c9a227] text-xs font-semibold uppercase tracking-wide mb-1">Importer-Exporter Code (IEC)</p>
                <p className="text-white/75 text-sm font-mono">AAGCF7122F</p>
              </div>
              <div>
                <p className="text-[#c9a227] text-xs font-semibold uppercase tracking-wide mb-1">ISO Certified</p>
                <p className="text-white/75 text-sm font-mono">9001:2015</p>
              </div>
              <div>
                <p className="text-[#c9a227] text-xs font-semibold uppercase tracking-wide mb-1">FSSAI Licence</p>
                <p className="text-white/75 text-sm font-mono">22826080000524</p>
              </div>
            </div>

            {/* Distributor CTA */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-white font-semibold text-sm mb-1">Become Our Distributor Today!</p>
              <p className="text-white/60 text-xs leading-relaxed">
                Partner with Foodwud and grow together. Share your territory and requirement in the form and our team will connect with you.
              </p>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5b] shadow-lg shadow-[#25D366]/20 transition-colors"
            >
              <WhatsAppIcon size={20} />
              Chat with us on WhatsApp
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
              <h3 className="font-serif text-2xl text-white mb-6">Send Us a Message</h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#c9a227]/20 border-2 border-[#c9a227] flex items-center justify-center mb-4">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="text-white text-lg font-semibold mb-2">Message Sent!</p>
                  <p className="text-white/60 text-sm">Thank you for reaching out. We will get back to you shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-white/60 text-xs font-medium mb-2">Full Name *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#c9a227] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white/60 text-xs font-medium mb-2">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#c9a227] transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-white/60 text-xs font-medium mb-2">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#c9a227] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-white/60 text-xs font-medium mb-2">Message *</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your inquiry — distribution, retail partnership, bulk order, etc."
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#c9a227] transition-colors resize-none"
                    />
                  </div>
                  {sendError && <p className="text-red-300 text-xs">{sendError}</p>}
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[#c9a227] text-[#0d3d1a] py-4 rounded-xl font-semibold text-sm hover:bg-[#e6c45a] transition-colors duration-300 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? 'Sending...' : 'Send Message'}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
        {/* Google Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 rounded-3xl overflow-hidden border border-white/10 h-[300px] md:h-[400px]"
        >
          <iframe
            title="Foodwud location on Google Maps"
            src="https://www.google.com/maps?q=26.756463,88.349046&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  )
}
