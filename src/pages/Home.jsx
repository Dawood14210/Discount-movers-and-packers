import { useEffect } from 'react'
import AreasSection from '../components/home/AreasSection'
import Hero from '../components/home/Hero'
import HowItWorks from '../components/home/HowItWorks'
import Reviews from '../components/home/Reviews'
import ServicesStrip from '../components/home/ServicesStrip'
import CtaBanner from '../components/sections/CtaBanner'
import WhyChooseUs from '../components/home/WhyChooseUs'
import { useLanguage } from '../i18n/LanguageContext'

export default function Home() {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = `${t('home.hero.title')} — ${t('brand.tagline')}`
  }, [t])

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
