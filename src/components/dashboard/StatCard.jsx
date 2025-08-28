import React from 'react';
import { TrendingUp } from 'lucide-react';
import Card from '../ui/Card';

const StatCard = ({ icon: Icon, title, value, change, color, description }) => {
  return (
    <Card hover className="relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-neutral-600 dark:text-dark-textSecondary mb-1">{title}</p>
          <p className="text-3xl font-bold text-neutral-900 dark:text-dark-text mb-1">{value}</p>
          {change && (
            <div className="flex items-center">
              <TrendingUp className={`w-4 h-4 mr-1 ${
                change.startsWith('+') ? 'text-success-500' : 'text-error-500'
              }`} />
              <span className={`text-sm font-medium ${
                change.startsWith('+') ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'
              }`}>
                {change}
              </span>
              <span className="text-sm text-neutral-500 dark:text-dark-textSecondary ml-1">vs mois dernier</span>
            </div>
          )}
          {description && (
            <p className="text-xs text-neutral-500 dark:text-dark-textSecondary mt-2">{description}</p>
          )}
        </div>
        <div className={`p-4 rounded-2xl ${color} bg-opacity-10 dark:bg-opacity-20`}>
          <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
        </div>
      </div>
    </Card>
  );
};

export default StatCard;

