"use client";
import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) => {
  const variants = {
    primary: 'bg-accent text-black hover:bg-accent-hover',
    outline: 'border border-accent text-accent hover:bg-accent hover:text-black',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={cn(
        'rounded-md font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
};
