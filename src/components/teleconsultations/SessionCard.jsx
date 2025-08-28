import React from 'react';
import { Calendar, Clock, Video } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SessionActions from './SessionActions';

const SessionCard = ({ session, onAction }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'scheduled': return 'info';
      case 'ended': return 'neutral';
      case 'missed': return 'error';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'En cours';
      case 'scheduled': return 'Programmée';
      case 'ended': return 'Terminée';
      case 'missed': return 'Manquée';
      default: return status;
    }
  };

  return (
    <Card hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold">
            {session.patient.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
                {session.patient}
              </h3>
              <Badge variant={getStatusColor(session.status)}>
                {getStatusLabel(session.status)}
              </Badge>
            </div>
            <p className="text-sm text-neutral-600 dark:text-dark-textSecondary mb-2">
              {session.reason}
            </p>
            <div className="flex items-center space-x-4 text-sm text-neutral-500 dark:text-dark-textSecondary">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{session.date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{session.time}</span>
              </div>
              <div className="flex items-center">
                <Video className="w-4 h-4 mr-1" />
                <span>{session.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="text-neutral-500 dark:text-dark-textSecondary">Plateforme: </span>
          <span className="font-medium text-neutral-900 dark:text-dark-text">{session.platform}</span>
        </div>
        
        <SessionActions session={session} onAction={onAction} />
      </div>
    </Card>
  );
};

export default SessionCard;