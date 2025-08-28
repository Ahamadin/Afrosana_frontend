import React from 'react';
import { Phone, Settings } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import VideoControlButton from './VideoControlButton';

const VideoControls = ({ isActive, controls, onControlChange }) => {
  if (!isActive) return null;

  return (
    <Card className="p-6 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-500/5 dark:to-accent-500/5">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Contrôles de la session
      </h3>
      <div className="flex items-center justify-center space-x-4">
        <VideoControlButton
          type="mic"
          active={controls.mic}
          onClick={(active) => onControlChange('mic', active)}
        />
        
        <VideoControlButton
          type="camera"
          active={controls.camera}
          onClick={(active) => onControlChange('camera', active)}
        />

        <Button 
          variant="primary" 
          size="lg"
          className="px-6"
        >
          <Phone className="w-5 h-5" />
          Inviter patient
        </Button>

        <Button 
          variant="outline" 
          size="lg"
          onClick={() => onControlChange('settings', true)}
          className="rounded-full w-12 h-12 p-0"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>
    </Card>
  );
};

export default VideoControls;