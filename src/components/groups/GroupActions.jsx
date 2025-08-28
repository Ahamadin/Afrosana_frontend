import React from 'react';
import { Settings, MessageCircle } from 'lucide-react';
import Button from '../ui/Button';

const GroupActions = ({ group, onAction }) => {
  return (
    <div className="flex space-x-2">
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => onAction(group.id, 'manage')}
      >
        <Settings className="w-4 h-4" />
        Gérer
      </Button>
      <Button 
        variant="primary" 
        size="sm"
        onClick={() => onAction(group.id, 'view')}
      >
        <MessageCircle className="w-4 h-4" />
        Voir
      </Button>
    </div>
  );
};

export default GroupActions;