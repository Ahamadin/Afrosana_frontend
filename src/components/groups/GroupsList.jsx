import React from 'react';
import GroupCard from './GroupCard';

const GroupsList = ({ groups, onAction }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {groups.map((group) => (
        <GroupCard 
          key={group.id} 
          group={group}
          onAction={onAction}
        />
      ))}
    </div>
  );
};

export default GroupsList;