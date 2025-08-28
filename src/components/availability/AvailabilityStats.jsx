import React from 'react';
import Card from '../ui/Card';

const AvailabilityStats = ({ stats, teleconsultations }) => {
  const statItems = [
    {
      value: stats.available || 0,
      label: 'Créneaux disponibles',
      colorClass: 'text-success-600 dark:text-success-400',
    },
    {
      value: stats.booked || 0,
      label: 'Créneaux réservés',
      colorClass: 'text-warning-600 dark:text-warning-400',
    },
    {
      value: teleconsultations || 0,
      label: 'Téléconsultations',
      colorClass: 'text-info-600 dark:text-info-400',
    },
    {
      value: stats.activeDays || 0,
      label: 'Jours actifs',
      colorClass: 'text-primary-600 dark:text-primary-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {statItems.map((stat, index) => (
        <Card key={index} className="text-center p-4">
          <div className={`text-2xl font-bold ${stat.colorClass}`}>
            {stat.value}
          </div>
          <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
            {stat.label}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default AvailabilityStats;