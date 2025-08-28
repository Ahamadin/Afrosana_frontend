import React from 'react';
import { Plus, Copy } from 'lucide-react';
import Button from '../ui/Button';

const SlotActions = ({ day, onAddTimeSlot, onCopySchedule, canCopyFromMonday }) => {
  return (
    <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200 dark:border-dark-border">
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => onAddTimeSlot(day)}
      >
        <Plus className="w-4 h-4" />
        Ajouter
      </Button>
      {canCopyFromMonday && (
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onCopySchedule('lundi', day)}
        >
          <Copy className="w-4 h-4" />
          Copier lundi
        </Button>
      )}
    </div>
  );
};

export default SlotActions;