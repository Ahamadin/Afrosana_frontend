import React, { useState, useEffect } from 'react';
import { Heart, Menu, X, User, LogIn } from 'lucide-react';
import Button from '../ui/Button';

const Navigation = ({ setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Détection de la taille d'écran
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Fermer le menu lors du clic en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('nav')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  // Empêcher le scroll quand le menu mobile est ouvert
  useEffect(() => {
    if (isMenuOpen && isMobile) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen, isMobile]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-white/80 dark:bg-dark-card/80 backdrop-blur-sm border-b border-neutral-200 dark:border-dark-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-dark-text">
                AfroSana
              </span>
            </div>

            {/* Navigation Desktop */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => handleNavigation('login')}
                className="text-sm lg:text-base"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Se connecter
              </Button>
              <Button 
                variant="primary" 
                onClick={() => handleNavigation('register')}
                className="text-sm lg:text-base whitespace-nowrap"
              >
                <User className="w-4 h-4 mr-2" />
                Commencer gratuitement
              </Button>
            </div>

            {/* Bouton Menu Mobile */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-neutral-700 dark:text-dark-text hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 transition-colors duration-200"
                aria-expanded={isMenuOpen}
                aria-label="Menu principal"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Menu Mobile */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? 'max-h-screen opacity-100' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="px-4 pt-2 pb-6 space-y-4 bg-white dark:bg-dark-card border-t border-neutral-200 dark:border-dark-border shadow-lg">
            {/* Boutons de navigation mobile */}
            <div className="space-y-3">
              <Button 
                variant="ghost" 
                onClick={() => handleNavigation('login')}
                className="w-full justify-start text-left py-3"
              >
                <LogIn className="w-5 h-5 mr-3" />
                Se connecter
              </Button>
              
              <Button 
                variant="primary" 
                onClick={() => handleNavigation('register')}
                className="w-full justify-start text-left py-3"
              >
                <User className="w-5 h-5 mr-3" />
                Commencer gratuitement
              </Button>
            </div>

            {/* Séparateur */}
            <div className="border-t border-neutral-200 dark:border-dark-border pt-4">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-neutral-600 dark:text-dark-textSecondary">
                  La santé digitalisée en Afrique
                </span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay pour fermer le menu mobile */}
      {isMenuOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navigation;