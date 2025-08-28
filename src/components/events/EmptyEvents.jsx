import React from 'react';
import { Calendar } from 'lucide-react';
import Card from '../ui/Card';

const EmptyEvents = () => {
  return (
    <Card className="text-center py-12">
      <Calendar className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-2">
        Aucun événement trouvé
      </h3>
      <p className="text-neutral-500 dark:text-dark-textSecondary">
        Aucun événement ne correspond à vos critères de recherche.
      </p>
    </Card>
  );
};

export default EmptyEvents;