import React from 'react';
import { cn } from '@/lib/utils';

interface PixelProgressBarProps {
  value: number;
  max?: number;
  variant?: 'cyan' | 'pink' | 'yellow' | 'purple' | 'green' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  className?: string;
}

export default function PixelProgressBar({
  value,
  max = 100,
  variant = 'cyan',
  size = 'md',
  showValue = false,
  className = '',
}: PixelProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const baseClasses = `
    border-4 border-gray-800 relative overflow-hidden
  `;

  const variants = {
    cyan: 'bg-gray-200',
    pink: 'bg-gray-200',
    yellow: 'bg-gray-200',
    purple: 'bg-gray-200',
    green: 'bg-gray-200',
    blue: 'bg-gray-200',
  };

  const fillVariants = {
    cyan: 'bg-cyan-400',
    pink: 'bg-pink-400',
    yellow: 'bg-yellow-400',
    purple: 'bg-purple-400',
    green: 'bg-green-400',
    blue: 'bg-blue-600',
  };

  const sizes = {
    sm: 'h-4',
    md: 'h-6',
    lg: 'h-8',
  };

  return (
    <div className={cn('w-full', className)}>
      {showValue && (
        <div className="flex justify-between items-center mb-2">
          <span className="font-black text-gray-800 text-sm">{value}/{max}</span>
          <span className="font-black text-gray-800 text-sm">{percentage}%</span>
        </div>
      )}
      <div className={cn(baseClasses, variants[variant], sizes[size])}>
        <div
          className={cn(
            fillVariants[variant],
            sizes[size],
            'transition-all duration-1000 ease-out relative'
          )}
          style={{ width: `${percentage}%` }}
        >
          {/* Pixel pattern overlay */}
          <div className="absolute inset-0 opacity-30">
            <div className="grid grid-cols-4 gap-0 h-full">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-gray-800 opacity-10"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}