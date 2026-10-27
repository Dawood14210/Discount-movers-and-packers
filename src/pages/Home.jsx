import AreasSection from '../components/home/AreasSection'
import Hero from '../components/home/Hero'
import HowItWorks from '../components/home/HowItWorks'
import Reviews from '../components/home/Reviews'
import ServicesStrip from '../components/home/ServicesStrip'
import CtaBanner from '../components/sections/CtaBanner'
import WhyChooseUs from '../components/home/WhyChooseUs'
import usePageMeta from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta('home')

  return (
    <>
      <Hero />
      <ServicesStrip />
      <WhyChooseUs />
      <HowItWorks />
      <AreasSection />
      <Reviews />
      <CtaBanner />
    </>
  )
}
