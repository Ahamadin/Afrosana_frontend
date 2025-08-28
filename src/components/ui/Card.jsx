import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = false,
  gradient = false,
  padding = 'p-6',
  shadow = 'shadow-sm'
}) => {
  return (
    <div className={`
      bg-white dark:bg-dark-card 
      border border-neutral-200 dark:border-dark-border
      rounded-xl
      ${hover ? 'hover:shadow-lg hover:shadow-neutral-100/50 dark:hover:shadow-neutral-900/50 hover:-translate-y-1 transition-all duration-200' : shadow}
      ${gradient ? 'bg-gradient-to-br from-white to-neutral-50 dark:from-dark-card dark:to-dark-surface' : ''}
      ${padding}
      ${className}
    `}>
      {children}
    </div>
  );
};

export default Card;