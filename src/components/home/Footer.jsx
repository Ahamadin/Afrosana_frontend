import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 dark:bg-dark-bg text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold">AfroSana</span>
        </div>
        <div className="text-center text-neutral-400">
          <p>&copy; 2024 AfroSana. Tous droits réservés.</p>
          <p className="mt-2">La santé accessible à tous, partout en Afrique</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;