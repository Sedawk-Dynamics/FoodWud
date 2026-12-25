// Upton Tea range: shared by the homepage products section and the Tea Guide page.

export type Pack = { size: string; price: string }

export type TeaRange = {
  id: string
  label: string
  name: string
  tagline: string
  /** Image used in the homepage featured carousel */
  image: string
  /** Product pack shot, used on cards */
  photo: string
  alt: string
  format: string
  premium?: boolean
  packs: Pack[]
}

export const teaRanges: TeaRange[] = [
  {
    id: 'pouch',
    label: 'Pouch',
    name: 'Upton Tea',
    tagline: 'Premium Blended Tea',
    image: '/image.png',
    photo: '/products/upton-tea-pouch.jpeg',
    alt: 'Upton Tea premium blended tea pouch',
    format: 'Sachets & pouches',
    packs: [
      { size: 'Sachet', price: '₹5' },
      { size: 'Sachet', price: '₹10' },
      { size: '50g', price: '₹26' },
      { size: '100g', price: '₹52' },
    ],
  },
  {
    id: 'gold',
    label: 'Gold',
    name: 'Upton Tea Gold',
    tagline: 'Unfold Perfection',
    image: '/products/upton-tea-gold.jpeg',
    photo: '/products/upton-tea-gold.jpeg',
    alt: 'Upton Tea Gold 250g pouch',
    format: 'Stand-up pouch',
    packs: [{ size: '250g', price: '₹127' }],
  },
  {
    id: 'jar-premium',
    label: 'Jar Premium',
    name: 'Upton Tea Jar Premium',
    tagline: 'CTC Black Tea · Strong, Aromatic, Refreshing',
    image: '/products/upton-tea-jar-premium.jpeg',
    photo: '/products/upton-tea-jar-premium.jpeg',
    alt: 'Upton Tea Premium CTC black tea jar',
    format: 'Reusable jar',
    packs: [
      { size: '250g', price: '₹95' },
      { size: '500g', price: '₹190' },
      { size: '1kg', price: '₹380' },
      { size: '3kg', price: '₹1120' },
    ],
  },
  {
    id: 'jar-platinum',
    label: 'Jar Platinum',
    name: 'Upton Tea Jar Platinum',
    tagline: 'Pure Taste · Natural Goodness',
    image: '/products/upton-tea-jar-platinum.jpeg',
    photo: '/products/upton-tea-jar-platinum.jpeg',
    alt: 'Upton Tea Platinum jar',
    format: 'Reusable jar',
    premium: true,
    packs: [
      { size: '250g', price: '₹118' },
      { size: '500g', price: '₹236' },
      { size: '1kg', price: '₹472' },
    ],
  },
]

/** e.g. "From ₹5" */
export const startingPrice = (r: TeaRange) => {
  const nums = r.packs.map((p) => Number(p.price.replace(/[^\d]/g, '')))
  return `₹${Math.min(...nums)}`
}
