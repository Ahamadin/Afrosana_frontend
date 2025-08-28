import React from 'react';
import { Clock } from 'lucide-react';
import Badge from '../ui/Badge';

const AppointmentCard = ({ appointment }) => {
  return (
    <div className="flex items-center p-4 bg-neutral-50 dark:bg-dark-surface rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
      <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold mr-4">
        {appointment.patient.split(' ').map(n => n[0]).join('')}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-neutral-900 dark:text-dark-text">{appointment.patient}</h3>
          <Badge variant={appointment.type === 'teleconsultation' ? 'info' : 'success'} size="xs">
            {appointment.type === 'teleconsultation' ? 'Téléconsult' : 'Présentiel'}
          </Badge>
        </div>
        <p className="text-sm text-neutral-600 dark:text-dark-textSecondary">{appointment.reason}</p>
        <div className="flex items-center mt-2 text-xs text-neutral-500 dark:text-dark-textSecondary">
          <Clock className="w-3 h-3 mr-1" />
          {appointment.time} • {appointment.duration}
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;