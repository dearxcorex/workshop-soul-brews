import React from 'react';
import { cn } from '@/lib/utils';

interface PixelCardProps {
  children: React.ReactNode;
  variant?: 'white' | 'cyan' | 'pink' | 'yellow' | 'purple' | 'gray';
  shadow?: boolean;
  rotate?: boolean;
  className?: string;
}

export default function PixelCard({
  children,
  variant = 'white',
  shadow = true,
  rotate = false,
  className = '',
}: PixelCardProps) {
  const baseClasses = `
    border-4 border-gray-800 p-6
    ${shadow ? 'shadow-[6px_6px_0px_0px_rgba(31,41,55,1)]' : ''}
    ${rotate ? 'transform -rotate-1' : ''}
    transition-all duration-200
  `;

  const variants = {
    white: 'bg-white/90 backdrop-blur',
    cyan: 'bg-cyan-400',
    pink: 'bg-pink-400',
    yellow: 'bg-yellow-400',
    purple: 'bg-purple-400',
    gray: 'bg-gray-700',
  };

  const textColors = {
    white: 'text-gray-800',
    cyan: 'text-gray-800',
    pink: 'text-gray-800',
    yellow: 'text-gray-800',
    purple: 'text-white',
    gray: 'text-white',
  };

  return (
    <div className={cn(baseClasses, variants[variant], textColors[variant], className)}>
      {children}
    </div>
  );
}