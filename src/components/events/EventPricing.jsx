import React from 'react';

const EventPricing = ({ event }) => {
  return (
    <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-500/10 dark:to-accent-500/10 rounded-lg p-3 mb-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-neutral-700 dark:text-dark-text">
          Tarif:
        </span>
        <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
          {event.price}€
        </span>
      </div>
      <div className="text-xs text-neutral-500 dark:text-dark-textSecondary mt-1">
        Revenus estimés: {event.registered * event.price}€
      </div>
    </div>
  );
};

export default EventPricing;