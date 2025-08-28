import React from 'react';
import PatientCard from './PatientCard';

const PatientsList = ({ patients, onAction }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {patients.map((patient) => (
        <PatientCard 
          key={patient.id} 
          patient={patient}
          onAction={onAction}
        />
      ))}
    </div>
  );
};

export default PatientsList;
