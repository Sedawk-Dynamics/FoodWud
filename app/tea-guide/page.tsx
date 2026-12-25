import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import TeaGuide from '@/components/TeaGuide'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Tea Guide — How to Brew Upton Tea | Foodwud',
  description:
    'What CTC tea is, how to make a good cup of chai on the stove with Upton Tea, easy chai variations, and how to keep your tea fresh once the pack is open.',
}

export default function TeaGuidePage() {
  return (
    <main>
      <Navbar />
      <TeaGuide />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
