import React from 'react';
import { Video } from 'lucide-react';

const PlatformCard = ({ platform }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-success-600 dark:text-success-400';
      case 'configuration':
        return 'text-warning-600 dark:text-warning-400';
      case 'error':
        return 'text-error-600 dark:text-error-400';
      default:
        return 'text-neutral-500 dark:text-dark-textSecondary';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'connected':
        return 'Connecté';
      case 'configuration':
        return 'Configuration requise';
      case 'error':
        return 'Erreur de connexion';
      default:
        return 'Non configuré';
    }
  };

  return (
    <div className="flex items-center p-4 bg-neutral-50 dark:bg-dark-surface rounded-lg">
      <div className={`w-10 h-10 ${platform.color} rounded-lg flex items-center justify-center mr-3`}>
        <Video className="w-5 h-5 text-white" />
      </div>
      <div>
        <h4 className="font-semibold text-neutral-900 dark:text-dark-text">
          {platform.name}
        </h4>
        <p className={`text-xs ${getStatusColor(platform.status)}`}>
          {getStatusLabel(platform.status)}
        </p>
      </div>
    </div>
  );
};

export default PlatformCard;