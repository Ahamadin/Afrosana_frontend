import React from 'react';
import { Eye, Share2, Edit } from 'lucide-react';
import Button from '../ui/Button';

const EventActions = ({ event, onAction }) => {
  return (
    <div className="flex space-x-2">
      <Button variant="ghost" size="sm" onClick={() => onAction(event.id, 'view')}>
        <Eye className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="sm" onClick={() => onAction(event.id, 'share')}>
        <Share2 className="w-4 h-4" />
      </Button>
      <Button variant="outline" size="sm" onClick={() => onAction(event.id, 'edit')}>
        <Edit className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default EventActions;