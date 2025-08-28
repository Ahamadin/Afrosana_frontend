import React from 'react';
import { X, Eye } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import NotificationIcon from './NotificationIcon';

const NotificationCard = ({ notification, onAction }) => {
  return (
    <Card className={`p-4 ${
      notification.read ? 'bg-white dark:bg-dark-card' : 'bg-primary-50 dark:bg-primary-500/10 border-primary-200 dark:border-primary-500/30'
    }`}>
      <div className="flex items-start space-x-4">
        <NotificationIcon type={notification.type} />
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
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
            <div className="flex items-center space-x-1">
              {!notification.read && (
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              )}
              <button
                onClick={() => onAction(notification.id, 'dismiss')}
                className="p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-dark-text rounded"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-xs text-neutral-500 dark:text-dark-textSecondary">
                {notification.timestamp}
              </span>
              {notification.priority === 'high' && (
                <Badge variant="error" size="xs">Urgent</Badge>
              )}
              {notification.actionRequired && (
                <Badge variant="warning" size="xs">Action requise</Badge>
              )}
            </div>
            
            <div className="flex space-x-2">
              {notification.actionButton && (
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => onAction(notification.id, 'action', notification.actionButton.action)}
                >
                  {notification.actionButton.label}
                </Button>
              )}
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onAction(notification.id, 'mark-read')}
              >
                <Eye className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default NotificationCard;