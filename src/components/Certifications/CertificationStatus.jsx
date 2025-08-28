import React from 'react';
import { CheckCircle, Clock, AlertTriangle, FileText } from 'lucide-react';
import Badge from '../ui/Badge';

const CertificationStatus = ({ status }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'verified':
        return {
          color: 'success',
          label: 'Vérifiée',
          icon: CheckCircle
        };
      case 'pending':
        return {
          color: 'warning',
          label: 'En attente',
          icon: Clock
        };
      case 'expired':
        return {
          color: 'error',
          label: 'Expirée',
          icon: AlertTriangle
        };
      case 'rejected':
        return {
          color: 'error',
          label: 'Rejetée',
          icon: AlertTriangle
        };
      default:
        return {
          color: 'default',
          label: status,
          icon: FileText
        };
    }
  };

  const { color, label, icon: StatusIcon } = getStatusConfig(status);

  return (
    <Badge variant={color}>
      <StatusIcon className="w-3 h-3 mr-1" />
      {label}
    </Badge>
  );
};

export default CertificationStatus;