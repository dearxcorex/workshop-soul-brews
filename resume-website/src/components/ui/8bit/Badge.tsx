import React from 'react';
import { cn } from '@/lib/utils';

interface PixelBadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'pink' | 'yellow' | 'purple' | 'green' | 'blue' | 'gray';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  style?: React.CSSProperties;
}

export default function PixelBadge({
  children,
  variant = 'cyan',
  size = 'md',
  className = '',
  style = {},
}: PixelBadgeProps) {
  const baseClasses = `
    font-black uppercase tracking-wider border-2 border-gray-800
    inline-block
  `;

  const variants = {
    cyan: 'bg-cyan-400 text-gray-800',
    pink: 'bg-pink-400 text-gray-800',
    yellow: 'bg-yellow-400 text-gray-800',
    purple: 'bg-purple-400 text-white',
    green: 'bg-green-400 text-gray-800',
    blue: 'bg-blue-600 text-white',
    gray: 'bg-gray-700 text-white',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  };

  return (
    <span className={cn(baseClasses, variants[variant], sizes[size], className)} style={style}>
      {children}
    </span>
  );
}