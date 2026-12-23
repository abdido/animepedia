import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'outline';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'sm',
  className = '',
}) => {
  const variantStyles = {
    primary: 'bg-brand-600/20 text-brand-400 border border-brand-500/30',
    secondary: 'bg-dark-hover text-gray-300 border border-dark-border',
    success: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    info: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
    outline: 'bg-transparent text-gray-300 border border-dark-border hover:border-brand-500 hover:text-white',
  };

  const sizeStyles = {
    xs: 'text-[10px] px-1.5 py-0.5 rounded',
    sm: 'text-xs px-2.5 py-1 rounded-md font-medium',
    md: 'text-sm px-3 py-1.5 rounded-lg font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 transition-colors ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
};
