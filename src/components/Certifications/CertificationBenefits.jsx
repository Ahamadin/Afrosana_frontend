import React from 'react';
import { CheckCircle, Star, Shield } from 'lucide-react';
import Card from '../ui/Card';

const CertificationBenefits = () => {
  const benefits = [
    {
      icon: CheckCircle,
      title: 'Confiance des patients',
      description: 'Les patients font davantage confiance aux praticiens certifiés',
      bgColor: 'bg-success-100 dark:bg-success-500/20',
      iconColor: 'text-success-500'
    },
    {
      icon: Star,
      title: 'Visibilité accrue',
      description: 'Apparaissez en priorité dans les résultats de recherche',
      bgColor: 'bg-primary-100 dark:bg-primary-500/20',
      iconColor: 'text-primary-500'
    },
    {
      icon: Shield,
      title: 'Crédibilité professionnelle',
      description: 'Démontrez votre expertise et vos qualifications',
      bgColor: 'bg-warning-100 dark:bg-warning-500/20',
      iconColor: 'text-warning-500'
    }
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Pourquoi ajouter vos certifications ?
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {benefits.map((benefit, index) => (
          <div key={index} className="text-center">
            <div className={`w-12 h-12 ${benefit.bgColor} rounded-xl flex items-center justify-center mx-auto mb-3`}>
              <benefit.icon className={`w-6 h-6 ${benefit.iconColor}`} />
            </div>
            <h4 className="font-semibold text-neutral-900 dark:text-dark-text mb-2">
              {benefit.title}
            </h4>
            <p className="text-sm text-neutral-600 dark:text-dark-textSecondary">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default CertificationBenefits;