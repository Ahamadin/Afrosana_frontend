import React from 'react';
import { Video } from 'lucide-react';
import Card from '../ui/Card';
import PlatformCard from './PlatformCard';

const PlatformIntegration = () => {
  const platforms = [
    {
      name: 'Jitsi Meet',
      status: 'connected',
      color: 'bg-blue-500'
    },
    {
      name: 'Zoom',
      status: 'connected',
      color: 'bg-blue-600'
    },
    {
      name: 'Google Meet',
      status: 'configuration',
      color: 'bg-green-500'
    }
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Plateformes intégrées
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {platforms.map((platform, index) => (
          <PlatformCard key={index} platform={platform} />
        ))}
      </div>
    </Card>
  );
};

export default PlatformIntegration;