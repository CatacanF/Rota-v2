// src/components/ui/Card.tsx
import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Applies a distinct elevation shadow, good for modals or main content blocks. */
    elevated?: boolean;
}

/**
 * A versatile container component for displaying grouped content. 
 * Handles background color, borders, radius, and shadows based on the theme.
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, children, elevated = false, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'rounded-lg bg-card border border-border/70 p-6', // Base styles
                    {
                        'shadow-card': !elevated, // Standard shadow
                        'shadow-elevated': elevated, // Deeper shadow for elevation
                    },
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);
Card.displayName = 'Card';

// Export sub-components for backward compatibility/compound usage if needed
export const CardHeader = ({ className, children }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn('px-6 py-4 border-b border-border/50', className)}>
        {children}
    </div>
);

export const CardContent = ({ className, children }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn('p-6', className)}>
        {children}
    </div>
);

export const CardTitle = ({ className, children }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className={cn('text-lg font-semibold text-foreground', className)}>
        {children}
    </h3>
);
