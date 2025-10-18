import React from 'react';
import { cn } from '@/lib/utils';

interface PixelButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'cyan' | 'pink' | 'yellow' | 'green' | 'blue' | 'gray';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export default function PixelButton({
  children,
  onClick,
  href,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
}: PixelButtonProps) {
  const baseClasses = `
    font-black uppercase tracking-wider border-4 border-gray-800
    transform transition-all duration-200
    hover:translate-x-1 hover:translate-y-1
    disabled:translate-x-0 disabled:translate-y-0 disabled:opacity-50
    focus:outline-none focus:ring-4 focus:ring-offset-4
  `;

  const variants = {
    primary: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-purple-400',
    secondary: 'bg-gray-700 text-white shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-gray-400',
    cyan: 'bg-cyan-400 text-gray-800 shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-cyan-300',
    pink: 'bg-pink-400 text-gray-800 shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-pink-300',
    yellow: 'bg-yellow-400 text-gray-800 shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-yellow-300',
    green: 'bg-green-400 text-gray-800 shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-green-300',
    blue: 'bg-blue-600 text-white shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-blue-400',
    gray: 'bg-gray-800 text-white shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] focus:ring-gray-400',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-4 text-base',
    lg: 'px-8 py-6 text-lg',
  };

  const classes = cn(baseClasses, variants[variant], sizes[size], className);

  const Component = href ? 'a' : 'button';
  const props = href ? { href, ...{ onClick } } : { onClick, disabled };

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}