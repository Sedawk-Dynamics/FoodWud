import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import FounderProfile from '@/components/FounderProfile'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { founder } from '@/lib/founder'

const who = founder.name ? `${founder.name}, ${founder.title}` : `Our ${founder.title}`

export const metadata: Metadata = {
  title: `${who} | Foodwud Private Limited`,
  description: `Meet the ${founder.title} of ${founder.company}: the founder's message, vision and the journey of building Foodwud.`,
  openGraph: {
    title: `${who} | Foodwud`,
    description: 'Quality food begins with trust. A message from the founder of Foodwud Private Limited.',
    images: [founder.photo],
    type: 'profile',
  },
}

export default function FounderPage() {
  return (
    <main>
      <Navbar />
      <FounderProfile />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
