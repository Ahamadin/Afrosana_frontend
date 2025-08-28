import React from 'react';
import { Copy, Save } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AvailabilityControls = ({ activeView, setActiveView, onSave, onDuplicateWeek }) => {
  return (
    <Card className="p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex space-x-1 bg-neutral-100 dark:bg-dark-surface rounded-lg p-1">
          <button
            onClick={() => setActiveView('week')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeView === 'week' 
                ? 'bg-white dark:bg-dark-card text-neutral-900 dark:text-dark-text shadow-sm' 
                : 'text-neutral-600 dark:text-dark-textSecondary hover:text-neutral-900 dark:hover:text-dark-text'
            }`}
          >
            Vue semaine
          </button>
          <button
            onClick={() => setActiveView('month')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeView === 'month' 
                ? 'bg-white dark:bg-dark-card text-neutral-900 dark:text-dark-text shadow-sm' 
                : 'text-neutral-600 dark:text-dark-textSecondary hover:text-neutral-900 dark:hover:text-dark-text'
            }`}
          >
            Vue mensuelle
          </button>
        </div>

        <div className="flex space-x-3">
          <Button variant="outline" size="sm" onClick={onDuplicateWeek}>
            <Copy className="w-4 h-4" />
            Dupliquer semaine
          </Button>
          <Button variant="success" size="sm" onClick={onSave}>
            <Save className="w-4 h-4" />
            Sauvegarder
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default AvailabilityControls;