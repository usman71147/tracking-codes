import React from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface DialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children: React.ReactNode;
}

interface DialogContentProps {
    children: React.ReactNode;
    className?: string;
}

interface DialogHeaderProps {
    children: React.ReactNode;
}

interface DialogTitleProps {
    children: React.ReactNode;
    className?: string;
}

interface DialogDescriptionProps {
    children: React.ReactNode;
    className?: string;
}

interface DialogFooterProps {
    children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="fixed inset-0 bg-black/50"
                onClick={() => onOpenChange(false)}
            />
            <div className="relative z-50">{children}</div>
        </div>
    );
}

export function DialogContent({ children, className }: DialogContentProps) {
    return (
        <div
            className={cn(
                'bg-white rounded-lg shadow-lg p-6 w-full max-w-md mx-4',
                className
            )}
        >
            {children}
        </div>
    );
}

export function DialogHeader({ children }: DialogHeaderProps) {
    return <div className="mb-4">{children}</div>;
}

export function DialogTitle({ children, className }: DialogTitleProps) {
    return <h2 className={cn('text-lg font-semibold', className)}>{children}</h2>;
}

export function DialogDescription({ children, className }: DialogDescriptionProps) {
    return <p className={cn('text-sm text-gray-600 mt-1', className)}>{children}</p>;
}

export function DialogFooter({ children }: DialogFooterProps) {
    return <div className="flex justify-end gap-2 mt-6">{children}</div>;
}

export function DialogClose({ onClose }: { onClose: () => void }) {
    return (
        <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
        >
            <X className="h-4 w-4" />
        </button>
    );
}

