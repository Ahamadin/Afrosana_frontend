import React from 'react';
import Button from '../ui/Button';
import SettingsToggle from './SettingsToggle';

const NotificationSettings = ({ isOpen, onClose, settings, onUpdateSettings }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-card rounded-xl max-w-md w-full">
        <div className="p-6 border-b border-neutral-200 dark:border-dark-border">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
            Paramètres de notifications
          </h2>
        </div>
        
        <div className="p-6 space-y-4">
          {Object.entries(settings).map(([key, setting]) => (
            <SettingsToggle
              key={key}
              setting={setting}
              onChange={(value) => onUpdateSettings(key, value)}
            />
          ))}
        </div>

        <div className="p-6 border-t border-neutral-200 dark:border-dark-border">
          <Button variant="primary" onClick={onClose} className="w-full">
            Enregistrer
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;