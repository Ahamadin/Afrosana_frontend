import React from 'react';
import { CheckCircle, Star, Zap } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

const PricingSection = ({ setCurrentPage }) => {
  const plans = [
    {
      name: "Découverte",
      price: "0",
      period: "Gratuit pendant 30 jours",
      description: "Idéal pour découvrir AfroSana",
      features: [
        "Jusqu'à 20 patients",
        "Gestion de base des RDV",
        "5 téléconsultations/mois",
        "Support par email",
        "Stockage 1 GB"
      ],
      buttonText: "Commencer gratuitement",
      buttonVariant: "outline",
      popular: false
    },
    {
      name: "Professionnel",
      price: "15,000",
      period: "FCFA/mois",
      description: "Pour les praticiens établis",
      features: [
        "Patients illimités",
        "Gestion avancée des RDV",
        "Téléconsultations illimitées",
        "Dossiers médicaux complets",
        "Analytics de base",
        "Support prioritaire",
        "Stockage 50 GB",
        "Intégration calendrier"
      ],
      buttonText: "Choisir ce plan",
      buttonVariant: "primary",
      popular: true
    },
    {
      name: "Clinique",
      price: "45,000",
      period: "FCFA/mois",
      description: "Pour les centres médicaux",
      features: [
        "Multi-praticiens (jusqu'à 10)",
        "Gestion centralisée",
        "Analytics avancés",
        "API et intégrations",
        "Support dédié 24/7",
        "Formation personnalisée",
        "Stockage 500 GB",
        "Facturation automatisée",
        "Rapports personnalisés"
      ],
      buttonText: "Contacter les ventes",
      buttonVariant: "outline",
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-900 dark:text-dark-text mb-4">
            Tarifs transparents
          </h2>
          <p className="text-xl text-neutral-600 dark:text-dark-textSecondary max-w-3xl mx-auto">
            Choisissez le plan qui correspond à vos besoins. 
            Tous nos plans incluent un essai gratuit de 30 jours.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`p-8 relative ${plan.popular ? 'ring-2 ring-primary-500 scale-105' : ''} hover:shadow-xl transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Plus populaire
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-dark-text mb-2">
                  {plan.name}
                </h3>
                <p className="text-neutral-600 dark:text-dark-textSecondary mb-4">
                  {plan.description}
                </p>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-neutral-900 dark:text-dark-text">
                    {plan.price}
                  </span>
                  {plan.price !== "0" && (
                    <span className="text-neutral-500 dark:text-dark-textSecondary ml-1">
                      FCFA
                    </span>
                  )}
                </div>
                <p className="text-sm text-neutral-500 dark:text-dark-textSecondary">
                  {plan.period}
                </p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-success-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-600 dark:text-dark-textSecondary">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={plan.buttonVariant} 
                size="lg" 
                className="w-full"
                onClick={() => setCurrentPage('register')}
              >
                {plan.popular && <Zap className="w-4 h-4 mr-2" />}
                {plan.buttonText}
              </Button>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <p className="text-neutral-600 dark:text-dark-textSecondary mb-4">
            Besoin d'un plan personnalisé pour votre établissement ?
          </p>
          <Button variant="ghost" className="text-primary-600 hover:text-primary-700">
            Contactez notre équipe commerciale
          </Button>
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-500/10 dark:to-accent-500/10 rounded-2xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-dark-text mb-4">
              Garantie satisfait ou remboursé
            </h3>
            <p className="text-neutral-600 dark:text-dark-textSecondary max-w-2xl mx-auto">
              Nous sommes confiants que vous allez adorer AfroSana. 
              Si vous n'êtes pas satisfait dans les 30 premiers jours, 
              nous vous remboursons intégralement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;