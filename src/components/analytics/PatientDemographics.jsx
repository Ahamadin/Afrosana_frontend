import React from 'react';
import ChartCard from './ChartCard';

const PatientDemographics = ({ data }) => {
  return (
    <ChartCard title="Répartition par âge">
      <div className="space-y-4">
        {data.map((demo, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-dark-surface rounded-lg">
            <span className="text-sm font-medium text-neutral-900 dark:text-dark-text">
              {demo.ageGroup} ans
            </span>
            <div className="flex items-center space-x-3">
              <div className="flex-1 h-2 bg-neutral-200 dark:bg-dark-border rounded-full w-20">
                <div 
                  className="h-2 bg-success-500 rounded-full"
                  style={{ width: `${demo.percentage}%` }}
                ></div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-neutral-900 dark:text-dark-text">
                  {demo.count}
                </div>
                <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
                  {demo.percentage}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  );
};

export default PatientDemographics;
