import React from 'react';
import { Edit3 } from 'lucide-react';
import Badge from '../ui/Badge';

const TimeSlot = ({ slotId, time, available, onToggle, onEdit }) => {
  return (
    <div
      className={`
        flex items-center justify-between p-3 rounded-lg border-2 cursor-pointer transition-all
        ${
          available
            ? 'border-success-200 bg-success-50 dark:border-success-500/30 dark:bg-success-500/10'
            : 'border-neutral-200 bg-neutral-50 dark:border-dark-border dark:bg-dark-surface'
        }
      `}
      onClick={onToggle}
    >
      <div className="flex items-center">
        <div
          className={`
          w-3 h-3 rounded-full mr-3
          ${available ? 'bg-success-500' : 'bg-neutral-300 dark:bg-neutral-600'}
        `}
        ></div>
        <span className="font-medium text-neutral-900 dark:text-dark-text">{time}</span>
      </div>
      <div className="flex items-center space-x-2">
        {available ? (
          <Badge variant="success" size="xs">
            Disponible
          </Badge>
        ) : (
          <Badge variant="default" size="xs">
            Bloqué
          </Badge>
        )}
        {onEdit && (
          <button
            onClick={e => {
              e.stopPropagation();
              onEdit();
            }}
            className="p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-dark-text rounded transition-colors"
            title="Modifier les horaires"
          >
            <Edit3 className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};

export default TimeSlot;