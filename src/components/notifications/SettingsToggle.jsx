import React from 'react';

const SettingsToggle = ({ setting, onChange }) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-sm font-medium text-neutral-900 dark:text-dark-text">
          {setting.label}
        </h3>
        <p className="text-xs text-neutral-500 dark:text-dark-textSecondary">
          {setting.description}
        </p>
      </div>
      <button
        onClick={() => onChange(!setting.enabled)}
        className={`
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          ${setting.enabled ? 'bg-primary-500' : 'bg-neutral-300 dark:bg-neutral-600'}
        `}
      >
        <span className={`
          inline-block h-4 w-4 transform rounded-full bg-white transition-transform
          ${setting.enabled ? 'translate-x-6' : 'translate-x-1'}
        `} />
      </button>
    </div>
  );
};

export default SettingsToggle;