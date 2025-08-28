import React from 'react';

const ToggleSetting = ({ label, description, enabled, onChange }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex-1">
      <div className="text-sm font-medium text-neutral-900 dark:text-dark-text">
        {label}
      </div>
      <div className="text-xs text-neutral-500 dark:text-dark-textSecondary">
        {description}
      </div>
    </div>
    <button
      onClick={() => onChange(!enabled)}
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

export default ToggleSetting;



