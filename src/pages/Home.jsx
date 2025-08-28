import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import Navigation from '../components/home/Navigation';
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import PricingSection from '../components/home/PricingSection';
import CTASection from '../components/home/CTASection';
import Footer from '../components/home/Footer';

const Home = () => {
  const { setCurrentPage } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-bg dark:via-dark-bg dark:to-dark-surface">
      <Navigation setCurrentPage={setCurrentPage} />
      <HeroSection setCurrentPage={setCurrentPage} />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection setCurrentPage={setCurrentPage} />
      <CTASection setCurrentPage={setCurrentPage} />
      <Footer />
    </div>
  );
};

export default Home;








