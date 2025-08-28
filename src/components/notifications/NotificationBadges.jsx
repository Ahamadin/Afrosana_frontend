import React from 'react';
import Badge from '../ui/Badge';

const NotificationBadges = ({ priority, actionRequired }) => {
  return (
    <div className="flex items-center space-x-2">
      {priority === 'high' && (
        <Badge variant="error" size="xs">Urgent</Badge>
      )}
      {actionRequired && (
        <Badge variant="warning" size="xs">Action requise</Badge>
      )}
    </div>
  );
};

export default NotificationBadges;