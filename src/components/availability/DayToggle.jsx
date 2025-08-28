import React from 'react';

const DayToggle = ({ active, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full transition-colors
        ${active ? 'bg-success-500' : 'bg-neutral-300 dark:bg-neutral-600'}
      `}
    >
      <span className={`
        inline-block h-4 w-4 transform rounded-full bg-white transition-transform
        ${active ? 'translate-x-6' : 'translate-x-1'}
      `} />
    </button>
  );
};

export default DayToggle;
