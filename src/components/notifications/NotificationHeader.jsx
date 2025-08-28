import React from 'react';

const NotificationHeader = ({ notification }) => {
  return (
    <div>
      <h3 className={`text-sm font-semibold ${
        notification.read ? 'text-neutral-900 dark:text-dark-text' : 'text-primary-900 dark:text-primary-100'
      }`}>
        {notification.title}
      </h3>
      <p className={`text-sm ${
        notification.read ? 'text-neutral-600 dark:text-dark-textSecondary' : 'text-primary-700 dark:text-primary-200'
      }`}>
        {notification.message}
      </p>
    </div>
  );
};

export default NotificationHeader;