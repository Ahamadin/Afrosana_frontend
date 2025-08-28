import React from 'react';
import AppointmentCard from './AppointmentCard';

const AppointmentsList = ({ appointments, onAction }) => {
  return (
    <div className="space-y-4">
      {appointments.map((appointment) => (
        <AppointmentCard 
          key={appointment.id} 
          appointment={appointment}
          onAction={onAction}
        />
      ))}
    </div>
  );
};

export default AppointmentsList;