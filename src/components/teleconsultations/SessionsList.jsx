import React from 'react';
import { Video } from 'lucide-react';
import Button from '../ui/Button';
import SessionCard from './SessionCard';

const SessionsList = ({ sessions, onAction }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text">
          Téléconsultations
        </h2>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            Filtrer
          </Button>
          <Button variant="primary" size="sm">
            <Video className="w-4 h-4" />
            Nouvelle session
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {sessions.map((session) => (
          <SessionCard 
            key={session.id} 
            session={session}
            onAction={onAction}
          />
        ))}
      </div>
    </div>
  );
};

export default SessionsList;