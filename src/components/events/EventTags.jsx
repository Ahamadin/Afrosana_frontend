import React from 'react';

const EventTags = ({ tags }) => {
  return (
    <div className="flex flex-wrap gap-1">
      {tags.map((tag, index) => (
        <span key={index} className="px-2 py-1 bg-neutral-100 dark:bg-dark-surface text-neutral-600 dark:text-dark-textSecondary rounded-md text-xs">
          #{tag}
        </span>
      ))}
    </div>
  );
};

export default EventTags;
