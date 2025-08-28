import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  Phone, 
  MapPin, 
  MoreHorizontal,
  CheckCircle,
  XCircle,

} from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const AppointmentCard = ({ appointment, onAction }) => {
    const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'error';
      case 'completed': return 'info';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'confirmed': return 'Confirmé';
      case 'pending': return 'En attente';
      case 'cancelled': return 'Annulé';
      case 'completed': return 'Terminé';
      default: return status;
    }
  };

  return (
    <Card hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold">
            {appointment.patient.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
              {appointment.patient}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-dark-textSecondary mb-2">
              {appointment.reason}
            </p>
            <div className="flex items-center space-x-4 text-sm text-neutral-500 dark:text-dark-textSecondary">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{appointment.date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{appointment.time}</span>
              </div>
              <div className="flex items-center">
                {appointment.type === 'teleconsultation' ? (
                  <Video className="w-4 h-4 mr-1" />
                ) : (
                  <MapPin className="w-4 h-4 mr-1" />
                )}
                <span>{appointment.type === 'teleconsultation' ? 'Téléconsultation' : 'Cabinet'}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={getStatusColor(appointment.status)}>
            {getStatusLabel(appointment.status)}
          </Badge>
          <button className="p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-dark-text rounded-lg hover:bg-neutral-100 dark:hover:bg-dark-surface">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {appointment.notes && (
        <div className="bg-neutral-50 dark:bg-dark-surface rounded-lg p-3 mb-4">
          <p className="text-sm text-neutral-600 dark:text-dark-textSecondary">
            <strong>Notes:</strong> {appointment.notes}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
          Durée: {appointment.duration} • Prix: {appointment.price}€
        </div>
        <div className="flex space-x-2">
          {appointment.status === 'pending' && (
            <>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onAction(appointment.id, 'reject')}
              >
                <XCircle className="w-4 h-4" />
                Refuser
              </Button>
              <Button 
                variant="success" 
                size="sm"
                onClick={() => onAction(appointment.id, 'confirm')}
              >
                <CheckCircle className="w-4 h-4" />
                Confirmer
              </Button>
            </>
          )}
          {appointment.status === 'confirmed' && appointment.type === 'teleconsultation' && (
            <Button variant="primary" size="sm">
              <Video className="w-4 h-4" />
              Rejoindre
            </Button>
          )}
          {appointment.status === 'confirmed' && appointment.type !== 'teleconsultation' && (
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4" />
              Appeler
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default AppointmentCard;