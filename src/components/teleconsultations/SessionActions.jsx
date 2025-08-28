import React from 'react';
import { 
  MessageSquare, 
  Video, 
  Play, 
  Pause, 
  FileText, 
  Download 
} from 'lucide-react';
import Button from '../ui/Button';

const SessionActions = ({ session, onAction }) => {
  const renderActionsByStatus = () => {
    switch (session.status) {
      case 'scheduled':
        return (
          <>
            <Button variant="outline" size="sm">
              <MessageSquare className="w-4 h-4" />
              Message
            </Button>
            <Button variant="primary" size="sm" onClick={() => onAction(session.id, 'start')}>
              <Video className="w-4 h-4" />
              Démarrer
            </Button>
          </>
        );
      
      case 'active':
        return (
          <>
            <Button variant="success" size="sm" onClick={() => onAction(session.id, 'join')}>
              <Play className="w-4 h-4" />
              Rejoindre
            </Button>
            <Button variant="outline" size="sm" onClick={() => onAction(session.id, 'end')}>
              <Pause className="w-4 h-4" />
              Terminer
            </Button>
          </>
        );
      
      case 'ended':
        return (
          <>
            <Button variant="outline" size="sm">
              <FileText className="w-4 h-4" />
              Rapport
            </Button>
            <Button variant="ghost" size="sm">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex space-x-2">
      {renderActionsByStatus()}
    </div>
  );
};

export default SessionActions;