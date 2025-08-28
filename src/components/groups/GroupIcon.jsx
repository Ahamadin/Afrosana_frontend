
// ===========================================
// components/GroupIcon.jsx
import React from 'react';
import { Users, Globe, Lock, Crown } from 'lucide-react';

const GroupIcon = ({ type }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'public': return Globe;
      case 'private': return Lock;
      case 'premium': return Crown;
      default: return Users;
    }
  };

  const TypeIcon = getTypeIcon(type);

  return (
    <div className="w-14 h-14 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
      <TypeIcon className="w-7 h-7 text-white" />
    </div>
  );
};

export default GroupIcon;