import React from 'react';
import { Mic, MicOff, Camera, CameraOff } from 'lucide-react';
import Button from '../ui/Button';

const VideoControlButton = ({ type, active, onClick }) => {
  const getIcon = () => {
    switch (type) {
      case 'mic':
        return active ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />;
      case 'camera':
        return active ? <Camera className="w-5 h-5" /> : <CameraOff className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <Button 
      variant={active ? "success" : "error"} 
      size="lg"
      onClick={() => onClick(!active)}
      className="rounded-full w-12 h-12 p-0"
    >
      {getIcon()}
    </Button>
  );
};

export default VideoControlButton;