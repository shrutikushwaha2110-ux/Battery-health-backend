import React from 'react';
import clsx from 'clsx';

export const Card = ({ children, className = '', ...props }) => (
  <div
    className={clsx(
      'bg-secondary rounded-lg border border-slate-700 shadow-card p-6',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  className = '',
  ...props
}) => {
  const variants = {
    primary: 'bg-accent hover:bg-blue-600 text-white',
    secondary: 'bg-secondary hover:bg-slate-700 text-slate-100 border border-slate-600',
    danger: 'bg-danger hover:bg-red-700 text-white',
    success: 'bg-success hover:bg-green-600 text-white',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={clsx(
        'font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
};

export const Input = ({
  label,
  error,
  className = '',
  ...props
}) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-medium text-slate-300 mb-2">
        {label}
      </label>
    )}
    <input
      className={clsx(
        'w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg',
        'text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent',
        'transition-colors',
        error && 'border-red-500 focus:ring-red-500',
        className
      )}
      {...props}
    />
    {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
  </div>
);

export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-slate-700 text-slate-200',
    success: 'bg-green-900 text-green-200',
    warning: 'bg-yellow-900 text-yellow-200',
    danger: 'bg-red-900 text-red-200',
    info: 'bg-blue-900 text-blue-200',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export const Alert = ({ type = 'info', title, message, onClose }) => {
  const types = {
    info: 'bg-blue-900 border-blue-700 text-blue-200',
    success: 'bg-green-900 border-green-700 text-green-200',
    warning: 'bg-yellow-900 border-yellow-700 text-yellow-200',
    error: 'bg-red-900 border-red-700 text-red-200',
  };

  return (
    <div className={clsx('border rounded-lg p-4 mb-4', types[type])}>
      <div className="flex justify-between items-start">
        <div>
          {title && <h3 className="font-semibold mb-1">{title}</h3>}
          {message && <p className="text-sm">{message}</p>}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-xl leading-none hover:opacity-70"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div
      className={clsx(
        'animate-spin rounded-full border-4 border-slate-700 border-t-accent',
        sizes[size],
        className
      )}
    />
  );
};
