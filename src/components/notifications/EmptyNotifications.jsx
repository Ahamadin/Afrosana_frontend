import React from 'react';
import { Bell } from 'lucide-react';
import Card from '../ui/Card';

const EmptyNotifications = ({ filter }) => {
  const getMessage = () => {
    switch (filter) {
      case 'unread':
        return 'Toutes vos notifications sont lues.';
      case 'urgent':
        return 'Aucune notification urgente.';
      case 'action':
        return 'Aucune action requise.';
      default:
        return 'Aucune notification à afficher.';
    }
  };

  return (
    <Card className="text-center py-12">
      <Bell className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-2">
        Aucune notification
      </h3>
      <p className="text-neutral-500 dark:text-dark-textSecondary">
        {getMessage()}
      </p>
    </Card>
  );
};

export default EmptyNotifications;