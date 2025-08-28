import React from 'react';

const ProfileStats = ({ stats }) => {
  const statItems = [
    {
      value: stats.patients,
      label: 'Patients',
      colorClass: 'text-primary-600 dark:text-primary-400'
    },
    {
      value: stats.consultations,
      label: 'Consultations',
      colorClass: 'text-success-600 dark:text-success-400'
    },
    {
      value: stats.experience,
      label: 'Années d\'expérience',
      colorClass: 'text-info-600 dark:text-info-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {statItems.map((stat, index) => (
        <div key={index} className="text-center sm:text-left">
          <div className={`text-2xl font-bold ${stat.colorClass}`}>
            {stat.value}
          </div>
          <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileStats;