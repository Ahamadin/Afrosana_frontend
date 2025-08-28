import React from 'react';
import { Camera, Edit3, MapPin, Star, Award } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ProfileAvatar from './ProfileAvatar';
import ProfileStats from './ProfileStats';

const ProfileHeader = ({ profile, onEdit }) => {
  return (
    <Card className="p-8 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-500/10 dark:to-accent-500/10">
      <div className="flex flex-col md:flex-row md:items-center md:space-x-8">
        <ProfileAvatar initials={profile.initials} />
        
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 dark:text-dark-text mb-2">
                {profile.name}
              </h1>
              <p className="text-xl text-primary-600 dark:text-primary-400 font-medium mb-2">
                {profile.specialty}
              </p>
              <div className="flex items-center space-x-4 text-sm text-neutral-500 dark:text-dark-textSecondary">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1 text-warning-400 fill-current" />
                  <span>{profile.rating} ({profile.reviews} avis)</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-1 text-success-500" />
                  <span>Certifié</span>
                </div>
              </div>
            </div>
            <Button variant="outline" onClick={onEdit} className="mt-4 sm:mt-0">
              <Edit3 className="w-4 h-4" />
              Modifier profil
            </Button>
          </div>
          
          <ProfileStats stats={profile.stats} />
        </div>
      </div>
    </Card>
  );
};

export default ProfileHeader;
