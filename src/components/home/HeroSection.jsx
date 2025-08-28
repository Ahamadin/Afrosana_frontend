import React from 'react';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';

const HeroSection = ({ setCurrentPage }) => {
  return (
    <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-dark-text mb-6">
              Votre cabinet médical,
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                {" "}digitalisé
              </span>
            </h1>
            <p className="text-xl text-neutral-600 dark:text-dark-textSecondary mb-8 leading-relaxed">
              La plateforme complète pour les professionnels de santé. 
              Gérez vos consultations, téléconsultations et dossiers patients 
              en toute simplicité et sécurité.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button 
                variant="primary" 
                size="lg" 
                onClick={() => setCurrentPage('register')}
                className="text-lg px-8 py-4"
              >
                Démarrer maintenant
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                <Play className="w-5 h-5 mr-2" />
                Voir la démo
              </Button>
            </div>
            <div className="flex items-center space-x-6 mt-8 text-sm text-neutral-500 dark:text-dark-textSecondary">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-success-500 mr-2" />
                Essai gratuit 30 jours
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-success-500 mr-2" />
                Sans engagement
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-r from-primary-400 to-accent-400 rounded-3xl p-8 transform rotate-3">
              <div className="bg-white dark:bg-dark-card rounded-2xl p-6 transform -rotate-3 shadow-2xl">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold">
                    FD
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 dark:text-dark-text">Dr. Fatou Diallo</h3>
                    <p className="text-sm text-neutral-500 dark:text-dark-textSecondary">Dermatologue</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-success-50 dark:bg-success-500/10 rounded-lg">
                    <span className="text-sm font-medium">Consultations ce mois</span>
                    <span className="text-lg font-bold text-success-600">+45%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-neutral-50 dark:bg-dark-surface rounded-lg">
                      <div className="text-xl font-bold text-primary-600">127</div>
                      <div className="text-xs text-neutral-500">Patients</div>
                    </div>
                    <div className="text-center p-3 bg-neutral-50 dark:bg-dark-surface rounded-lg">
                      <div className="text-xl font-bold text-warning-600">4.9</div>
                      <div className="text-xs text-neutral-500">Note</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;