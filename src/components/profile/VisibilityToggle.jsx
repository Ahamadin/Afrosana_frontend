import React from 'react';

const VisibilityToggle = ({ title, description, enabled, onToggle }) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm font-medium text-neutral-900 dark:text-dark-text">
          {title}
        </div>
        <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
          {description}
        </div>
      </div>
      <button
        onClick={onToggle}
        className={`
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          ${enabled ? 'bg-primary-500' : 'bg-neutral-300 dark:bg-neutral-600'}
        `}
      >
        <span className={`
          inline-block h-4 w-4 transform rounded-full bg-white transition-transform
          ${enabled ? 'translate-x-6' : 'translate-x-1'}
        `} />
      </button>
    </div>
  );
};

export default VisibilityToggle;