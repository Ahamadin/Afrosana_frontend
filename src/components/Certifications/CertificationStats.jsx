import React from 'react';
import Card from '../ui/Card';

const CertificationStats = ({ stats }) => {
  const statItems = [
    {
      value: stats.total,
      label: 'Total',
      colorClass: 'text-primary-600 dark:text-primary-400'
    },
    {
      value: stats.verified,
      label: 'Vérifiées',
      colorClass: 'text-success-600 dark:text-success-400'
    },
    {
      value: stats.pending,
      label: 'En attente',
      colorClass: 'text-warning-600 dark:text-warning-400'
    },
    {
      value: stats.expired,
      label: 'Expirées',
      colorClass: 'text-error-600 dark:text-error-400'
    },
    {
      value: stats.featured,
      label: 'Mises en avant',
      colorClass: 'text-warning-600 dark:text-warning-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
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

export default CertificationStats;