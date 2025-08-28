import React from 'react';
import { Edit3 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ProfilePricing = ({ pricing }) => {
  const pricingItems = [
    {
      value: pricing.consultation,
      label: 'Consultation',
      colorClass: 'text-primary-600 dark:text-primary-400'
    },
    {
      value: pricing.teleconsultation,
      label: 'Téléconsultation',
      colorClass: 'text-info-600 dark:text-info-400'
    },
    {
      value: pricing.followUp,
      label: 'Suivi',
      colorClass: 'text-success-600 dark:text-success-400'
    }
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text">
          Tarification
        </h2>
        <Button variant="ghost" size="sm">
          <Edit3 className="w-4 h-4" />
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pricingItems.map((item, index) => (
          <div key={index} className="text-center p-4 bg-neutral-50 dark:bg-dark-surface rounded-xl">
            <div className={`text-2xl font-bold ${item.colorClass} mb-1`}>
              {item.value}€
            </div>
            <div className="text-sm text-neutral-600 dark:text-dark-textSecondary">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ProfilePricing;





