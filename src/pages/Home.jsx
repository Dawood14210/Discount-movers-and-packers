import AreasSection from '../components/home/AreasSection'
import Hero from '../components/home/Hero'
import HowItWorks from '../components/home/HowItWorks'
import Reviews from '../components/home/Reviews'
import ServicesStrip from '../components/home/ServicesStrip'
import TrustStrip from '../components/home/TrustStrip'
import WhyChooseUs from '../components/home/WhyChooseUs'
import CtaBanner from '../components/sections/CtaBanner'
import usePageMeta from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta('home')

  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesStrip />
      <WhyChooseUs />
      <HowItWorks />
      <AreasSection />
      <Reviews />
      <CtaBanner />
    </>
  )
}
