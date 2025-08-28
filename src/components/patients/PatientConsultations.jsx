import React from 'react';
import { Calendar } from 'lucide-react';
import Badge from '../ui/Badge';

const PatientConsultations = ({ consultations }) => {
  return (
    <div className="bg-neutral-50 dark:bg-dark-surface rounded-lg p-4 mb-4">
      <h4 className="text-sm font-semibold text-neutral-900 dark:text-dark-text mb-2">
        Dernières consultations
      </h4>
      <div className="space-y-2">
        {consultations.map((consultation, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <Calendar className="w-3 h-3 mr-2 text-neutral-400" />
              <span className="text-neutral-600 dark:text-dark-textSecondary">
                {consultation.date} - {consultation.reason}
              </span>
            </div>
            <Badge variant="info" size="xs">{consultation.type}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientConsultations;
