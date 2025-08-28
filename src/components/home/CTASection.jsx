import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

const CTASection = ({ setCurrentPage }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-600">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white mb-4">
          Prêt à transformer votre pratique ?
        </h2>
        <p className="text-xl text-primary-100 mb-8">
          Rejoignez des centaines de professionnels qui font déjà confiance à AfroSana
        </p>
        <Button 
          variant="secondary" 
          size="lg" 
          onClick={() => setCurrentPage('register')}
          className="text-lg px-8 py-4"
        >
          Commencer maintenant
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </section>
  );
};

export default CTASection;