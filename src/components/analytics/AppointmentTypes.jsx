import React from 'react';
import ChartCard from './ChartCard';

const AppointmentTypes = ({ data }) => {
  const getColorClass = (index) => {
    const colors = ['bg-primary-500', 'bg-info-500', 'bg-warning-500'];
    return colors[index] || 'bg-neutral-500';
  };

  return (
    <ChartCard title="Types de consultations">
      <div className="space-y-4">
        {data.map((type, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-dark-surface rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${getColorClass(index)}`}></div>
              <span className="text-sm font-medium text-neutral-900 dark:text-dark-text">
                {type.type}
              </span>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-neutral-900 dark:text-dark-text">
                {type.count}
              </div>
              <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
                {type.percentage}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  );
};

export default AppointmentTypes;