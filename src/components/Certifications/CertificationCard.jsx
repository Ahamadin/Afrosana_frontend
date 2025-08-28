import React from 'react';
import { 
  Award, 
  Calendar, 
  Clock,
  Star
} from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import CertificationStatus from './CertificationStatus';
import CertificationActions from './CertificationActions';

const CertificationCard = ({ certification, onAction }) => {
  return (
    <Card hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-14 h-14 bg-gradient-to-r from-primary-400 to-accent-400 rounded-xl flex items-center justify-center">
            <Award className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
                {certification.title}
              </h3>
              <CertificationStatus status={certification.status} />
              {certification.featured && (
                <Badge variant="warning">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Mise en avant
                </Badge>
              )}
            </div>
            <p className="text-sm text-neutral-600 dark:text-dark-textSecondary mb-2">
              {certification.institution}
            </p>
            <div className="flex items-center space-x-4 text-sm text-neutral-500 dark:text-dark-textSecondary">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Obtenu: {certification.obtainedDate}</span>
              </div>
              {certification.expiryDate && (
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>Expire: {certification.expiryDate}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {certification.description && (
        <p className="text-sm text-neutral-600 dark:text-dark-textSecondary mb-4 line-clamp-2">
          {certification.description}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        {certification.specialties.map((specialty, index) => (
          <span key={index} className="px-2 py-1 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-md text-xs">
            {specialty}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="text-neutral-500 dark:text-dark-textSecondary">Numéro: </span>
          <span className="font-medium text-neutral-900 dark:text-dark-text">{certification.number}</span>
        </div>
        
        <CertificationActions 
          certification={certification}
          onAction={onAction}
        />
      </div>
    </Card>
  );
};

export default CertificationCard;