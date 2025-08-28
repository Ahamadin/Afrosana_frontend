import React from 'react';
import { Edit3 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const ProfileBio = ({ profile }) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text">
          À propos
        </h2>
        <Button variant="ghost" size="sm">
          <Edit3 className="w-4 h-4" />
        </Button>
      </div>
      <p className="text-neutral-600 dark:text-dark-textSecondary leading-relaxed">
        {profile.bio}
      </p>
      
      <div className="mt-6 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-dark-text mb-2">
            Langues parlées
          </h3>
          <div className="flex flex-wrap gap-2">
            {profile.languages.map((language, index) => (
              <Badge key={index} variant="default">{language}</Badge>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-dark-text mb-2">
            Spécialisations
          </h3>
          <div className="flex flex-wrap gap-2">
            {profile.specializations.map((spec, index) => (
              <Badge key={index} variant="primary">{spec}</Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProfileBio;
