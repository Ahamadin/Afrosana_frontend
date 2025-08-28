import React from 'react';
import Card from '../ui/Card';

const AppointmentStats = ({ stats }) => {
  const statItems = [
    {
      value: stats.all,
      label: 'Total RDV',
      colorClass: 'text-neutral-900 dark:text-dark-text'
    },
    {
      value: stats.confirmed,
      label: 'Confirmés',
      colorClass: 'text-success-600 dark:text-success-400'
    },
    {
      value: stats.pending,
      label: 'En attente',
      colorClass: 'text-warning-600 dark:text-warning-400'
    },
    {
      value: stats.completed,
      label: 'Terminés',
      colorClass: 'text-info-600 dark:text-info-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {statItems.map((item, index) => (
        <Card key={index} className="text-center p-4">
          <div className={`text-2xl font-bold ${item.colorClass}`}>
            {item.value}
          </div>
          <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
            {item.label}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default AppointmentStats;