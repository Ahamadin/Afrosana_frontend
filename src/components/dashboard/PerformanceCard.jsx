import React from 'react';
import { Activity } from 'lucide-react';
import Card from '../ui/Card';
import PerformanceMetric from './PerformanceMetric';

const PerformanceCard = ({ metrics }) => {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
          Performance
        </h3>
        <Activity className="w-5 h-5 text-primary-500" />
      </div>
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <PerformanceMetric key={index} {...metric} />
        ))}
      </div>
    </Card>
  );
};

export default PerformanceCard;