import React from 'react';

const GroupTags = ({ tags }) => {
  return (
    <div className="flex flex-wrap gap-1">
      {tags.map((tag, index) => (
        <span key={index} className="px-2 py-1 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-md text-xs">
          #{tag}
        </span>
      ))}
    </div>
  );
};

export default GroupTags;