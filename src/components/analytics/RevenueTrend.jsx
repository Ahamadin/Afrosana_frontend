import React from 'react';
import { Download } from 'lucide-react';
import ChartCard from './ChartCard';
import Button from '../ui/Button';

const RevenueTrend = ({ data }) => {
  return (
    <ChartCard 
      title="Évolution des revenus"
      actions={[
        <Button key="export" variant="ghost" size="sm">
          <Download className="w-4 h-4" />
        </Button>
      ]}
    >
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm text-neutral-600 dark:text-dark-textSecondary">
              {item.month}
            </span>
            <div className="flex items-center space-x-3">
              <div className="flex-1 h-2 bg-neutral-200 dark:bg-dark-border rounded-full">
                <div 
                  className="h-2 bg-primary-500 rounded-full"
                  style={{ width: `${(item.revenue / 8500) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-neutral-900 dark:text-dark-text w-16 text-right">
                €{item.revenue.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  );
};

export default RevenueTrend;
