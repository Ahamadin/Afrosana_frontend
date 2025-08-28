import React from 'react';
import { Activity, Clock, Phone, Calendar } from 'lucide-react';
import Button from '../ui/Button';

const PatientActions = ({ patient, onAction }) => {
  return (
    <div className="flex items-center justify-between">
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
      
      <div className="flex space-x-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onAction(patient, 'call')}
        >
          <Phone className="w-4 h-4" />
          Appeler
        </Button>
        <Button 
          variant="primary" 
          size="sm"
          onClick={() => onAction(patient, 'appointment')}
        >
          <Calendar className="w-4 h-4" />
          RDV
        </Button>
      </div>
    </div>
  );
};

export default PatientActions;
