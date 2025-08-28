import React from 'react';
import { CheckCircle, Settings } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import FilterButton from './FilterButton';

const NotificationControls = ({ 
  filter, 
  setFilter, 
  stats, 
  onBulkAction, 
  onOpenSettings 
}) => {
  const filters = [
    { key: 'all', label: 'Toutes' },
    { key: 'unread', label: `Non lues (${stats.unread})` },
    { key: 'urgent', label: 'Urgentes' },
    { key: 'action', label: 'Actions' },
    { key: 'appointment', label: 'RDV' },
    { key: 'message', label: 'Messages' }
  ];

  return (
    <Card className="p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex flex-wrap gap-2">
          {filters.map((filterItem) => (
            <FilterButton
              key={filterItem.key}
              active={filter === filterItem.key}
              onClick={() => setFilter(filterItem.key)}
              label={filterItem.label}
            />
          ))}
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={() => onBulkAction('mark-all-read')}>
            <CheckCircle className="w-4 h-4" />
            Tout marquer lu
          </Button>
          <Button variant="ghost" size="sm" onClick={onOpenSettings}>
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default NotificationControls;

