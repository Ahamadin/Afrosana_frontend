import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 text-white border-transparent shadow-sm hover:shadow-md',
    secondary: 'bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border-neutral-200 dark:bg-dark-card dark:hover:bg-neutral-700 dark:text-dark-text dark:border-dark-border',
    outline: 'bg-transparent hover:bg-primary-50 text-primary-600 border-primary-200 hover:border-primary-300 dark:hover:bg-primary-500/10 dark:text-primary-400 dark:border-primary-500/30',
    ghost: 'bg-transparent hover:bg-neutral-100 text-neutral-600 border-transparent dark:hover:bg-dark-card dark:text-dark-textSecondary dark:hover:text-dark-text',
    success: 'bg-success-500 hover:bg-success-600 text-white border-transparent shadow-sm hover:shadow-md',
    warning: 'bg-warning-500 hover:bg-warning-600 text-white border-transparent shadow-sm hover:shadow-md',
    danger: 'bg-error-500 hover:bg-error-600 text-white border-transparent shadow-sm hover:shadow-md',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center
        font-medium rounded-xl border
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-dark-surface
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <div className="w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {icon && !loading && (
        <span className="mr-2">{icon}</span>
      )}
      {children}
    </button>
  );
};

export default Button;