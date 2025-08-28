import React from 'react';

const ScheduleLegend = () => {
  const legendItems = [
    { color: 'bg-success-500', label: 'Disponible' },
    { color: 'bg-warning-500', label: 'Réservé' },
    { color: 'bg-neutral-300 dark:bg-neutral-600', label: 'Indisponible' }
  ];

  return (
    <div className="flex items-center space-x-4 text-sm">
      {legendItems.map((item, index) => (
        <div key={index} className="flex items-center">
          <div className={`w-3 h-3 ${item.color} rounded-full mr-2`}></div>
          <span className="text-neutral-600 dark:text-dark-textSecondary">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ScheduleLegend;