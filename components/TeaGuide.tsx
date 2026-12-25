'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { teaRanges, startingPrice } from '@/lib/products'
import { TOLL_FREE, whatsappLink } from '@/lib/contact'
import WhatsAppIcon from './WhatsAppIcon'
import { Reveal, Eyebrow, ease } from './Reveal'

const contents = [
  { id: 'ctc', title: 'What CTC means', sub: 'Crush, tear, curl', image: '/products/upton-tea-jar-premium.jpeg' },
  { id: 'chai', title: 'Making chai', sub: 'Five steps on the stove', image: '/products/upton-tea-gold.jpeg' },
  { id: 'twists', title: 'Give it a twist', sub: 'Elaichi, adrak & more', image: '/products/upton-tea-poster.png' },
  { id: 'range', title: 'Pick your pack', sub: 'Four Upton Tea packs', image: '/products/upton-tea-pouch.jpeg' },
  { id: 'storing', title: 'Keeping tea fresh', sub: 'Once the pack is open', image: '/products/upton-tea-jar-platinum.jpeg' },
  { id: 'origin', title: 'From the hills', sub: 'Assam & Himalayan hill tea', image: '/images/about-darjeeling.png' },
]

/* ------------------------------ Chai calculator ------------------------- */

const strengths = [
  { key: 'light', label: 'Lighter', teaPerCup: 1, spoon: 'level', boil: 1 },
  { key: 'usual', label: 'The usual', teaPerCup: 1, spoon: 'heaped', boil: 2 },
  { key: 'strong', label: 'Stronger', teaPerCup: 1.5, spoon: 'heaped', boil: 3 },
] as const

const fmtSpoons = (n: number) => {
  const whole = Math.floor(n)
  const half = n - whole >= 0.5
  return `${whole > 0 ? whole : ''}${half ? '½' : ''}`
}

