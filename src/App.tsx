import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import BrandStripSection from './components/BrandStripSection'
import FeaturedCarSection from './components/FeaturedCarSection'
import TestimonialsSection from './components/TestimonialsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import CarsPage from './pages/CarsPage'
import ContactPage from './pages/ContactPage'
import DashboardPage from './pages/DashboardPage'
import { AuthProvider } from './contexts/AuthContext'

function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <BrandStripSection />
      <FeaturedCarSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.slice(0, -1)}>
      <AuthProvider>
        <CustomCursor />
        {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars" element={<CarsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
