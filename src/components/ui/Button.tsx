import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { 
      className, 
      variant = 'primary', 
      size = 'md', 
      isLoading, 
      leftIcon, 
      rightIcon, 
      children, 
      disabled, 
      ...props 
    }, 
    ref
  ) => {
    const baseStyles = "relative inline-flex items-center justify-center font-bold transition-all duration-300 ease-out focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden";
    
    const variants = {
      primary: "bg-forest text-white hover:bg-forest/90 shadow-[0_4px_14px_0_rgba(22,101,52,0.39)] hover:shadow-[0_6px_20px_rgba(22,101,52,0.23)] hover:-translate-y-[1px]",
      secondary: "bg-mist text-forest hover:bg-forest/10 border border-forest/10",
      outline: "border-2 border-forest text-forest hover:bg-forest hover:text-white",
      ghost: "text-charcoal hover:bg-mist hover:text-forest",
      danger: "bg-red-500 text-white hover:bg-red-600 shadow-[0_4px_14px_0_rgba(239,68,68,0.39)]",
      success: "bg-green-500 text-white hover:bg-green-600 shadow-[0_4px_14px_0_rgba(34,197,94,0.39)]"
    };

    const sizes = {
      sm: "h-8 px-4 text-xs rounded-md",
      md: "h-11 px-6 text-sm rounded-lg",
      lg: "h-14 px-8 text-base rounded-xl",
      icon: "h-10 w-10 rounded-lg"
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {/* Glassmorphic reflection effect on hover (for primary/success/danger) */}
        {(variant === 'primary' || variant === 'success' || variant === 'danger') && (
          <div className="absolute inset-0 -translate-x-full hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0 pointer-events-none" />
        )}
        
        <span className="relative z-10 flex items-center gap-2">
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            leftIcon
          )}
          {children}
          {!isLoading && rightIcon}
        </span>
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
