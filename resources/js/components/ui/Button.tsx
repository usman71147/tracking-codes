import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
    size?: 'sm' | 'md' | 'lg';
    asChild?: boolean;
}

export default function Button({
    children,
    className,
    variant = 'primary',
    size = 'md',
    asChild = false,
    ...props
}: ButtonProps) {
    const baseStyles = 'inline-flex cursor-pointer items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    
    const variants = {
        primary: 'bg-[#3B5FFF] text-white hover:bg-[#2B4FEF]',
        secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
        outline: 'border border-gray-300 bg-transparent hover:bg-gray-50',
        ghost: 'hover:bg-gray-100',
        destructive: 'bg-red-600 text-white hover:bg-red-700',
    };
    
    const sizes = {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 py-2',
        lg: 'h-12 px-6 text-lg',
    };
    
    const classes = cn(baseStyles, variants[variant], sizes[size], className);
    
    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children, {
            className: cn(classes, (children.props as any)?.className),
            ...props,
        } as any);
    }
    
    return (
        <button
            className={classes}
            {...props}
        >
            {children}
        </button>
    );
}

