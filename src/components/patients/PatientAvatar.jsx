import React from 'react';

const PatientAvatar = ({ name, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-14 h-14 text-lg',
    lg: 'w-20 h-20 text-2xl'
  };

  const initials = name.split(' ').map(n => n[0]).join('');

  return (
    <div className={`${sizeClasses[size]} bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold`}>
      {initials}
    </div>
  );
};

export default PatientAvatar;