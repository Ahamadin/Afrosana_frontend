import React from 'react';
import { AlertCircle } from 'lucide-react';
import Card from '../ui/Card';

const EmptyAppointments = () => {
  return (
    <Card className="text-center py-12">
      <AlertCircle className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-2">
        Aucun rendez-vous trouvé
      </h3>
      <p className="text-neutral-500 dark:text-dark-textSecondary">
        Aucun rendez-vous ne correspond à vos critères de recherche.
      </p>
    </Card>
  );
};

export default EmptyAppointments;
