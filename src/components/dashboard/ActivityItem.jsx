import React from 'react';

const ActivityItem = ({ activity }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-info-500';
      case 'positive': return 'bg-success-500';
      case 'info': return 'bg-warning-500';
      case 'success': return 'bg-primary-500';
      default: return 'bg-neutral-500';
    }
  };

  return (
    <div className="flex items-start space-x-4">
      <div className={`w-2 h-2 mt-2 rounded-full ${getStatusColor(activity.status)}`}></div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-neutral-900 dark:text-dark-text">{activity.text}</p>
        <p className="text-xs text-neutral-500 dark:text-dark-textSecondary">il y a {activity.time}</p>
      </div>
    </div>
  );
};

export default ActivityItem;