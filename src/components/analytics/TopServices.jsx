import React from 'react';
import ChartCard from './ChartCard';

const TopServices = ({ data }) => {
  return (
    <ChartCard title="Services les plus demandés">
      <div className="space-y-4">
        {data.map((service, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-900 dark:text-dark-text">
                {service.service}
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-neutral-500 dark:text-dark-textSecondary">
                  {service.count} consultations
                </span>
                <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                  €{service.revenue}
                </span>
              </div>
            </div>
            <div className="w-full h-2 bg-neutral-200 dark:bg-dark-border rounded-full">
              <div 
                className="h-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                style={{ width: `${service.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  );
};

export default TopServices;