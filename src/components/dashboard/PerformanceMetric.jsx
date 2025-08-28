import React from 'react';

const PerformanceMetric = ({ label, value, color }) => {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-neutral-600 dark:text-dark-textSecondary">{label}</span>
        <span className="font-semibold text-neutral-900 dark:text-dark-text">{value}%</span>
      </div>
      <div className="w-full bg-neutral-200 dark:bg-dark-border rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
};

export default PerformanceMetric;