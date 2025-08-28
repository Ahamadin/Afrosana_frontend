// ===========================================
// components/GroupCardStats.jsx
import React from 'react';
import { TrendingUp } from 'lucide-react';

const GroupCardStats = ({ stats }) => {
  return (
    <div className="bg-neutral-50 dark:bg-dark-surface rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-neutral-900 dark:text-dark-text">
          Statistiques récentes
        </h4>
        <TrendingUp className="w-4 h-4 text-success-500" />
      </div>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-lg font-bold text-success-600 dark:text-success-400">
            +{stats.newMembers}
          </div>
          <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
            Nouveaux membres
          </div>
        </div>
        <div>
          <div className="text-lg font-bold text-info-600 dark:text-info-400">
            {stats.activeToday}
          </div>
          <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
            Actifs aujourd'hui
          </div>
        </div>
        <div>
          <div className="text-lg font-bold text-warning-600 dark:text-warning-400">
            {stats.engagement}%
          </div>
          <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
            Engagement
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupCardStats;