import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import Card from '../ui/Card';
import PatientInfo from './PatientInfo';
import PatientConsultations from './PatientConsultations';
import PatientActions from './PatientActions';
import PatientBadges from './PatientBadges';

const PatientCard = ({ patient, onAction }) => {
  return (
    <Card hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-14 h-14 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold text-lg">
            {patient.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
                {patient.name}
              </h3>
              <PatientBadges status={patient.status} vip={patient.vip} />
            </div>
            <PatientInfo patient={patient} />
          </div>
        </div>
        <button className="p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-dark-text rounded-lg hover:bg-neutral-100 dark:hover:bg-dark-surface">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <PatientConsultations consultations={patient.recentConsultations} />

      <PatientActions 
        patient={patient}
        onAction={onAction}
      />
    </Card>
  );
};

export default PatientCard;