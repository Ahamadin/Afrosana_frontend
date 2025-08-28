import React from 'react';
import { Bell, Calendar, MessageCircle, Star, Euro } from 'lucide-react';

const NotificationIcon = ({ type }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'appointment': return Calendar;
      case 'message': return MessageCircle;
      case 'review': return Star;
      case 'payment': return Euro;
      case 'system': return Bell;
      default: return Bell;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'appointment': return 'info';
      case 'message': return 'primary';
      case 'review': return 'warning';
      case 'payment': return 'success';
      case 'system': return 'neutral';
      default: return 'default';
    }
  };

  const TypeIcon = getTypeIcon(type);
  const colorClass = getTypeColor(type);

  return (
    <div className={`p-2 rounded-xl bg-${colorClass}-100 dark:bg-${colorClass}-500/20`}>
      <TypeIcon className={`w-5 h-5 text-${colorClass}-600 dark:text-${colorClass}-400`} />
    </div>
  );
};

export default NotificationIcon;