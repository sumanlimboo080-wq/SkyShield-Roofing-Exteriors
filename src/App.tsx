import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { RoofEstimatorModal } from './components/RoofEstimatorModal';
import { EstimateFormData } from './types';

export default function App() {
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [contactInitialData, setContactInitialData] = useState<Partial<EstimateFormData>>({});

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenEstimateWithData = (data: Partial<EstimateFormData>) => {
    setContactInitialData(data);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500/30 selection:text-amber-300">
      {/* Sticky Header Navigation */}
      <Navbar
        onOpenEstimate={scrollToContact}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
      />

      {/* Main Content Sections following the reference structure */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection
          onOpenEstimate={scrollToContact}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
        />

        {/* 2. About Section */}
        <AboutSection onOpenEstimate={scrollToContact} />

        {/* 3. Portfolio Section */}
        <PortfolioSection onOpenEstimate={scrollToContact} />

        {/* 4. Services Section */}
        <ServicesSection onOpenEstimate={scrollToContact} />

        {/* 5. Why Choose Us */}
        <WhyChooseUs onOpenEstimate={scrollToContact} />

        {/* 6. Testimonials */}
        <TestimonialsSection />

        {/* 7. Contact Section */}
        <ContactSection initialData={contactInitialData} />
      </main>

      {/* 8. Footer */}
      <Footer />

      {/* Interactive Roof Cost Estimator Modal */}
      <RoofEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onOpenEstimateWithData={handleOpenEstimateWithData}
      />
    </div>
  );
}
