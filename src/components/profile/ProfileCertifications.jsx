import React from 'react';
import { Award } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const ProfileCertifications = ({ certifications }) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text">
          Certifications
        </h2>
        <Button variant="ghost" size="sm">
          Voir toutes
        </Button>
      </div>
      <div className="space-y-3">
        {certifications.map((cert, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 bg-neutral-50 dark:bg-dark-surface rounded-lg">
            <Award className="w-5 h-5 text-primary-500" />
            <span className="text-neutral-900 dark:text-dark-text font-medium">{cert}</span>
            <Badge variant="success" size="xs">Vérifié</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ProfileCertifications;