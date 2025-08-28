import React from 'react';
import { Menu, Bell, MessageCircle, Sun, Moon, Search, Plus } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../ui/Button';

const Header = ({ setIsOpen, activeTab }) => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  const getPageTitle = (tab) => {
    const titles = {
      dashboard: 'Tableau de bord',
      appointments: 'Mes Rendez-vous',
      availability: 'Disponibilités',
      teleconsultations: 'Téléconsultations',
      patients: 'Mes Patients',
      groups: 'Groupes & Communautés',
      events: 'Événements Santé',
      analytics: 'Analyses & Statistiques',
      certifications: 'Certifications',
      notifications: 'Notifications',
      profile: 'Mon Profil Pro',
      settings: 'Paramètres'
    };
    return titles[tab] || 'Afrosana Pro';
  };

  return (
    <header className="bg-white dark:bg-dark-surface border-b border-neutral-200 dark:border-dark-border">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Section gauche */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden p-2 text-neutral-500 hover:text-neutral-700 dark:text-dark-textSecondary dark:hover:text-dark-text rounded-lg hover:bg-neutral-100 dark:hover:bg-dark-card transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div>
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-dark-text">
                {getPageTitle(activeTab)}
              </h1>
              <p className="text-sm text-neutral-500 dark:text-dark-textSecondary">
                Bienvenue, Dr. {user?.firstName} {user?.lastName}
              </p>
            </div>
          </div>

          {/* Centre - Recherche rapide */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Rechercher un patient, RDV..."
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 dark:bg-dark-card border border-neutral-200 dark:border-dark-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Section droite */}
          <div className="flex items-center space-x-3">
            {/* Bouton d'action rapide */}
            <Button variant="primary" size="sm" className="hidden md:flex">
              <Plus className="w-4 h-4" />
              Nouveau RDV
            </Button>

            {/* Thème */}
            <button
              onClick={toggleTheme}
              className="p-2.5 text-neutral-500 hover:text-neutral-700 dark:text-dark-textSecondary dark:hover:text-dark-text rounded-xl hover:bg-neutral-100 dark:hover:bg-dark-card transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Messages */}
            <button className="relative p-2.5 text-neutral-500 hover:text-neutral-700 dark:text-dark-textSecondary dark:hover:text-dark-text rounded-xl hover:bg-neutral-100 dark:hover:bg-dark-card transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary-500 rounded-full animate-pulse"></span>
            </button>

            {/* Notifications */}
            <button className="relative p-2.5 text-neutral-500 hover:text-neutral-700 dark:text-dark-textSecondary dark:hover:text-dark-text rounded-xl hover:bg-neutral-100 dark:hover:bg-dark-card transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-error-500 text-white text-xs rounded-full flex items-center justify-center font-medium">3</span>
            </button>

            {/* Profil */}
            <button className="flex items-center space-x-3 p-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-dark-card transition-colors">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user?.firstName?.charAt(0) || 'U'}{user?.lastName?.charAt(0) || 'U'}
                </span>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-neutral-900 dark:text-dark-text">
                  Dr. {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-neutral-500 dark:text-dark-textSecondary">En ligne</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;