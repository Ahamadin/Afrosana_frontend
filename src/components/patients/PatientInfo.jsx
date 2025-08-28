import React from 'react';
import { User, Phone, Mail } from 'lucide-react';

const PatientInfo = ({ patient }) => {
  return (
    <div className="space-y-1 text-sm text-neutral-600 dark:text-dark-textSecondary">
      <p className="flex items-center">
        <User className="w-4 h-4 mr-2" />
        {patient.age} ans • {patient.gender}
      </p>
      <p className="flex items-center">
        <Phone className="w-4 h-4 mr-2" />
        {patient.phone}
      </p>
      <p className="flex items-center">
        <Mail className="w-4 h-4 mr-2" />
        {patient.email}
      </p>
    </div>
  );
};

export default PatientInfo;