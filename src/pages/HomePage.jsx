import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import EmergencyBanner from '../components/EmergencyBanner'
import QuickActions from '../components/QuickActions'
import NewsSection from '../components/NewsSection'
import AboutSection from '../components/AboutSection'
import NewsletterSection from '../components/NewsletterSection'

const HomePage = () => {
  return (
    <>
      <Hero />
      <EmergencyBanner />
      <QuickActions />
      <NewsSection />
      <AboutSection />
      <NewsletterSection />
    </>
  )
}

export default HomePage
