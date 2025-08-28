import React from 'react';
import ChartCard from './ChartCard';

const PerformanceIndicators = () => {
  return (
    <ChartCard title="Indicateurs de performance">
      <div className="space-y-4">
        <div className="p-4 bg-success-50 dark:bg-success-500/10 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-neutral-900 dark:text-dark-text">
              Taux de présence
            </span>
            <span className="text-lg font-bold text-success-600 dark:text-success-400">
              92%
            </span>
          </div>
          <div className="w-full h-2 bg-neutral-200 dark:bg-dark-border rounded-full">
            <div className="w-[92%] h-2 bg-success-500 rounded-full"></div>
          </div>
        </div>

        <div className="p-4 bg-warning-50 dark:bg-warning-500/10 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-neutral-900 dark:text-dark-text">
              Temps moyen consultation
            </span>
            <span className="text-lg font-bold text-warning-600 dark:text-warning-400">
              28min
            </span>
          </div>
          <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
            Objectif: 30min
          </div>
        </div>

        <div className="p-4 bg-info-50 dark:bg-info-500/10 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-neutral-900 dark:text-dark-text">
              Taux de recommandation
            </span>
            <span className="text-lg font-bold text-info-600 dark:text-info-400">
              96%
            </span>
          </div>
          <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
            Basé sur 127 avis
          </div>
        </div>
      </div>
    </ChartCard>
  );
};

export default PerformanceIndicators;