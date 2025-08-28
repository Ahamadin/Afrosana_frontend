import React from 'react';
import Card from '../ui/Card';

const EventStats = ({ stats }) => {
  const statItems = [
    {
      value: stats.total,
      label: 'Événements total',
      colorClass: 'text-primary-600 dark:text-primary-400'
    },
    {
      value: stats.published,
      label: 'Publiés',
      colorClass: 'text-success-600 dark:text-success-400'
    },
    {
      value: stats.draft,
      label: 'Brouillons',
      colorClass: 'text-warning-600 dark:text-warning-400'
    },
    {
      value: stats.totalRegistered,
      label: 'Inscrits total',
      colorClass: 'text-info-600 dark:text-info-400'
    },
    {
      value: `${stats.totalRevenue}€`,
      label: 'Revenus',
      colorClass: 'text-accent-600 dark:text-accent-400'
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

export default EventStats;