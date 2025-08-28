import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
 
} from 'lucide-react';
import Card from '../ui/Card';

const MetricCard = ({ title, value, change, changeType, icon: Icon, description, color = 'primary' }) => {
    return (
        <Card className="p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl bg-${color}-100 dark:bg-${color}-500/20`}>
                <Icon className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`} />
            </div>
            <div className="flex items-center space-x-1">
                {changeType === 'increase' ? (
                <TrendingUp className="w-4 h-4 text-success-500" />
                ) : (
                <TrendingDown className="w-4 h-4 text-error-500" />
                )}
                <span className={`text-sm font-medium ${
                changeType === 'increase' ? 'text-success-600' : 'text-error-600'
                }`}>
                {change}
                </span>
            </div>
            </div>
            
            <div className="space-y-1">
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-dark-text">
                {value}
            </h3>
            <p className="text-sm font-medium text-neutral-600 dark:text-dark-textSecondary">
                {title}
            </p>
            <p className="text-xs text-neutral-500 dark:text-dark-textSecondary">
                {description}
            </p>
            </div>
        </Card>
    );
};

export default MetricCard;