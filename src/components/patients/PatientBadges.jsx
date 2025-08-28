import React from 'react';
import { Star } from 'lucide-react';
import Badge from '../ui/Badge';

const PatientBadges = ({ status, vip }) => {
  return (
    <>
      <Badge variant={status === 'active' ? 'success' : 'default'}>
        {status === 'active' ? 'Actif' : 'Inactif'}
      </Badge>
      {vip && (
        <Badge variant="warning">
          <Star className="w-3 h-3 mr-1 fill-current" />
          VIP
        </Badge>
      )}
    </>
  );
};

export default PatientBadges;