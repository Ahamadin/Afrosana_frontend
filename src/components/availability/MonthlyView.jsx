import React from 'react';
import { Calendar } from 'lucide-react';
import Card from '../ui/Card';

const MonthlyView = () => {
  return (
    <Card className="p-8 text-center">
      <Calendar className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-2">
        Vue mensuelle
      </h3>
      <p className="text-neutral-500 dark:text-dark-textSecondary">
        La vue mensuelle sera disponible prochainement.
      </p>
    </Card>
  );
};

export default MonthlyView;