import React from 'react';
import { Activity, Clock } from 'lucide-react';

const PatientSummary = ({ patient }) => {
  return (
    <div className="flex items-center space-x-4 text-sm">
      <div className="flex items-center">
        <Activity className="w-4 h-4 mr-1 text-success-500" />
        <span className="text-neutral-600 dark:text-dark-textSecondary">
          {patient.totalConsultations} consultations
        </span>
      </div>
      <div className="flex items-center">
        <Clock className="w-4 h-4 mr-1 text-warning-500" />
        <span className="text-neutral-600 dark:text-dark-textSecondary">
          Dernière visite: {patient.lastVisit}
        </span>
      </div>
    </div>
  );
};

export default PatientSummary;