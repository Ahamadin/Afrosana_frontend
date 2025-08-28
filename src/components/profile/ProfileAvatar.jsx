import React from 'react';
import { Camera } from 'lucide-react';

const ProfileAvatar = ({ initials }) => {
  return (
    <div className="relative mb-6 md:mb-0">
      <div className="w-32 h-32 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
        {initials}
      </div>
      <button className="absolute bottom-2 right-2 w-10 h-10 bg-white dark:bg-dark-card border-2 border-neutral-200 dark:border-dark-border rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
        <Camera className="w-4 h-4 text-neutral-600 dark:text-dark-textSecondary" />
      </button>
    </div>
  );
};

export default ProfileAvatar;
