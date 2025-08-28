import React from 'react';
import NotificationCard from './NotificationCard';

const NotificationsList = ({ notifications, onAction }) => {
  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <NotificationCard 
          key={notification.id} 
          notification={notification}
          onAction={onAction}
        />
      ))}
    </div>
  );
};

export default NotificationsList;