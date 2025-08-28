import React from 'react';

const Badge = ({ 
  children, 
  variant = 'default',
  size = 'sm',
  className = ''
}) => {
  const variants = {
    default: 'bg-neutral-100 text-neutral-800 dark:bg-dark-surface dark:text-dark-text',
    primary: 'bg-primary-100 text-primary-800 dark:bg-primary-500/20 dark:text-primary-300',
    success: 'bg-success-100 text-success-800 dark:bg-success-500/20 dark:text-success-300',
    warning: 'bg-warning-100 text-warning-800 dark:bg-warning-500/20 dark:text-warning-300',
    error: 'bg-error-100 text-error-800 dark:bg-error-500/20 dark:text-error-300',
    info: 'bg-info-100 text-info-800 dark:bg-info-500/20 dark:text-info-300',
  };

  const sizes = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-sm',
  };

  return (
    <span className={`
      inline-flex items-center font-medium rounded-full
      ${variants[variant]}
      ${sizes[size]}
      ${className}
    `}>
      {children}
    </span>
  );
};

export default Badge;