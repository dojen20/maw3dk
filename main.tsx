import React from 'react';
import { motion } from 'framer-motion';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  pulse?: boolean;
}

const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  size = 'md',
  className = '',
  pulse = false
}) => {
  const variants: Record<BadgeVariant, string> = {
    success: 'bg-secondary-100 text-secondary-800 border-secondary-200',
    warning: 'bg-accent-100 text-accent-800 border-accent-200',
    danger: 'bg-red-100 text-red-800 border-red-200',
    info: 'bg-primary-100 text-primary-800 border-primary-200',
    default: 'bg-neutral-100 text-neutral-800 border-neutral-200',
  };

  const sizes: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        inline-flex items-center gap-1.5 rounded-full font-medium border
        ${variants[variant]}
        ${sizes[size]}
        ${pulse ? 'animate-pulse' : ''}
        ${className}
      `}
    >
      {children}
    </motion.span>
  );
};

export default Badge;
