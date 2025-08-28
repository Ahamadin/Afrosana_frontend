import React from 'react';
import Badge from '../ui/Badge';

const EventBadges = ({ type, status }) => {
  const getTypeColor = (type) => {
    switch (type) {
      case 'webinaire': return 'info';
      case 'atelier': return 'success';
      case 'conference': return 'primary';
      case 'consultation-groupe': return 'warning';
      default: return 'default';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'success';
      case 'draft': return 'warning';
      case 'cancelled': return 'error';
      case 'completed': return 'neutral';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'published': return 'Publié';
      case 'draft': return 'Brouillon';
      case 'cancelled': return 'Annulé';
      case 'completed': return 'Terminé';
      default: return status;
    }
  };

  return (
    <>
      <Badge variant={getTypeColor(type)}>
        {type}
      </Badge>
      <Badge variant={getStatusColor(status)}>
        {getStatusLabel(status)}
      </Badge>
    </>
  );
};

export default EventBadges;