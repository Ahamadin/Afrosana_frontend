import React from 'react';
import Card from '../ui/Card';

const ProfileAvailability = ({ availability }) => {
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Disponibilité
      </h2>
      <div className="space-y-3">
        <div>
          <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
            Prochain créneau
          </div>
          <div className="font-medium text-neutral-900 dark:text-dark-text">
            {availability.nextSlot}
          </div>
        </div>
        <div>
          <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
            Heures par semaine
          </div>
          <div className="font-medium text-neutral-900 dark:text-dark-text">
            {availability.weeklyHours}h
          </div>
        </div>
        <div>
          <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
            Temps de réponse
          </div>
          <div className="font-medium text-success-600 dark:text-success-400">
            {availability.responseTime}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProfileAvailability;