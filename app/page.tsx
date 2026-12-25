import Navbar from '@/components/Navbar'
import HeroCarousel from '@/components/HeroCarousel'
import FeaturesBar from '@/components/FeaturesBar'
import AboutSection from '@/components/AboutSection'
import ProductsSection from '@/components/ProductsSection'
import BrandsSection from '@/components/BrandsSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import SustainabilitySection from '@/components/SustainabilitySection'
import CEOMessage from '@/components/CEOMessage'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { PromiseRibbon, StatsBand, TeaGuideTeaser, TaglineMarquee } from '@/components/HomeExtras'

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroCarousel />
      <PromiseRibbon />
      <FeaturesBar />
      <AboutSection />
      <StatsBand />
      <ProductsSection />
      <BrandsSection />
      <TeaGuideTeaser />
      <WhyChooseUs />
      <SustainabilitySection />
      <CEOMessage />
      <TaglineMarquee />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
