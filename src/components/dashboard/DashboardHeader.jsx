import React from 'react';

const DashboardHeader = ({ doctorName, appointmentCount, isVerified, rating, reviewCount }) => {
  return (
    <div className="mb-4">
      <h1 className="text-3xl font-bold mb-2">Bonjour, {doctorName} ! 👩🏾‍⚕️</h1>
      <p className="text-primary-100 text-lg mb-4">
        Vous avez <span className="font-semibold">{appointmentCount} consultations</span> aujourd'hui
      </p>
      <div className="flex items-center space-x-4 text-sm">
        {isVerified && (
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 mr-2" />
            <span>Profil vérifié</span>
          </div>
        )}
        <div className="flex items-center">
          <Star className="w-4 h-4 mr-2 fill-current" />
          <span>{rating}/5 ({reviewCount} avis)</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;