function ChaiCalculator() {
  const [cups, setCups] = useState(2)
  const [strengthIdx, setStrengthIdx] = useState(1)
  const s = strengths[strengthIdx]

  const water = `${150 * cups} ml`
  const milk = `${50 * cups} ml`
  const teaCount = s.teaPerCup * cups
  const tea = `${fmtSpoons(teaCount)} ${s.spoon} tsp`
  const sugar = `${cups}–${cups * 2} tsp`
  const boil = `${s.boil} min${s.boil > 1 ? 's' : ''}`

  const steps = [
    { title: 'Boil the water', body: `Bring ${water} of water to a rolling boil in a saucepan.` },
    {
      title: 'Add Upton Tea',
      body: `Add ${tea} of Upton Tea and let it boil for about ${boil}, until the liquor turns a deep red-brown.`,
    },
    { title: 'Add milk and sugar', body: `Pour in ${milk} of milk, and ${sugar} of sugar if you take it.` },
    {
      title: 'Let it rise twice',
      body: 'Bring it back to the boil. As it rises, lift the pan off the heat, then put it back and let it rise once more.',
    },
    { title: 'Strain and serve', body: 'Strain into cups or kulhads and serve hot.' },
  ]

  const ingredients = [
    { label: 'Water', value: water },
    { label: 'Upton Tea', value: tea },
    { label: 'Milk', value: milk },
    { label: 'Sugar', value: `${sugar} (optional)` },
  ]

  return (
    <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
      {/* Controls + ingredients */}
      <div className="lg:col-span-2 rounded-3xl bg-white/[0.06] border border-white/10 p-6 sm:p-8 h-fit lg:sticky lg:top-28">
        <p className="text-white/50 text-[11px] font-semibold uppercase tracking-wider mb-3">How many cups?</p>
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => setCups(n)}
              aria-pressed={cups === n}
              className={`py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 cursor-pointer ${
                cups === n
                  ? 'bg-[#c9a227] text-[#0d3d1a] border-[#c9a227]'
                  : 'bg-white/5 text-white/75 border-white/15 hover:border-[#c9a227]/50'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <p className="text-white/50 text-[11px] font-semibold uppercase tracking-wider mb-3">How strong?</p>
        <div className="relative grid grid-cols-3 p-1 rounded-full bg-black/25 border border-white/10 mb-8">
          {strengths.map((st, i) => (
            <button
              key={st.key}
              onClick={() => setStrengthIdx(i)}
              aria-pressed={strengthIdx === i}
              className={`relative z-10 py-2 rounded-full text-xs font-semibold transition-colors duration-300 cursor-pointer ${
                strengthIdx === i ? 'text-[#0d3d1a]' : 'text-white/70 hover:text-white'
              }`}
            >
              {strengthIdx === i && (
                <motion.span
                  layoutId="strength-pill"
                  className="absolute inset-0 rounded-full bg-[#c9a227] -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {st.label}
            </button>
          ))}
        </div>

        <p className="text-[#e6c45a] text-[11px] font-bold uppercase tracking-[0.16em] mb-3">
          You will need · {cups} {cups === 1 ? 'cup' : 'cups'}
        </p>
        <dl className="divide-y divide-white/10">
          {ingredients.map((ing) => (
            <div key={ing.label} className="flex items-center justify-between gap-4 py-3">
              <dt className="text-white/60 text-sm">{ing.label}</dt>
              <AnimatePresence mode="wait" initial={false}>
                <motion.dd
                  key={ing.value}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="text-white font-semibold text-sm text-right"
                >
                  {ing.value}
                </motion.dd>
              </AnimatePresence>
            </div>
          ))}
        </dl>
        <p className="text-white/40 text-xs leading-relaxed mt-4">
          A guide, not a rule: add a little more tea for a darker, kadak cup, or more milk for a creamier one.
        </p>
      </div>

      {/* Steps */}
      <ol className="lg:col-span-3 space-y-4">
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease }}
            className="flex gap-5 p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#c9a227]/40 transition-colors duration-300"
          >
            <span className="flex-shrink-0 w-11 h-11 rounded-full bg-[#c9a227] text-[#0d3d1a] font-serif text-lg font-bold flex items-center justify-center">
              {i + 1}
            </span>
            <div>
              <h3 className="text-white font-semibold text-base mb-1">{step.title}</h3>
              <p className="text-white/65 text-sm leading-relaxed">{step.body}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

/* -------------------------------- Twists -------------------------------- */

const twists = [
  {
    key: 'elaichi',
    label: 'Elaichi',
    title: 'Cardamom (elaichi) chai',
    add: '1–2 green cardamom pods per cup',
    when: 'With the tea, at the boil',
    tip: 'Crush the pods lightly so the husk opens and the seeds give up their flavour. Whole pods give only a gentle scent.',
  },
  {
    key: 'adrak',
    label: 'Adrak',
    title: 'Ginger (adrak) chai',
    add: 'About 1 cm of fresh ginger per cup, grated or crushed',
    when: 'In the water, before the tea',
    tip: 'Let the ginger boil in the water for a minute first. Adding raw ginger straight to hot milk can make it split.',
  },
  {
    key: 'masala',
    label: 'Masala',
    title: 'Masala chai',
    add: 'A pinch of chai masala per cup, or a few whole spices: cardamom, clove, a small piece of cinnamon, a crushed black peppercorn',
    when: 'In the boiling water, with the tea',
    tip: 'Whole spices are gentler; ground masala is stronger, so start with a small pinch and adjust.',
  },
  {
    key: 'tulsi',
    label: 'Tulsi',
    title: 'Tulsi chai',
    add: '3–4 fresh tulsi (holy basil) leaves per cup',
    when: 'In the water, before the tea',
    tip: 'Tear the leaves before adding them. Pairs well with a little ginger on a cold morning.',
  },
]

function Twists() {
  const [active, setActive] = useState(0)
  const t = twists[active]
  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      <div>
        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Chai variations">
          {twists.map((tw, i) => (
            <button
              key={tw.key}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 cursor-pointer ${
                active === i
                  ? 'bg-[#0d3d1a] text-[#e6c45a] border-[#0d3d1a]'
                  : 'bg-white text-[#0d3d1a]/75 border-[#0d3d1a]/15 hover:border-[#c9a227]'
              }`}
            >
              {tw.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={t.key}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl bg-white border border-[#0d3d1a]/10 p-6 sm:p-8 shadow-xl shadow-[#0d3d1a]/5"
          >
            <h3 className="font-serif text-2xl text-[#0d3d1a] mb-5">{t.title}</h3>
            <dl className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <dt className="text-[#a8841a] text-[10px] font-bold uppercase tracking-[0.16em] mb-1">Add</dt>
                <dd className="text-[#0d3d1a]/80 text-sm leading-relaxed">{t.add}</dd>
              </div>
              <div>
                <dt className="text-[#a8841a] text-[10px] font-bold uppercase tracking-[0.16em] mb-1">When</dt>
                <dd className="text-[#0d3d1a]/80 text-sm leading-relaxed">{t.when}</dd>
              </div>
            </dl>
            <p className="flex gap-3 text-sm text-[#0d3d1a]/70 leading-relaxed p-4 rounded-2xl bg-[#faf8f2] border border-[#c9a227]/25">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              {t.tip}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative aspect-[506/701] w-full max-w-sm lg:max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-[#0d3d1a]/20 bg-[#0d3d1a]">
        <Image
          src="/products/upton-tea-poster.png"
          alt="Upton Tea poster showing the full range of packs"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 384px, 448px"
        />
      </div>
    </div>
  )
}

/* --------------------------------- Page --------------------------------- */

const goodFor: Record<string, string> = {
  pouch: 'Single cups, travel, or trying Upton Tea for the first time. Sachets start at ₹5.',
  gold: 'A 250g pouch for the kitchen shelf, for the everyday family cup.',
  'jar-premium': 'Strong, aromatic CTC in a reusable jar, in sizes up to 3kg for big households.',
  'jar-platinum': 'The premium pick of the range, in a reusable jar.',
}

const storingTips = [
  {
    title: 'Airtight, always',
    body: 'Close the jar lid, or press out the air and clip the pouch, as soon as you have taken what you need.',
    icon: <path d="M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z" />,
  },
  {
    title: 'Cool and dry',
    body: 'Keep it away from the stove, kettle steam and direct sunlight. Heat and damp dull the flavour.',
    icon: <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />,
  },
  {
    title: 'Away from strong smells',
    body: 'Tea soaks up aromas. Store it apart from spices, coffee, onions and garlic.',
    icon: <path d="M12 2C8 6 6 9 6 13a6 6 0 0 0 12 0c0-4-2-7-6-11z" />,
  },
  {
    title: 'A dry spoon',
    body: 'A wet spoon brings moisture into the pack and makes the granules clump. Use a dry one every time.',
    icon: <path d="M15 3a4 4 0 0 1 0 8 4 4 0 0 1-3-1.4L4 18l2 2 8.4-8A4 4 0 0 1 15 3z" />,
  },
]

export default function TeaGuide() {
  return (
    <div className="bg-[#faf8f2] text-[#0d3d1a]">
      {/* ------------------------------ Header ------------------------------ */}
      <header className="relative mt-[72px] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" aria-hidden="true">
          <div
            className="w-full h-full"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0d3d1a 1px, transparent 0)', backgroundSize: '32px 32px' }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-xs text-[#0d3d1a]/50">
              <li>
                <Link href="/" className="hover:text-[#a8841a] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#0d3d1a] font-medium" aria-current="page">
                Tea Guide
              </li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              <Eyebrow>Upton Tea · Tea Guide</Eyebrow>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6 text-balance">
                The Upton <span className="italic text-[#a8841a]">Tea Guide</span>
              </h1>
              <p className="text-[#0d3d1a]/70 text-lg leading-relaxed max-w-xl mb-8">
                How CTC tea works, how to make a good pot of chai on the stove, a few easy twists, and how to keep
                your pack fresh once it is open.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#chai"
                  className="inline-flex items-center gap-2 bg-[#0d3d1a] text-[#e6c45a] px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#1a5c2a] transition-colors"
                >
                  Start Brewing
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </svg>
                </a>
                <a
                  href="#range"
                  className="inline-flex items-center gap-2 border border-[#0d3d1a]/20 text-[#0d3d1a] px-7 py-3.5 rounded-full text-sm font-semibold hover:border-[#c9a227] hover:bg-white transition-colors"
                >
                  See the Range
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="relative h-[360px] sm:h-[440px]"
            >
              <div className="absolute right-0 top-0 w-[68%] h-[88%] rounded-3xl overflow-hidden shadow-2xl shadow-[#0d3d1a]/20">
                <Image
                  src="/images/about-darjeeling.png"
                  alt="Misty tea gardens in the Himalayan foothills"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 70vw, 35vw"
                  priority
                />
              </div>
              <div className="absolute left-0 bottom-0 w-[46%] aspect-square rounded-3xl overflow-hidden border-[6px] border-[#faf8f2] shadow-2xl shadow-[#0d3d1a]/25">
                <Image
                  src="/products/upton-tea-jar-premium.jpeg"
                  alt="Upton Tea Jar Premium"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  priority
                />
              </div>
              <div className="absolute right-4 bottom-6 sm:right-8 bg-white rounded-2xl px-5 py-4 shadow-xl shadow-[#0d3d1a]/10 border border-[#0d3d1a]/5">
                <p className="text-[#a8841a] text-[10px] font-bold uppercase tracking-[0.16em] mb-1">Brew time</p>
                <p className="font-serif text-2xl leading-none">
                  ~5 <span className="text-sm font-sans text-[#0d3d1a]/60">minutes</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* -------------------------- Table of contents ----------------------- */}
      <section aria-label="In this guide" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 pb-20">
        <p className="text-[#0d3d1a]/50 text-[11px] font-semibold uppercase tracking-wider mb-4">In this guide</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {contents.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.05}>
              <a
                href={`#${c.id}`}
                className="group flex flex-col h-full rounded-2xl bg-white border border-[#0d3d1a]/10 overflow-hidden hover:border-[#c9a227] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0d3d1a]/10 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[#a8841a] text-[10px] font-bold tracking-wider mb-1">0{i + 1}</p>
                  <p className="font-semibold text-sm leading-snug">{c.title}</p>
                  <p className="text-[#0d3d1a]/55 text-xs mt-0.5">{c.sub}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------- CTC ------------------------------- */}
      <section id="ctc" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <figure>
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-[#0d3d1a]/15">
                <Image
                  src="/products/upton-tea-jar-premium.jpeg"
                  alt="Upton Tea Jar Premium, CTC black tea"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <figcaption className="text-[#0d3d1a]/50 text-xs mt-3">
                Upton Tea Jar Premium: CTC black tea. Strong, aromatic, refreshing.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>01 · The leaf</Eyebrow>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">What CTC means</h2>
            <p className="text-[#0d3d1a]/70 leading-relaxed mb-8">
              CTC stands for <strong className="text-[#0d3d1a]">crush, tear, curl</strong>, the way the leaf is
              processed. Instead of being rolled whole, freshly withered leaves pass through sets of rollers that turn
              them into small, tight, even granules.
            </p>
            <ol className="space-y-4 mb-8">
              {[
                ['Crush', 'Rollers break the leaf open so its juices are released.'],
                ['Tear', 'The leaf is torn into small pieces of an even size.'],
                ['Curl', 'The pieces curl into the round granules you see in the pack.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-[#c9a227] text-[#a8841a] font-serif font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="text-[#0d3d1a]/65 text-sm leading-relaxed">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-[#0d3d1a]/70 leading-relaxed">
              Because the granules are small, they give up colour and flavour quickly. That is why CTC brews a strong,
              bright cup in a few minutes and stands up so well to milk and sugar: it is the tea behind most Indian
              chai.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------- Chai ------------------------------- */}
      <section id="chai" className="scroll-mt-20 bg-[#0d3d1a] relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,162,39,0.12)_0%,_transparent_55%)]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <Eyebrow light>02 · On the stove</Eyebrow>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-5">Making chai with Upton Tea</h2>
            <p className="text-white/65 leading-relaxed">
              Choose how many cups you are making and how strong you like it. The quantities in the steps update to
              match.
            </p>
          </Reveal>
          <ChaiCalculator />
        </div>
      </section>

      {/* ------------------------------ Twists ------------------------------ */}
      <section id="twists" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <Reveal className="max-w-2xl mb-12">
          <Eyebrow>03 · Variations</Eyebrow>
          <h2 className="font-serif text-4xl md:text-5xl mb-5">Give it a twist</h2>
          <p className="text-[#0d3d1a]/70 leading-relaxed">
            Start with the everyday recipe above, then add one of these. Everything else stays the same.
          </p>
        </Reveal>
        <Twists />
      </section>

      {/* ------------------------------- Range ------------------------------ */}
      <section id="range" className="scroll-mt-24 bg-white border-y border-[#0d3d1a]/10 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <Eyebrow>04 · The range</Eyebrow>
              <h2 className="font-serif text-4xl md:text-5xl mb-5">Pick your pack</h2>
              <p className="text-[#0d3d1a]/70 leading-relaxed">
                Upton Tea comes in four packs, from a single-cup sachet to a 3kg jar.
              </p>
            </div>
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 text-[#a8841a] text-sm font-semibold hover:text-[#0d3d1a] transition-colors"
            >
              View on the products page
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teaRanges.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.08} className="h-full">
                <article
                  className={`group flex flex-col h-full rounded-3xl overflow-hidden border bg-[#faf8f2] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#0d3d1a]/10 ${
                    r.premium ? 'border-[#c9a227]' : 'border-[#0d3d1a]/10 hover:border-[#c9a227]'
                  }`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-white">
                    <Image
                      src={r.photo}
                      alt={r.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {r.premium && (
                      <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-[#c9a227] text-[#0d3d1a] shadow-lg">
                        Premium
                      </span>
                    )}
                    <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/95 text-[#0d3d1a] shadow-lg">
                      From {startingPrice(r)}
                    </span>
                  </div>
                  <div className="flex flex-col flex-1 p-5">
                    <p className="text-[#a8841a] text-[10px] font-bold tracking-[0.14em] uppercase mb-1.5">{r.label}</p>
                    <h3 className="font-serif text-xl mb-2">{r.name}</h3>
                    <p className="text-[#0d3d1a]/65 text-sm leading-relaxed mb-4">{goodFor[r.id]}</p>
                    <p className="text-[#0d3d1a]/45 text-xs mb-5">
                      {r.packs.map((p) => `${p.size} ${p.price}`).join(' · ')}
                    </p>
                    <a
                      href={whatsappLink(`Hi Foodwud, I'd like to order ${r.name}. Please share availability.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-sm font-semibold bg-[#0d3d1a] text-[#e6c45a] hover:bg-[#1a5c2a] transition-colors"
                    >
                      <WhatsAppIcon size={15} />
                      Order on WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ Storing ----------------------------- */}
      <section id="storing" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-2">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-[#0d3d1a]/15">
              <Image
                src="/products/upton-tea-jar-platinum.jpeg"
                alt="Upton Tea Jar Platinum with its lid closed"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-3">
            <Reveal>
              <Eyebrow>05 · Storage</Eyebrow>
              <h2 className="font-serif text-4xl md:text-5xl mb-5">Keeping tea fresh</h2>
              <p className="text-[#0d3d1a]/70 leading-relaxed mb-10 max-w-xl">
                Once the pack is open, air, moisture and strong smells are what take the freshness out of tea. Four
                simple habits keep every cup tasting like the first.
              </p>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-4">
              {storingTips.map((tip, i) => (
                <Reveal key={tip.title} delay={i * 0.08}>
                  <div className="h-full p-6 rounded-2xl bg-white border border-[#0d3d1a]/10 hover:border-[#c9a227] transition-colors duration-300">
                    <div className="w-11 h-11 rounded-xl bg-[#c9a227]/15 text-[#a8841a] flex items-center justify-center mb-4">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {tip.icon}
                      </svg>
                    </div>
                    <h3 className="font-semibold mb-1.5">{tip.title}</h3>
                    <p className="text-[#0d3d1a]/65 text-sm leading-relaxed">{tip.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="text-[#0d3d1a]/50 text-xs mt-6">Always check the best-before date printed on your pack.</p>
          </div>
        </div>
      </section>

      {/* ------------------------------- Origin ----------------------------- */}
      <section id="origin" className="scroll-mt-20 relative min-h-[520px] flex items-end overflow-hidden">
        <Image
          src="/images/about-darjeeling.png"
          alt="Tea gardens on misty Himalayan hillsides"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d3d1a] via-[#0d3d1a]/70 to-[#0d3d1a]/10" />
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Reveal className="max-w-2xl">
            <Eyebrow light>06 · Where it comes from</Eyebrow>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-5">From the hills to your cup</h2>
            <p className="text-white/75 leading-relaxed mb-4">
              Upton Tea is a blend of Assam and Himalayan hill teas, selected by Foodwud from its home in Siliguri, at
              the foot of the Himalayas.
            </p>
            <p className="text-white/75 leading-relaxed mb-8">
              Every pack is hygienically packed and sealed to keep the leaf fresh, so the cup you brew at home tastes
              the way it should.
            </p>
            <Link
              href="/#about"
              className="inline-flex items-center gap-2 text-[#e6c45a] text-sm font-semibold hover:text-white transition-colors"
            >
              Read our story
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------- CTA ------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <Reveal>
          <div className="relative rounded-[2rem] bg-white border border-[#0d3d1a]/10 overflow-hidden grid md:grid-cols-5 shadow-xl shadow-[#0d3d1a]/5">
            <div className="md:col-span-3 p-8 sm:p-12">
              <Eyebrow>Ready for a cup?</Eyebrow>
              <h2 className="font-serif text-3xl md:text-4xl mb-4">Find your everyday cup</h2>
              <p className="text-[#0d3d1a]/70 leading-relaxed mb-8 max-w-md">
                Order Upton Tea on WhatsApp, call us toll free, or ask about stocking it in your store.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappLink("Hi Foodwud, I'd like to order Upton Tea.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#1ebe5b] transition-colors"
                >
                  <WhatsAppIcon size={18} />
                  Order on WhatsApp
                </a>
                <a
                  href={TOLL_FREE.tel}
                  className="inline-flex items-center gap-2 border border-[#0d3d1a]/20 px-6 py-3.5 rounded-full text-sm font-semibold hover:border-[#c9a227] hover:bg-[#faf8f2] transition-colors"
                >
                  Toll Free: {TOLL_FREE.display}
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#a8841a] hover:text-[#0d3d1a] transition-colors"
                >
                  Distributor enquiry →
                </Link>
              </div>
            </div>
            <div className="md:col-span-2 relative min-h-[260px]">
              <Image src="/products/upton-tea-gold.jpeg" alt="Upton Tea Gold pouch" fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
