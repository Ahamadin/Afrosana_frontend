import React from 'react';
import { Globe, Bell, CreditCard } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const SupportSection = () => {
  const supportOptions = [
    {
      icon: Globe,
      title: 'Centre d\'aide',
      description: 'Documentation et FAQ',
      color: 'text-primary-500'
    },
    {
      icon: Bell,
      title: 'Support technique',
      description: 'Contactez notre équipe',
      color: 'text-info-500'
    },
    {
      icon: CreditCard,
      title: 'Facturation',
      description: 'Gérer votre abonnement',
      color: 'text-success-500'
    }
  ];

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Besoin d'aide ?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {supportOptions.map((option, index) => (
          <Button key={index} variant="outline" className="h-auto p-4 flex-col">
            <option.icon className={`w-6 h-6 mb-2 ${option.color}`} />
            <span className="font-medium">{option.title}</span>
            <span className="text-xs text-neutral-500 mt-1">{option.description}</span>
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default SupportSection;