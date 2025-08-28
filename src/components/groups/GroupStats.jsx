import React from 'react';
import Card from '../ui/Card';

const GroupStats = ({ stats }) => {
  const statItems = [
    {
      value: stats.total,
      label: 'Groupes actifs',
      colorClass: 'text-primary-600 dark:text-primary-400'
    },
    {
      value: stats.public,
      label: 'Publics',
      colorClass: 'text-success-600 dark:text-success-400'
    },
    {
      value: stats.private,
      label: 'Privés',
      colorClass: 'text-warning-600 dark:text-warning-400'
    },
    {
      value: stats.premium,
      label: 'Premium',
      colorClass: 'text-primary-600 dark:text-primary-400'
    },
    {
      value: stats.totalMembers,
      label: 'Membres total',
      colorClass: 'text-info-600 dark:text-info-400'
    },
    {
      value: stats.totalMessages,
      label: 'Messages total',
      colorClass: 'text-accent-600 dark:text-accent-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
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

export default GroupStats;