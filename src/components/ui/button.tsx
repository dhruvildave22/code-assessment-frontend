import * as React from 'react';
import { cn } from '../../utils/cn';

export type ButtonVariant = 'default' | 'outline' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    'bg-primary text-white hover:bg-blue-500/90 disabled:bg-blue-500/60 disabled:text-white/80',
  outline:
    'border border-slate-700 text-slate-100 hover:bg-slate-800 disabled:opacity-60',
  ghost:
    'text-slate-200 hover:bg-slate-800 disabled:text-slate-500 disabled:bg-transparent',
  destructive:
    'bg-red-600 text-white hover:bg-red-500 disabled:bg-red-600/60 disabled:text-white/80'
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 text-sm'
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

