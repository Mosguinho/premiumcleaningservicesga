import React, { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { AboutSection } from './components/AboutSection'
import { ReviewsSection } from './components/ReviewsSection'
import { EstimateSection } from './components/EstimateSection'
import { Footer } from './components/Footer'
import type { ServiceItem } from './data/content'

export const App: React.FC = () => {
  const [selectedService, setSelectedService] =
    useState<ServiceItem['id']>('standard')

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <Navbar />
      <main>
        <Hero />
        <Services onSelectService={setSelectedService} />
        <AboutSection />
        <ReviewsSection />
        <EstimateSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  )
}

export default App
