import React from 'react';
import CertificationCard from './CertificationCard';

const CertificationsList = ({ certifications, onAction }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {certifications.map((certification) => (
        <CertificationCard 
          key={certification.id} 
          certification={certification}
          onAction={onAction}
        />
      ))}
    </div>
  );
};

export default CertificationsList;