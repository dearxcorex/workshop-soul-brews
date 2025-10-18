import React from 'react';
import { cn } from '@/lib/utils';

interface PixelTimelineProps {
  children: React.ReactNode;
  variant?: 'left' | 'right' | 'center';
  className?: string;
}

export function Timeline({
  children,
  variant = 'left',
  className = '',
}: PixelTimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {/* Timeline line */}
      <div className={cn(
        'absolute top-0 bottom-0 w-1 bg-gray-800',
        variant === 'left' ? 'left-8' : '',
        variant === 'right' ? 'right-8' : '',
        variant === 'center' ? 'left-1/2 transform -translate-x-1/2' : ''
      )}></div>

      {/* Timeline items */}
      <div className="space-y-12">
        {React.Children.map(children, (child, index) => (
          <div
            key={index}
            className={cn(
              'relative flex items-center',
              variant === 'left' ? 'ml-16' : '',
              variant === 'right' ? 'mr-16 justify-end' : '',
              variant === 'center' ? index % 2 === 0 ? 'mr-auto ml-16' : 'ml-auto mr-16' : ''
            )}
          >
            {/* Timeline node */}
            <div className={cn(
              'absolute w-4 h-4 bg-gray-800 border-4 border-white shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]',
              variant === 'left' ? '-left-10' : '',
              variant === 'right' ? '-right-10' : '',
              variant === 'center' ? index % 2 === 0 ? '-left-10' : '-right-10' : ''
            )}></div>

            {/* Content */}
            <div className="relative z-10">
              {child}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  children: React.ReactNode;
  className?: string;
}

export function TimelineItem({ children, className = '' }: TimelineItemProps) {
  return (
    <div className={cn('relative', className)}>
      {children}
    </div>
  );
}